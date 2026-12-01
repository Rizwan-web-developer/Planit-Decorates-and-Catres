export const EVENT_TYPES = [
  'Wedding',
  'Reception',
  'Mehndi',
  'Engagement',
  'Birthday',
  'Corporate Event',
  'Catering',
  'Other',
] as const;

export type EventType = (typeof EVENT_TYPES)[number];

export const SERVICE_OPTIONS = [
  'Decoration',
  'Catering',
  'Complete Event Management',
  'Stage Setup',
  'Other',
] as const;

export type ServiceOption = (typeof SERVICE_OPTIONS)[number];

export const BUDGET_OPTIONS = [
  'Under PKR 150,000',
  'PKR 150,000 – 350,000',
  'PKR 350,000 – 750,000',
  'PKR 750,000 – 1,500,000',
  'PKR 1,500,000+',
  'Flexible / To Be Discussed',
] as const;

export interface InquiryFormInput {
  full_name: string;
  phone: string;
  email?: string;
  event_type: string;
  event_date?: string;
  guest_count?: string | number | null;
  event_location: string;
  required_services: string[];
  estimated_budget?: string;
  additional_requirements?: string;
  website?: string; // Honeypot field
}

export interface SanitizedInquiryPayload {
  full_name: string;
  phone: string;
  email: string | null;
  event_type: EventType;
  event_date: string | null;
  guest_count: number | null;
  event_location: string;
  required_services: ServiceOption[];
  estimated_budget: string | null;
  additional_requirements: string | null;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
  data?: SanitizedInquiryPayload;
}

export function normalizePhone(raw: string): string {
  return raw.replace(/[^\d+]/g, '').trim();
}

export function isValidPhone(raw: string): boolean {
  const cleaned = raw.replace(/[\s\-().]/g, '');
  // Accepts Pakistani local (03XXXXXXXXX), international (+923XXXXXXXXX), or standard 7-15 digit phone numbers
  return /^\+?\d{7,15}$/.test(cleaned);
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

export function validateInquiryPayload(input: InquiryFormInput): ValidationResult {
  const errors: Record<string, string> = {};

  const fullName = typeof input.full_name === 'string' ? input.full_name.trim() : '';
  if (fullName.length < 2 || fullName.length > 120) {
    errors.full_name = 'Please enter your full name (2–120 characters).';
  }

  const phoneRaw = typeof input.phone === 'string' ? input.phone.trim() : '';
  if (!phoneRaw || !isValidPhone(phoneRaw)) {
    errors.phone = 'Please provide a valid phone or WhatsApp number (e.g., +92 345 2098427).';
  }

  const emailRaw = typeof input.email === 'string' ? input.email.trim() : '';
  if (emailRaw && (!isValidEmail(emailRaw) || emailRaw.length > 160)) {
    errors.email = 'Please enter a valid email address or leave this field blank.';
  }

  const eventTypeRaw = typeof input.event_type === 'string' ? input.event_type.trim() : '';
  if (!EVENT_TYPES.includes(eventTypeRaw as EventType)) {
    errors.event_type = 'Please select an event type.';
  }

  const eventLocation = typeof input.event_location === 'string' ? input.event_location.trim() : '';
  if (eventLocation.length < 2 || eventLocation.length > 200) {
    errors.event_location = 'Please enter the event venue or area in Karachi.';
  }

  let eventDate: string | null = null;
  if (typeof input.event_date === 'string' && input.event_date.trim() !== '') {
    const dateVal = input.event_date.trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateVal) || Number.isNaN(Date.parse(dateVal))) {
      errors.event_date = 'Please select a valid calendar date.';
    } else {
      eventDate = dateVal;
    }
  }

  let guestCount: number | null = null;
  if (
    input.guest_count !== undefined &&
    input.guest_count !== null &&
    String(input.guest_count).trim() !== ''
  ) {
    const parsed = Number(input.guest_count);
    if (!Number.isInteger(parsed) || parsed < 1 || parsed > 25000) {
      errors.guest_count = 'Expected guests must be a whole number between 1 and 25,000.';
    } else {
      guestCount = parsed;
    }
  }

  const rawServices = Array.isArray(input.required_services) ? input.required_services : [];
  const validServices = Array.from(
    new Set(
      rawServices.filter((s): s is ServiceOption =>
        SERVICE_OPTIONS.includes(s as ServiceOption)
      )
    )
  );

  const budgetRaw = typeof input.estimated_budget === 'string' ? input.estimated_budget.trim() : '';
  let estimatedBudget: string | null = null;
  if (budgetRaw) {
    if (BUDGET_OPTIONS.includes(budgetRaw as (typeof BUDGET_OPTIONS)[number])) {
      estimatedBudget = budgetRaw;
    } else {
      errors.estimated_budget = 'Please choose a valid budget range.';
    }
  }

  const additionalRaw =
    typeof input.additional_requirements === 'string'
      ? input.additional_requirements.trim()
      : '';
  if (additionalRaw.length > 2000) {
    errors.additional_requirements = 'Additional requirements must be under 2,000 characters.';
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    data: {
      full_name: fullName,
      phone: phoneRaw,
      email: emailRaw || null,
      event_type: eventTypeRaw as EventType,
      event_date: eventDate,
      guest_count: guestCount,
      event_location: eventLocation,
      required_services: validServices,
      estimated_budget: estimatedBudget,
      additional_requirements: additionalRaw || null,
    },
  };
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/923452098427?text=${encodeURIComponent(message)}`;
}

export function buildQuoteWhatsAppMessage(inquiry: SanitizedInquiryPayload): string {
  const lines = [
    'Hello PLANIT! I have just submitted an event quote inquiry on your website:',
    `• Name: ${inquiry.full_name}`,
    `• Phone: ${inquiry.phone}`,
    `• Event Type: ${inquiry.event_type}`,
    `• Location: ${inquiry.event_location}`,
  ];
  if (inquiry.event_date) lines.push(`• Preferred Date: ${inquiry.event_date}`);
  if (inquiry.guest_count) lines.push(`• Expected Guests: ${inquiry.guest_count}`);
  if (inquiry.required_services.length > 0) {
    lines.push(`• Services: ${inquiry.required_services.join(', ')}`);
  }
  if (inquiry.estimated_budget) lines.push(`• Estimated Budget: ${inquiry.estimated_budget}`);
  if (inquiry.additional_requirements) {
    lines.push(`• Notes: ${inquiry.additional_requirements}`);
  }
  return lines.join('\n');
}
