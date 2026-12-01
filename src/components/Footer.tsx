import { Link } from 'react-router-dom';
import { MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO, SERVICES } from '../data/planitData.ts';
import { buildWhatsAppUrl } from '../lib/validations.ts';

export function Footer() {
  const whatsappHref = buildWhatsAppUrl(BUSINESS_INFO.whatsappDefaultMessage);

  return (
    <footer className="bg-[#091D16] text-[#FAF8F4] border-t border-[#FAF8F4]/10">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#FAF8F4]/12">
          {/* Brand */}
          <div className="md:col-span-5">
            <Link
              to="/"
              className="font-serif text-3xl font-semibold tracking-[0.14em] text-[#FAF8F4] inline-block mb-4"
            >
              PLANIT
            </Link>
            <p className="text-sm text-[#FAF8F4]/78 leading-relaxed max-w-sm mb-6">
              {BUSINESS_INFO.fullName}. Crafting thoughtful wedding stages, curated catering
              presentations, and seamlessly managed celebrations across Karachi.
            </p>
            <div className="flex flex-wrap gap-4 text-sm">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 text-[#D4B475] hover:text-[#FAF8F4] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#D4B475] hover:text-[#FAF8F4] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="font-serif text-lg font-medium text-[#D4B475] mb-4">Pages</h3>
            <ul className="space-y-2.5 text-sm text-[#FAF8F4]/80">
              <li>
                <Link to="/" className="hover:text-[#FAF8F4] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#FAF8F4] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#FAF8F4] transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-[#FAF8F4] transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/events" className="hover:text-[#FAF8F4] transition-colors">
                  Our Events
                </Link>
              </li>
              <li>
                <Link to="/quote" className="hover:text-[#FAF8F4] transition-colors">
                  Request a Quote
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#FAF8F4] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services + Address */}
          <div className="md:col-span-4">
            <h3 className="font-serif text-lg font-medium text-[#D4B475] mb-4">Services</h3>
            <ul className="grid grid-cols-1 gap-2 text-sm text-[#FAF8F4]/80 mb-6">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link to="/services" className="hover:text-[#FAF8F4] transition-colors">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="text-xs text-[#FAF8F4]/65 leading-relaxed">
              {BUSINESS_INFO.address}
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#FAF8F4]/65">
          <p>© 2026 PLANIT Caterers, Decorators &amp; Event Solution. All Rights Reserved.</p>
          <a
            href={BUSINESS_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#D4B475] transition-colors"
          >
            Google Maps Location
          </a>
        </div>
      </div>
    </footer>
  );
}
