-- Supabase SQL Migration for PLANIT Caterers, Decorators & Event Solution
-- Run this in your Supabase SQL Editor to create the event_inquiries table with strict RLS.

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

-- Enable Row Level Security
ALTER TABLE public.event_inquiries ENABLE ROW LEVEL SECURITY;

-- Allow anonymous visitors to insert valid new inquiries only
CREATE POLICY "Allow anonymous quote inquiry inserts"
  ON public.event_inquiries
  FOR INSERT
  TO anon
  WITH CHECK (
    status = 'new'
    AND char_length(trim(full_name)) >= 2
    AND char_length(trim(phone)) >= 7
    AND char_length(trim(event_location)) >= 2
  );

-- Anonymous visitors cannot read, update, or delete any inquiries.
-- Only service_role (backend server) bypasses RLS to administer inquiries.
