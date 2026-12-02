import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  { value: '500+', label: 'références dentaires' },
  { value: '24/7', label: 'espace client accessible' },
  { value: 'B2B', label: 'tarifs professionnels' },
  { value: 'SEO', label: 'fiches optimisées' },
  { value: 'GEO', label: 'contenus structurés IA' },
  { value: 'RGPD', label: 'conformité & sécurité' },
];

const MarqueeStats: React.FC = () => {
  const loop = [...stats, ...stats];

  return (
    <section className="overflow-hidden border-y border-white/10 bg-[#111] py-6">
      <motion.div
        className="flex w-max gap-10"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 28, ease: 'linear', repeat: Infinity }}
      >
        {loop.map((stat, i) => (
          <div key={`${stat.label}-${i}`} className="flex items-baseline gap-3 whitespace-nowrap px-2">
            <span className="font-display text-2xl font-bold text-[#E60023] sm:text-3xl">
              {stat.value}
            </span>
            <span className="text-xs uppercase tracking-[0.18em] text-white/50 sm:text-sm">
              {stat.label}
            </span>
          </div>
        ))}
      </motion.div>
    </section>
  );
};

export default MarqueeStats;
