import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

interface PageHeaderProps {
  kicker: string;
  title: string;
  description: string;
  currentLabel: string;
}

export function PageHeader({ kicker, title, description, currentLabel }: PageHeaderProps) {
  return (
    <section className="relative bg-[#0E2B21] text-[#FAF8F4] pt-28 pb-16 md:pt-36 md:pb-20 border-b border-[#FAF8F4]/10 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#FAF8F4]/65 mb-5">
            <Link to="/" className="hover:text-[#D4B475] transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#D4B475]">{currentLabel}</span>
          </nav>

          <p className="text-xs tracking-[0.2em] uppercase text-[#D4B475] font-medium mb-3">
            {kicker}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] leading-[1.08] font-semibold text-[#FAF8F4] mb-4">
            {title}
          </h1>
          <p className="text-base sm:text-lg text-[#FAF8F4]/80 leading-relaxed max-w-2xl">
            {description}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
