import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { FEATURED_EXPERIENCES } from '../data/planitData.ts';
import type { EventType } from '../lib/validations.ts';
import { ResilientImage } from './ResilientImage.tsx';

interface EventsProps {
  previewLimit?: number;
}

export function Events({ previewLimit }: EventsProps) {
  const navigate = useNavigate();
  const experiences = previewLimit
    ? FEATURED_EXPERIENCES.slice(0, previewLimit)
    : FEATURED_EXPERIENCES;

  const handlePlanEvent = (eventType: EventType) => {
    navigate('/quote', {
      state: { preselectedEventType: eventType },
    });
  };

  return (
    <section id="events" className="py-20 md:py-28 bg-[#F2EEE6] border-b border-[#0E2B21]/10">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.2em] uppercase text-[#B68D40] font-semibold mb-3">
              Our Events
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] leading-[1.12] font-semibold text-[#0E2B21]">
              Signature Celebration Experiences
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#52605A] max-w-sm">
            Illustrative event formats showcasing how PLANIT coordinates décor, lighting, and
            hospitality for every occasion.
          </p>
        </div>

        <div className="space-y-6">
          {experiences.map((exp, idx) => (
            <motion.article
              key={exp.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.2) }}
              className="grid grid-cols-1 md:grid-cols-12 bg-white border border-[#0E2B21]/10 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-shadow duration-300 group"
            >
              <div className="md:col-span-5 lg:col-span-4 aspect-[16/10] md:aspect-auto md:min-h-[220px] overflow-hidden bg-[#0E2B21]">
                <ResilientImage
                  src={exp.image}
                  alt={exp.title}
                  fallbackTitle={exp.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="md:col-span-7 lg:col-span-8 p-6 sm:p-8 flex flex-col justify-center">
                <p className="text-xs font-medium text-[#B68D40] mb-2">
                  {exp.category} · Illustrative Showcase
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0E2B21] mb-2.5">
                  {exp.title}
                </h3>
                <p className="text-sm sm:text-base text-[#35443E] leading-relaxed max-w-2xl mb-5">
                  {exp.description}
                </p>
                <div>
                  <button
                    type="button"
                    onClick={() => handlePlanEvent(exp.eventType)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#FAF8F4] border border-[#0E2B21]/12 text-sm font-medium text-[#0E2B21] hover:border-[#B68D40] hover:text-[#B68D40] transition-colors cursor-pointer"
                  >
                    <span>Plan a {exp.eventType}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {previewLimit && previewLimit < FEATURED_EXPERIENCES.length && (
          <div className="mt-12 text-center">
            <Link
              to="/events"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#0E2B21] text-[#FAF8F4] text-sm font-medium hover:bg-[#183E30] transition-colors"
            >
              <span>Explore All Event Formats</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
