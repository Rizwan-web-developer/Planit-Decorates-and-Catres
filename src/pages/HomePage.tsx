import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { About } from '../components/About.tsx';
import { Gallery } from '../components/Gallery.tsx';
import { Hero } from '../components/Hero.tsx';
import { Services } from '../components/Services.tsx';
import { Testimonials } from '../components/Testimonials.tsx';
import { WhyChooseUs } from '../components/WhyChooseUs.tsx';
import { BUSINESS_INFO } from '../data/planitData.ts';
import { buildWhatsAppUrl } from '../lib/validations.ts';

export function HomePage() {
  const whatsappHref = buildWhatsAppUrl(BUSINESS_INFO.whatsappDefaultMessage);

  return (
    <>
      <Hero />
      <About compact />
      <Services previewLimit={3} />
      <WhyChooseUs />
      <Gallery previewLimit={3} />
      <Testimonials />

      {/* Home Conversion Banner */}
      <section className="py-20 md:py-24 bg-[#FAF8F4]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="rounded-2xl bg-[#0E2B21] text-[#FAF8F4] p-8 sm:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs tracking-[0.2em] uppercase text-[#D4B475] font-medium mb-3">
                Begin Planning
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] leading-[1.12] font-semibold mb-4">
                Let&apos;s Plan Something Extraordinary Together
              </h2>
              <p className="text-sm sm:text-base text-[#FAF8F4]/80 leading-relaxed">
                Share your celebration date, guest count, and styling vision to receive a tailored
                consultation from our North Karachi planning team.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <Link
                to="/quote"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#C5A059] text-[#0E2B21] text-sm font-semibold hover:bg-[#D4B475] transition-colors whitespace-nowrap"
              >
                <span>Request Your Event Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-[#FAF8F4]/30 text-[#FAF8F4] text-sm font-medium hover:bg-[#FAF8F4]/10 transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#D4B475]" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
