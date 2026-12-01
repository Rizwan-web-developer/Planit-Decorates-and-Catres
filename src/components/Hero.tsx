import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowDown, ArrowRight, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/planitData.ts';
import { buildWhatsAppUrl } from '../lib/validations.ts';
import { ResilientImage } from './ResilientImage.tsx';

export function Hero() {
  const whatsappHref = buildWhatsAppUrl(BUSINESS_INFO.whatsappDefaultMessage);

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-end md:items-center overflow-hidden bg-[#0E2B21] text-[#FAF8F4]"
    >
      {/* Background Stage Visual */}
      <div className="absolute inset-0">
        <ResilientImage
          src="/src/assets/images/hero_wedding_stage_1796116232130.jpg"
          alt="Luxury emerald velvet and champagne gold wedding stage arranged by PLANIT"
          loading="eager"
          fallbackTitle="PLANIT Luxury Stage & Event Styling"
          className="w-full h-full object-cover object-center"
        />
        {/* Measured scrim ensuring >= 4.5:1 text contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#091D16]/90 via-[#091D16]/60 to-[#091D16]/45" />
      </div>

      {/* Editorial Content */}
      <div className="relative z-10 max-w-[1200px] mx-auto w-full px-5 sm:px-8 pt-28 pb-20 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <p className="text-xs sm:text-sm tracking-[0.22em] uppercase text-[#D4B475] font-medium mb-4">
            Crafting Unforgettable Experiences
          </p>

          <h1 className="font-serif text-[clamp(2.5rem,5.4vw,4.5rem)] leading-[1.06] font-semibold text-[#FAF8F4] tracking-tight mb-6">
            Your Vision. Our Passion. Perfectly Planned.
          </h1>

          <p className="text-base sm:text-lg text-[#FAF8F4]/88 leading-relaxed max-w-2xl mb-9">
            From breathtaking wedding celebrations to unforgettable private and corporate events,
            PLANIT transforms your special moments into extraordinary experiences.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/quote"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#C5A059] text-[#0E2B21] text-sm font-semibold tracking-wide hover:bg-[#D4B475] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF8F4]"
            >
              <span>Plan Your Event</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/gallery"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg border border-[#FAF8F4]/40 text-[#FAF8F4] text-sm font-medium hover:bg-[#FAF8F4]/10 transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4B475]"
            >
              Explore Our Work
            </Link>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3 py-3 text-sm font-medium text-[#D4B475] hover:text-[#FAF8F4] transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Us</span>
            </a>
          </div>

          <p className="mt-10 text-xs text-[#FAF8F4]/70 tracking-wide">
            PLANIT Caterers, Decorators &amp; Event Solution · North Karachi, Karachi
          </p>
        </motion.div>
      </div>

      {/* Subtle Scroll Cue */}
      <a
        href="#home-about"
        aria-label="Scroll to overview section"
        className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-2 text-[#FAF8F4]/70 hover:text-[#D4B475] transition-colors"
      >
        <span className="text-[11px] tracking-[0.2em] uppercase">Discover</span>
        <ArrowDown className="w-4 h-4 animate-bounce" />
      </a>
    </section>
  );
}
