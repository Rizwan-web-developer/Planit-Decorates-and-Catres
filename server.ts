import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import { Pool } from 'pg';
import { createClient } from '@supabase/supabase-js';
import { validateInquiryPayload, type InquiryFormInput } from './src/lib/validations.ts';

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

// Sliding-window in-memory rate limiter per client IP (max 5 quote submissions per 10 min)
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateLimitMap = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitMap.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    rateLimitMap.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitMap.set(ip, timestamps);
  return false;
}

function getClientIp(req: express.Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket.remoteAddress || 'unknown';
}

// Parse PostgreSQL URI safely (handles unencoded special characters like '#' or '$' in passwords)
function parsePostgresConnectionConfig(connectionUri: string) {
  const match = connectionUri.match(/^postgres(?:ql)?:\/\/([^:]+):(.+)@([^:/?#]+)(?::(\d+))?\/([^?#]+)/i);
  if (!match) {
    return {
      connectionString: connectionUri,
      ssl: { rejectUnauthorized: false },
    };
  }
  const [, rawUser, rawPassword, host, portStr, rawDb] = match;
  let decodedPassword = rawPassword;
  try {
    decodedPassword = decodeURIComponent(rawPassword);
  } catch {
    decodedPassword = rawPassword;
  }
  return {
    host,
    port: portStr ? Number(portStr) : 5432,
    user: decodeURIComponent(rawUser),
    password: decodedPassword,
    database: decodeURIComponent(rawDb),
    ssl: { rejectUnauthorized: false },
    max: 5,
    connectionTimeoutMillis: 10000,
  };
}

let pgPool: Pool | null = null;
let schemaReadyPromise: Promise<void> | null = null;

function getPostgresPool(): Pool | null {
  const dbUrl = process.env.DATABASE_URL?.trim();
  if (!dbUrl) {
    return null;
  }
  if (!pgPool) {
    pgPool = new Pool(parsePostgresConnectionConfig(dbUrl));
    pgPool.on('error', (err) => {
      console.error('Unexpected idle PostgreSQL pool error:', err.message);
    });
  }
  return pgPool;
}

async function ensureEventInquiriesTable(pool: Pool): Promise<void> {
  if (!schemaReadyPromise) {
    schemaReadyPromise = (async () => {
      await pool.query(`
        CREATE EXTENSION IF NOT EXISTS "pgcrypto";
        CREATE TABLE IF NOT EXISTS public.event_inquiries (
          id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
          full_name TEXT NOT NULL CHECK (char_length(trim(full_name)) >= 2 AND char_length(full_name) <= 120),
          phone TEXT NOT NULL CHECK (char_length(trim(phone)) >= 7 AND char_length(phone) <= 25),
          email TEXT CHECK (email IS NULL OR char_length(email) <= 160),
          event_type TEXT NOT NULL CHECK (event_type IN (
            'Wedding', 'Reception', 'Mehndi', 'Engagement',
            'Birthday', 'Corporate Event', 'Catering', 'Other'
          )),
          event_date DATE,
          guest_count INTEGER CHECK (guest_count IS NULL OR (guest_count >= 1 AND guest_count <= 25000)),
          event_location TEXT NOT NULL CHECK (char_length(trim(event_location)) >= 2 AND char_length(event_location) <= 200),
          required_services TEXT[] NOT NULL DEFAULT '{}',
          estimated_budget TEXT,
          additional_requirements TEXT CHECK (additional_requirements IS NULL OR char_length(additional_requirements) <= 2000),
          status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'quoted', 'archived')),
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `);
    })().catch((err) => {
      schemaReadyPromise = null;
      throw err;
    });
  }
  return schemaReadyPromise;
}

function getSupabaseServerClient() {
  const supabaseUrl = process.env.SUPABASE_URL?.trim();
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!supabaseUrl || !supabaseServiceKey) {
    return null;
  }
  return createClient(supabaseUrl, supabaseServiceKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

// Local JSON fallback store when DATABASE_URL and SUPABASE_URL are not yet configured
const DATA_DIR = path.resolve(process.cwd(), 'data');
const FALLBACK_STORE_PATH = path.resolve(DATA_DIR, 'inquiries.json');

function persistLocalInquiry(record: Record<string, unknown>): void {
  if (!FALLBACK_STORE_PATH.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid fallback storage path');
  }
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  let existing: Record<string, unknown>[] = [];
  if (fs.existsSync(FALLBACK_STORE_PATH)) {
    try {
      const raw = fs.readFileSync(FALLBACK_STORE_PATH, 'utf-8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        existing = parsed;
      }
    } catch {
      existing = [];
    }
  }
  existing.push(record);
  fs.writeFileSync(FALLBACK_STORE_PATH, JSON.stringify(existing, null, 2), 'utf-8');
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '64kb' }));

  app.post('/api/inquiries', async (req, res) => {
    try {
      const body = (req.body || {}) as InquiryFormInput;

      // Honeypot spam protection
      if (typeof body.website === 'string' && body.website.trim().length > 0) {
        return res.status(201).json({
          success: true,
          message:
            'Thank you for choosing PLANIT! Your event inquiry has been received successfully. Our team will contact you soon.',
        });
      }

      const clientIp = getClientIp(req);
      if (isRateLimited(clientIp)) {
        return res.status(429).json({
          success: false,
          error:
            'Too many inquiry submissions from your connection. Please wait a few minutes or contact us directly on WhatsApp (+92 345 2098427).',
        });
      }

      const validation = validateInquiryPayload(body);
      if (!validation.valid || !validation.data) {
        return res.status(400).json({
          success: false,
          error: 'Please review the highlighted fields before submitting.',
          fieldErrors: validation.errors,
        });
      }

      const cleanPayload = validation.data;

      // 1. Direct PostgreSQL connection via DATABASE_URL (parameterized query)
      const pool = getPostgresPool();
      if (pool) {
        try {
          await ensureEventInquiriesTable(pool);
          const insertResult = await pool.query<{ id: string; created_at: string }>(
            `INSERT INTO public.event_inquiries (
              full_name, phone, email, event_type, event_date,
              guest_count, event_location, required_services,
              estimated_budget, additional_requirements, status
            ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, 'new')
            RETURNING id, created_at`,
            [
              cleanPayload.full_name,
              cleanPayload.phone,
              cleanPayload.email,
              cleanPayload.event_type,
              cleanPayload.event_date,
              cleanPayload.guest_count,
              cleanPayload.event_location,
              cleanPayload.required_services,
              cleanPayload.estimated_budget,
              cleanPayload.additional_requirements,
            ]
          );

          const row = insertResult.rows[0];
          return res.status(201).json({
            success: true,
            inquiryId: row.id,
            createdAt: row.created_at,
            message:
              'Thank you for choosing PLANIT! Your event inquiry has been received successfully. Our team will contact you soon.',
          });
        } catch (pgError) {
          console.error('PostgreSQL insert error:', pgError);
          return res.status(502).json({
            success: false,
            error:
              'We could not record your inquiry right now. Please try again or reach us immediately on WhatsApp at +92 345 2098427.',
          });
        }
      }

      // 2. Supabase REST API via SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY
      const supabase = getSupabaseServerClient();
      if (supabase) {
        const { data, error } = await supabase
          .from('event_inquiries')
          .insert({
            full_name: cleanPayload.full_name,
            phone: cleanPayload.phone,
            email: cleanPayload.email,
            event_type: cleanPayload.event_type,
            event_date: cleanPayload.event_date,
            guest_count: cleanPayload.guest_count,
            event_location: cleanPayload.event_location,
            required_services: cleanPayload.required_services,
            estimated_budget: cleanPayload.estimated_budget,
            additional_requirements: cleanPayload.additional_requirements,
            status: 'new',
          })
          .select('id, created_at')
          .single();

        if (error) {
          console.error('Supabase insert error:', error.message);
          return res.status(502).json({
            success: false,
            error:
              'We could not record your inquiry right now. Please try again or reach us immediately on WhatsApp at +92 345 2098427.',
          });
        }

        return res.status(201).json({
          success: true,
          inquiryId: data.id,
          createdAt: data.created_at,
          message:
            'Thank you for choosing PLANIT! Your event inquiry has been received successfully. Our team will contact you soon.',
        });
      }

      // 3. Server-side persistent fallback when database environment variables are not yet configured
      const inquiryRecord = {
        id: crypto.randomUUID(),
        ...cleanPayload,
        status: 'new',
        created_at: new Date().toISOString(),
      };
      persistLocalInquiry(inquiryRecord);

      return res.status(201).json({
        success: true,
        inquiryId: inquiryRecord.id,
        createdAt: inquiryRecord.created_at,
        message:
          'Thank you for choosing PLANIT! Your event inquiry has been received successfully. Our team will contact you soon.',
      });
    } catch (err) {
      console.error('Unhandled error in POST /api/inquiries:', err);
      return res.status(500).json({
        success: false,
        error:
          'An unexpected error occurred while submitting your request. Please try again or reach us on WhatsApp.',
      });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`PLANIT server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
