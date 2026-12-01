import { ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/planitData.ts';
import { buildWhatsAppUrl } from '../lib/validations.ts';

export function Contact() {
  const whatsappHref = buildWhatsAppUrl(BUSINESS_INFO.whatsappDefaultMessage);

  return (
    <section id="contact" className="py-20 md:py-28 bg-[#FAF8F4]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Contact Details */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs tracking-[0.2em] uppercase text-[#B68D40] font-semibold mb-3">
              Visit Or Connect
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] leading-[1.12] font-semibold text-[#0E2B21] mb-4">
              Let&apos;s Make Your Next Event Unforgettable
            </h2>
            <p className="text-base text-[#35443E] leading-relaxed mb-8">
              Reach out to {BUSINESS_INFO.fullName} directly by phone, WhatsApp, or visit our
              North Karachi office to discuss your upcoming event.
            </p>

            <div className="space-y-6 border-t border-[#0E2B21]/12 pt-7">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#0E2B21]/12 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-[#B68D40]" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#52605A] font-medium">
                    Phone
                  </p>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="text-lg font-medium text-[#0E2B21] hover:text-[#B68D40] transition-colors tabular-nums"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#0E2B21]/12 flex items-center justify-center shrink-0">
                  <MessageCircle className="w-4 h-4 text-[#B68D40]" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#52605A] font-medium">
                    WhatsApp
                  </p>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-lg font-medium text-[#0E2B21] hover:text-[#B68D40] transition-colors tabular-nums"
                  >
                    {BUSINESS_INFO.phoneInternational}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#0E2B21]/12 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-[#B68D40]" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#52605A] font-medium">
                    Office Address
                  </p>
                  <p className="text-sm sm:text-base text-[#35443E] leading-relaxed mt-0.5">
                    {BUSINESS_INFO.address}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 mt-9">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#0E2B21] text-[#FAF8F4] text-sm font-medium hover:bg-[#183E30] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#D4B475]" />
                <span>Call {BUSINESS_INFO.phoneDisplay}</span>
              </a>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-[#0E2B21]/25 text-[#0E2B21] text-sm font-medium hover:border-[#B68D40] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#B68D40]" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Architectural Directions Card */}
          <div className="lg:col-span-6 bg-[#0E2B21] text-[#FAF8F4] rounded-2xl p-8 sm:p-12 flex flex-col justify-between min-h-[380px] shadow-sm">
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-[#D4B475] font-medium mb-3">
                North Karachi Studio
              </p>
              <h3 className="font-serif text-3xl font-semibold text-[#FAF8F4] mb-4">
                {BUSINESS_INFO.fullName}
              </h3>
              <p className="text-sm sm:text-base text-[#FAF8F4]/80 leading-relaxed mb-8">
                Conveniently located at Iqbal Plaza, Phase 1 near the Nagan Chowrangi Flyover in
                Sector 11-C/1, North Karachi.
              </p>
            </div>

            <div className="border-t border-[#FAF8F4]/15 pt-7 space-y-5">
              <div className="text-xs text-[#FAF8F4]/75 leading-relaxed">
                <span className="block text-[#D4B475] uppercase tracking-wider mb-1">
                  Landmark &amp; Sector
                </span>
                Shop No. A-4, Iqbal Plaza · Nagan Chowrangi Flyover · Sector 11-C/1
              </div>

              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#C5A059] text-[#0E2B21] text-sm font-semibold hover:bg-[#D4B475] transition-colors w-full sm:w-auto"
              >
                <span>Open Directions in Google Maps</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
