import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, MapPin } from 'lucide-react';
import { ResilientImage } from './ResilientImage.tsx';

interface AboutProps {
  compact?: boolean;
}

export function About({ compact = false }: AboutProps) {
  return (
    <section
      id="home-about"
      className="py-20 md:py-28 bg-[#FAF8F4] border-b border-[#0E2B21]/10"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          {/* Editorial Portrait Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 relative overflow-hidden rounded-2xl min-h-[380px] lg:min-h-[540px] bg-[#0E2B21] shadow-sm"
          >
            <ResilientImage
              src="/src/assets/images/about_atelier_decor_1796116232333.jpg"
              alt="Candlelit ivory and champagne gold dining table setting by PLANIT"
              fallbackTitle="Bespoke Banquet & Table Styling"
              className="w-full h-full lg:h-full object-cover object-center"
            />
          </motion.div>

          {/* Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-6 flex flex-col justify-center py-2"
          >
            <p className="text-xs tracking-[0.2em] uppercase text-[#B68D40] font-semibold mb-3">
              About PLANIT
            </p>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] leading-[1.12] font-semibold text-[#0E2B21] mb-6">
              Creating Moments That Last Forever
            </h2>

            <p className="text-base sm:text-[17px] text-[#35443E] leading-[1.75] mb-6">
              At PLANIT Caterers, Decorators &amp; Event Solution, we believe every celebration
              deserves something extraordinary. From the first idea to the final detail, our team
              focuses on creating beautiful environments, memorable experiences, and seamless events
              tailored to your vision.
            </p>

            <p className="text-sm sm:text-base text-[#52605A] leading-relaxed mb-8">
              Based in North Karachi, we bring together stage architecture, floral craftsmanship,
              curated catering arrangements, and attentive event coordination under one dedicated
              roof.
            </p>

            <div className="border-t border-[#0E2B21]/12 pt-6 mb-8 flex items-start gap-3 text-sm text-[#35443E]">
              <MapPin className="w-4 h-4 text-[#B68D40] shrink-0 mt-0.5" />
              <span>
                Iqbal Plaza, Phase 1, Nagan Chowrangi Flyover, Sector 11-C/1, North Karachi
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                to={compact ? '/about' : '/services'}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-[#0E2B21] text-[#FAF8F4] text-sm font-medium hover:bg-[#183E30] transition-colors duration-200 whitespace-nowrap"
              >
                <span>{compact ? 'Read Our Story' : 'Explore Services'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              {!compact && (
                <Link
                  to="/quote"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-[#0E2B21]/20 text-[#0E2B21] text-sm font-medium hover:border-[#B68D40] transition-colors whitespace-nowrap"
                >
                  Request a Quote
                </Link>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
