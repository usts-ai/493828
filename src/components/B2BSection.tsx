import React from 'react';
import { motion } from 'framer-motion';
import { benefits } from '../data/mock';

const B2BSection: React.FC = () => {
  return (
    <section id="b2b" className="relative overflow-hidden bg-black py-20 sm:py-28">
      <div className="absolute inset-0 opacity-40">
        <img
          src="https://images.pexels.com/photos/3845810/pexels-photo-3845810.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt="Professionnels de santé dentaire"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/70" />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#FF6F00]">
            Espace client B2B
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-white sm:text-5xl">
            Un portail pensé pour les achats dentaires professionnels
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-white/65 sm:text-base">
            Inscription validée, prix négociés, historique de commandes et factures au même endroit.
            ORALYS accélère le quotidien des cabinets et centrales d’achat.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#faq"
              className="inline-flex items-center justify-center bg-[#E60023] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#FF6F00]"
            >
              Demander un accès
            </a>
            <a
              href="#catalogue"
              className="inline-flex items-center justify-center border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-white hover:text-black"
            >
              Parcourir sans compte
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {benefits.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ scale: 1.02 }}
              className="border border-white/10 bg-white/5 p-5 backdrop-blur-md transition-colors hover:border-[#E60023]/50 hover:bg-white/10"
            >
              <div className="mb-4 h-1 w-10 bg-[#E60023]" />
              <h3 className="font-display text-lg font-bold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default B2BSection;
