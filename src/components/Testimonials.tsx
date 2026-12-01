import { Link } from 'react-router-dom';
import { ExternalLink, MessageSquareQuote } from 'lucide-react';
import { BUSINESS_INFO } from '../data/planitData.ts';

export function Testimonials() {
  return (
    <section className="py-20 md:py-24 bg-[#FAF8F4] border-b border-[#0E2B21]/10">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-white border border-[#0E2B21]/10 rounded-2xl p-8 sm:p-12 shadow-xs">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-2.5 text-xs tracking-[0.2em] uppercase text-[#B68D40] font-semibold mb-3">
              <MessageSquareQuote className="w-4 h-4" />
              <span>Client Reviews</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0E2B21] mb-4">
              Verified Client Experiences &amp; Google Reviews
            </h2>

            <p className="text-sm sm:text-base text-[#35443E] leading-relaxed max-w-2xl">
              We publish only authentic, verified reviews directly from families and corporate
              hosts we have served. Verified testimonials from our Google Business Profile can be
              viewed directly on Google Maps and will be featured right here as they are linked.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
            <a
              href={BUSINESS_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#0E2B21] text-[#FAF8F4] text-sm font-medium hover:bg-[#183E30] transition-colors whitespace-nowrap"
            >
              <span>View Google Profile</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <Link
              to="/quote"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg border border-[#0E2B21]/20 text-[#0E2B21] text-sm font-medium hover:border-[#B68D40] transition-colors whitespace-nowrap"
            >
              Book a Consultation
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
