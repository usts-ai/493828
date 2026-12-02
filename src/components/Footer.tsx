import React from 'react';
import { motion } from 'framer-motion';

const socials = [
  { label: 'LinkedIn', href: '#' },
  { label: 'Instagram', href: '#' },
  { label: 'YouTube', href: '#' },
  { label: 'X', href: '#' },
];

const columns = [
  {
    title: 'Boutique',
    links: ['Catalogue', 'Nouveautés', 'Promotions', 'Marques'],
  },
  {
    title: 'Compte pro',
    links: ['Inscription B2B', 'Connexion', 'Suivi commandes', 'Factures'],
  },
  {
    title: 'Légal',
    links: ['Mentions légales', 'CGV', 'Politique cookies', 'RGPD'],
  },
];

const Footer: React.FC = () => {
  return (
    <footer className="relative overflow-hidden bg-black text-white">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E60023] to-transparent" />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <a href="#top" className="inline-flex items-baseline gap-1">
              <span className="font-display text-3xl font-extrabold tracking-tight">ORALYS</span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E60023]">
                Pro
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/55">
              E-commerce B2B d’articles dentaires : catalogue riche, parcours fluide et optimisation
              SEO / GEO intégrée.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {socials.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  whileHover={{ y: -3, color: '#E60023' }}
                  className="border border-white/15 px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white/70 transition-colors hover:border-[#E60023]"
                >
                  {s.label}
                </motion.a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FF6F00]">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#top"
                      className="group relative inline-block text-sm text-white/60 transition-colors hover:text-white"
                    >
                      {link}
                      <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-[#E60023] transition-all duration-300 group-hover:w-full" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} ORALYS Pro — Tous droits réservés
          </p>
          <p className="text-xs text-white/40">
            Démo visuelle e-commerce dentaire B2B
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
