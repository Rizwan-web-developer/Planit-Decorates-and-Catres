import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO, SERVICES } from '../data/planitData.ts';
import { buildWhatsAppUrl, type EventType, type ServiceOption } from '../lib/validations.ts';
import { ResilientImage } from './ResilientImage.tsx';

interface ServicesProps {
  previewLimit?: number;
}

export function Services({ previewLimit }: ServicesProps) {
  const navigate = useNavigate();
  const displayedServices = previewLimit ? SERVICES.slice(0, previewLimit) : SERVICES;

  const whatsappHref = buildWhatsAppUrl(
    'Hello PLANIT! I would like to discuss your catering and decoration service packages.'
  );

  const handleExploreService = (service: ServiceOption, eventType: EventType) => {
    navigate('/quote', {
      state: { preselectedService: service, preselectedEventType: eventType },
    });
  };

  return (
    <section id="services" className="py-20 md:py-28 bg-[#FAF8F4]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#0E2B21]/12 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.2em] uppercase text-[#B68D40] font-semibold mb-3">
              Our Services
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] leading-[1.12] font-semibold text-[#0E2B21]">
              Curated Event, Decor &amp; Catering Capabilities
            </h2>
          </div>

          <div className="flex flex-col items-start md:items-end gap-2">
            <p className="text-xs text-[#52605A] max-w-xs md:text-right">
              All arrangements are tailored per consultation and confirmed by the PLANIT planning
              team.
            </p>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#0E2B21] hover:text-[#B68D40] transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#B68D40]" />
              <span>Discuss Service Packages on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {displayedServices.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.06, 0.25) }}
              className="group flex flex-col bg-white border border-[#0E2B21]/10 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-shadow duration-300"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#0E2B21]">
                <ResilientImage
                  src={service.image}
                  alt={service.imageAlt}
                  fallbackTitle={service.title}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col">
                <div className="flex items-center gap-2 text-xs text-[#52605A] mb-2.5">
                  <span className="font-semibold text-[#B68D40] tabular-nums">
                    {service.number}.
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{service.subtitle}</span>
                </div>

                <h3 className="font-serif text-2xl font-semibold text-[#0E2B21] mb-3">
                  {service.title}
                </h3>

                <p className="text-sm text-[#35443E] leading-relaxed mb-5">
                  {service.description}
                </p>

                <ul className="space-y-1.5 text-xs text-[#52605A] mb-6 border-t border-[#0E2B21]/8 pt-4">
                  {service.offerings.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#B68D40] shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-2 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      handleExploreService(service.preselectService, service.preselectEventType)
                    }
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#FAF8F4] border border-[#0E2B21]/12 text-sm font-medium text-[#0E2B21] hover:border-[#B68D40] hover:text-[#B68D40] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Explore Service</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </button>

                  <a
                    href={buildWhatsAppUrl(
                      `Hello PLANIT! I am interested in ${service.title} (${BUSINESS_INFO.fullName}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-[#52605A] hover:text-[#0E2B21] underline underline-offset-4 whitespace-nowrap"
                  >
                    Inquire
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {previewLimit && previewLimit < SERVICES.length && (
          <div className="mt-12 text-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#0E2B21] text-[#FAF8F4] text-sm font-medium hover:bg-[#183E30] transition-colors"
            >
              <span>View All 6 Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
