import { motion } from 'motion/react';
import {
  Award,
  CalendarCheck,
  Compass,
  Sparkles,
  UtensilsCrossed,
  Wand2,
} from 'lucide-react';
import { VALUE_PROPOSITIONS } from '../data/planitData.ts';

const ICONS = [
  Compass,
  Wand2,
  UtensilsCrossed,
  Sparkles,
  Award,
  CalendarCheck,
];

export function WhyChooseUs() {
  return (
    <section className="py-20 md:py-28 bg-[#0E2B21] text-[#FAF8F4]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-xs tracking-[0.2em] uppercase text-[#D4B475] font-medium mb-3">
            The PLANIT Standard
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] leading-[1.12] font-semibold text-[#FAF8F4]">
            Why Your Special Moments Deserve PLANIT
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {VALUE_PROPOSITIONS.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.25) }}
                className="p-7 sm:p-8 rounded-2xl bg-[#133529]/65 border border-[#FAF8F4]/12 flex flex-col"
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs tracking-[0.18em] text-[#D4B475] font-medium tabular-nums">
                    {item.number}
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-[#0E2B21] border border-[#D4B475]/25 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-[#D4B475]" strokeWidth={1.5} />
                  </div>
                </div>

                <h3 className="font-serif text-2xl font-medium text-[#FAF8F4] mb-3">
                  {item.title}
                </h3>

                <p className="text-sm text-[#FAF8F4]/78 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
