import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Our Events', to: '/events' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const solidHeader = scrolled || mobileOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        solidHeader
          ? 'bg-[#FAF8F4]/95 backdrop-blur-md border-b border-[#0E2B21]/10 text-[#13201B]'
          : 'bg-gradient-to-b from-[#0A1F18]/75 to-transparent text-[#FAF8F4]'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <Link
          to="/"
          className="font-serif text-2xl md:text-[26px] font-semibold tracking-[0.14em] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B68D40]"
        >
          PLANIT
        </Link>

        {/* Zone 2: Concise Single-Line Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-7 text-sm font-medium"
        >
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:transition-all after:duration-200 ${
                  isActive
                    ? solidHeader
                      ? 'text-[#0E2B21] font-semibold after:w-full after:bg-[#B68D40]'
                      : 'text-white font-semibold after:w-full after:bg-[#D4B475]'
                    : solidHeader
                    ? 'text-[#13201B]/75 hover:text-[#0E2B21] after:w-0 hover:after:w-full after:bg-[#B68D40]'
                    : 'text-[#FAF8F4]/85 hover:text-white after:w-0 hover:after:w-full after:bg-[#D4B475]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/quote"
            className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-xs md:text-sm font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B68D40] ${
              solidHeader
                ? 'bg-[#0E2B21] text-[#FAF8F4] hover:bg-[#183E30]'
                : 'bg-[#C5A059] text-[#0E2B21] hover:bg-[#D4B475]'
            }`}
          >
            Request a Quote
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg -mr-2 focus-visible:outline-2 focus-visible:outline-[#B68D40]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            aria-label="Mobile Navigation"
            className="lg:hidden bg-[#FAF8F4] text-[#13201B] border-b border-[#0E2B21]/10 px-6 py-6 flex flex-col gap-1.5"
          >
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `py-3 px-3 rounded-lg text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#0E2B21]/8 text-[#0E2B21] font-semibold'
                      : 'text-[#35443E] hover:bg-[#0E2B21]/5'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Link
              to="/quote"
              className="mt-3 w-full inline-flex items-center justify-center px-5 py-3.5 rounded-lg text-sm font-medium bg-[#0E2B21] text-[#FAF8F4]"
            >
              Request a Quote
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
