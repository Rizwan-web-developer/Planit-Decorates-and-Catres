import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Loader2, MessageCircle, Send } from 'lucide-react';
import {
  BUDGET_OPTIONS,
  EVENT_TYPES,
  SERVICE_OPTIONS,
  buildQuoteWhatsAppMessage,
  buildWhatsAppUrl,
  validateInquiryPayload,
  type EventType,
  type SanitizedInquiryPayload,
  type ServiceOption,
} from '../lib/validations.ts';

interface QuoteFormProps {
  preselectedEventType?: EventType | null;
  preselectedService?: ServiceOption | null;
  preselectNonce?: number;
}

interface FormState {
  full_name: string;
  phone: string;
  email: string;
  event_type: EventType;
  event_date: string;
  guest_count: string;
  event_location: string;
  required_services: ServiceOption[];
  estimated_budget: string;
  additional_requirements: string;
  website: string; // Honeypot field
}

const INITIAL_FORM_STATE: FormState = {
  full_name: '',
  phone: '',
  email: '',
  event_type: 'Wedding',
  event_date: '',
  guest_count: '',
  event_location: '',
  required_services: [],
  estimated_budget: '',
  additional_requirements: '',
  website: '',
};

export function QuoteForm({
  preselectedEventType,
  preselectedService,
  preselectNonce = 0,
}: QuoteFormProps) {
  const [form, setForm] = useState<FormState>(() => ({
    ...INITIAL_FORM_STATE,
    event_type: preselectedEventType || INITIAL_FORM_STATE.event_type,
    required_services: preselectedService ? [preselectedService] : [],
  }));
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<{
    inquiryId?: string;
    message: string;
    payload: SanitizedInquiryPayload;
  } | null>(null);

  useEffect(() => {
    if (!preselectedEventType && !preselectedService && preselectNonce === 0) return;
    setSubmittedRecord(null);
    setForm((prev) => ({
      ...prev,
      event_type: preselectedEventType || prev.event_type,
      required_services:
        preselectedService && !prev.required_services.includes(preselectedService)
          ? [...prev.required_services, preselectedService]
          : prev.required_services,
    }));
  }, [preselectedEventType, preselectedService, preselectNonce]);

  const toggleService = (service: ServiceOption) => {
    setForm((prev) => {
      const exists = prev.required_services.includes(service);
      return {
        ...prev,
        required_services: exists
          ? prev.required_services.filter((s) => s !== service)
          : [...prev.required_services, service],
      };
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    setSubmitError(null);
    const validation = validateInquiryPayload(form);
    if (!validation.valid || !validation.data) {
      setFieldErrors(validation.errors);
      setSubmitError('Please review the highlighted fields before submitting your quote request.');
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        if (result.fieldErrors) {
          setFieldErrors(result.fieldErrors);
        }
        setSubmitError(
          result.error ||
            'Unable to submit your inquiry right now. Please try again or reach us on WhatsApp.'
        );
        return;
      }

      setSubmittedRecord({
        inquiryId: result.inquiryId,
        message:
          result.message ||
          'Thank you for choosing PLANIT! Your event inquiry has been received successfully. Our team will contact you soon.',
        payload: validation.data,
      });
      setForm(INITIAL_FORM_STATE);
    } catch {
      setSubmitError(
        'Network error while submitting your inquiry. Please check your connection or message us directly on WhatsApp.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="quote" className="py-20 md:py-28 bg-[#FAF8F4] border-b border-[#0E2B21]/10">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5">
            <p className="text-xs tracking-[0.2em] uppercase text-[#B68D40] font-semibold mb-3">
              Event Consultation
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] leading-[1.12] font-semibold text-[#0E2B21] mb-5">
              Let&apos;s Plan Something Extraordinary
            </h2>
            <p className="text-base text-[#35443E] leading-relaxed mb-8">
              Tell us about your upcoming celebration. Our team will connect with you to discuss
              your requirements and create an experience tailored to your vision.
            </p>

            <div className="border-t border-[#0E2B21]/12 pt-6 space-y-4 text-sm text-[#35443E]">
              <div className="p-5 rounded-xl bg-white border border-[#0E2B21]/10">
                <p className="font-medium text-[#0E2B21]">What happens next</p>
                <p className="text-[#52605A] mt-1 leading-relaxed">
                  Your event inquiry is securely saved for our North Karachi planning team, who
                  will follow up by phone or WhatsApp to review menus, stage concepts, and venue
                  logistics.
                </p>
              </div>
              <div className="p-5 rounded-xl bg-white border border-[#0E2B21]/10">
                <p className="font-medium text-[#0E2B21]">Direct Consultation</p>
                <p className="text-[#52605A] mt-1 tabular-nums">+92 345 2098427</p>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7 bg-white border border-[#0E2B21]/12 rounded-2xl p-6 sm:p-10 shadow-xs">
            {submittedRecord ? (
              <div role="status" className="py-6">
                <div className="w-12 h-12 rounded-xl bg-[#0E2B21] text-[#D4B475] flex items-center justify-center mb-5">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-3xl font-semibold text-[#0E2B21] mb-3">
                  Inquiry Received
                </h3>
                <p className="text-base text-[#35443E] leading-relaxed mb-6">
                  {submittedRecord.message}
                </p>

                <div className="bg-[#FAF8F4] border border-[#0E2B21]/10 rounded-xl p-5 text-sm text-[#35443E] space-y-1.5 mb-7">
                  <p>
                    <span className="font-medium text-[#0E2B21]">Event Type:</span>{' '}
                    {submittedRecord.payload.event_type}
                  </p>
                  <p>
                    <span className="font-medium text-[#0E2B21]">Location:</span>{' '}
                    {submittedRecord.payload.event_location}
                  </p>
                  {submittedRecord.payload.event_date && (
                    <p>
                      <span className="font-medium text-[#0E2B21]">Preferred Date:</span>{' '}
                      <span className="tabular-nums">{submittedRecord.payload.event_date}</span>
                    </p>
                  )}
                  {submittedRecord.inquiryId && (
                    <p className="text-xs text-[#52605A] pt-1">
                      Reference ID:{' '}
                      <span className="tabular-nums">{submittedRecord.inquiryId}</span>
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={buildWhatsAppUrl(buildQuoteWhatsAppMessage(submittedRecord.payload))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#0E2B21] text-[#FAF8F4] text-sm font-medium hover:bg-[#183E30] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#D4B475]" />
                    <span>Send Inquiry Summary on WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSubmittedRecord(null)}
                    className="px-5 py-3.5 rounded-lg border border-[#0E2B21]/20 text-sm font-medium text-[#0E2B21] hover:border-[#0E2B21] transition-colors cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* Honeypot anti-spam trap */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="company-website">Website</label>
                  <input
                    id="company-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={(e) => setForm((p) => ({ ...p, website: e.target.value }))}
                  />
                </div>

                {submitError && (
                  <div
                    role="alert"
                    className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-900 text-sm"
                  >
                    {submitError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* 1. Full Name */}
                  <div>
                    <label
                      htmlFor="full_name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#0E2B21] mb-2"
                    >
                      Full Name <span className="text-[#B68D40]">*</span>
                    </label>
                    <input
                      id="full_name"
                      name="full_name"
                      type="text"
                      required
                      placeholder="Your full name"
                      value={form.full_name}
                      onChange={(e) => setForm((p) => ({ ...p, full_name: e.target.value }))}
                      className="w-full px-4 py-3 rounded-lg bg-[#FAF8F4] border border-[#0E2B21]/20 text-sm text-[#13201B] focus:outline-none focus:border-[#B68D40]"
                    />
                    {fieldErrors.full_name && (
                      <p className="text-xs text-red-700 mt-1.5">{fieldErrors.full_name}</p>
                    )}
                  </div>

                  {/* 2. Phone Number */}
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#0E2B21] mb-2"
                    >
                      Phone Number <span className="text-[#B68D40]">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      placeholder="+92 3XX XXXXXXX"
                      value={form.phone}
                      onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                      className="w-full px-4 py-3 rounded-lg bg-[#FAF8F4] border border-[#0E2B21]/20 text-sm text-[#13201B] tabular-nums focus:outline-none focus:border-[#B68D40]"
                    />
                    {fieldErrors.phone && (
                      <p className="text-xs text-red-700 mt-1.5">{fieldErrors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* 3. Email Address */}
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#0E2B21] mb-2"
                    >
                      Email Address <span className="text-[#52605A] font-normal">(Optional)</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                      className="w-full px-4 py-3 rounded-lg bg-[#FAF8F4] border border-[#0E2B21]/20 text-sm text-[#13201B] focus:outline-none focus:border-[#B68D40]"
                    />
                    {fieldErrors.email && (
                      <p className="text-xs text-red-700 mt-1.5">{fieldErrors.email}</p>
                    )}
                  </div>

                  {/* 4. Event Type */}
                  <div>
                    <label
                      htmlFor="event_type"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#0E2B21] mb-2"
                    >
                      Event Type <span className="text-[#B68D40]">*</span>
                    </label>
                    <select
                      id="event_type"
                      name="event_type"
                      required
                      value={form.event_type}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, event_type: e.target.value as EventType }))
                      }
                      className="w-full px-4 py-3 rounded-lg bg-[#FAF8F4] border border-[#0E2B21]/20 text-sm text-[#13201B] focus:outline-none focus:border-[#B68D40]"
                    >
                      {EVENT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                    {fieldErrors.event_type && (
                      <p className="text-xs text-red-700 mt-1.5">{fieldErrors.event_type}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* 5. Event Date */}
                  <div>
                    <label
                      htmlFor="event_date"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#0E2B21] mb-2"
                    >
                      Event Date <span className="text-[#52605A] font-normal">(Optional)</span>
                    </label>
                    <input
                      id="event_date"
                      name="event_date"
                      type="date"
                      value={form.event_date}
                      onChange={(e) => setForm((p) => ({ ...p, event_date: e.target.value }))}
                      className="w-full px-4 py-3 rounded-lg bg-[#FAF8F4] border border-[#0E2B21]/20 text-sm text-[#13201B] tabular-nums focus:outline-none focus:border-[#B68D40]"
                    />
                    {fieldErrors.event_date && (
                      <p className="text-xs text-red-700 mt-1.5">{fieldErrors.event_date}</p>
                    )}
                  </div>

                  {/* 6. Expected Guests */}
                  <div>
                    <label
                      htmlFor="guest_count"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#0E2B21] mb-2"
                    >
                      Expected Guests <span className="text-[#52605A] font-normal">(Optional)</span>
                    </label>
                    <input
                      id="guest_count"
                      name="guest_count"
                      type="number"
                      min={1}
                      max={25000}
                      placeholder="e.g. 250"
                      value={form.guest_count}
                      onChange={(e) => setForm((p) => ({ ...p, guest_count: e.target.value }))}
                      className="w-full px-4 py-3 rounded-lg bg-[#FAF8F4] border border-[#0E2B21]/20 text-sm text-[#13201B] tabular-nums focus:outline-none focus:border-[#B68D40]"
                    />
                    {fieldErrors.guest_count && (
                      <p className="text-xs text-red-700 mt-1.5">{fieldErrors.guest_count}</p>
                    )}
                  </div>
                </div>

                {/* 7. Event Location */}
                <div>
                  <label
                    htmlFor="event_location"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#0E2B21] mb-2"
                  >
                    Event Location / Venue <span className="text-[#B68D40]">*</span>
                  </label>
                  <input
                    id="event_location"
                    name="event_location"
                    type="text"
                    required
                    placeholder="e.g. North Karachi, Gulshan, DHA, or Banquet Name"
                    value={form.event_location}
                    onChange={(e) => setForm((p) => ({ ...p, event_location: e.target.value }))}
                    className="w-full px-4 py-3 rounded-lg bg-[#FAF8F4] border border-[#0E2B21]/20 text-sm text-[#13201B] focus:outline-none focus:border-[#B68D40]"
                  />
                  {fieldErrors.event_location && (
                    <p className="text-xs text-red-700 mt-1.5">{fieldErrors.event_location}</p>
                  )}
                </div>

                {/* 8. Required Services (Multi-select) */}
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#0E2B21] mb-2.5">
                    Required Services
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {SERVICE_OPTIONS.map((service) => {
                      const selected = form.required_services.includes(service);
                      return (
                        <button
                          key={service}
                          type="button"
                          onClick={() => toggleService(service)}
                          aria-pressed={selected}
                          className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                            selected
                              ? 'bg-[#0E2B21] text-[#FAF8F4] border-[#0E2B21]'
                              : 'bg-[#FAF8F4] text-[#35443E] border-[#0E2B21]/20 hover:border-[#B68D40]'
                          }`}
                        >
                          {service}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 9. Estimated Budget */}
                <div>
                  <label
                    htmlFor="estimated_budget"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#0E2B21] mb-2"
                  >
                    Estimated Budget <span className="text-[#52605A] font-normal">(Optional)</span>
                  </label>
                  <select
                    id="estimated_budget"
                    name="estimated_budget"
                    value={form.estimated_budget}
                    onChange={(e) => setForm((p) => ({ ...p, estimated_budget: e.target.value }))}
                    className="w-full px-4 py-3 rounded-lg bg-[#FAF8F4] border border-[#0E2B21]/20 text-sm text-[#13201B] focus:outline-none focus:border-[#B68D40]"
                  >
                    <option value="">Select an estimated budget range</option>
                    {BUDGET_OPTIONS.map((budget) => (
                      <option key={budget} value={budget}>
                        {budget}
                      </option>
                    ))}
                  </select>
                </div>

                {/* 10. Additional Requirements */}
                <div>
                  <label
                    htmlFor="additional_requirements"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#0E2B21] mb-2"
                  >
                    Additional Requirements
                  </label>
                  <textarea
                    id="additional_requirements"
                    name="additional_requirements"
                    rows={4}
                    placeholder="Share your preferred color theme, stage ideas, menu preferences, or special timings..."
                    value={form.additional_requirements}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, additional_requirements: e.target.value }))
                    }
                    className="w-full px-4 py-3 rounded-lg bg-[#FAF8F4] border border-[#0E2B21]/20 text-sm text-[#13201B] focus:outline-none focus:border-[#B68D40] resize-y"
                  />
                  {fieldErrors.additional_requirements && (
                    <p className="text-xs text-red-700 mt-1.5">
                      {fieldErrors.additional_requirements}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-lg bg-[#0E2B21] text-[#FAF8F4] text-sm font-semibold tracking-wide hover:bg-[#183E30] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting Your Inquiry...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-[#D4B475]" />
                      <span>Request Your Event Quote</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
