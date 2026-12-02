import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { products } from '../data/mock';

const FeaturedProducts: React.FC = () => {
  const [active, setActive] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'stock'>('all');

  const visible =
    filter === 'all' ? products : products.filter((p) => p.stock);

  return (
    <section id="catalogue" className="relative overflow-hidden bg-white py-20 sm:py-28">
      <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-[#FFC0CB]/40 blur-3xl" />
      <div className="pointer-events-none absolute -left-16 bottom-10 h-64 w-64 rounded-full bg-[#E60023]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-6 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#E60023]">
              Sélection
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-black sm:text-5xl">
              Produits mis en avant
            </h2>
            <p className="mt-3 max-w-lg text-sm text-black/55 sm:text-base">
              Fiches détaillées, références claires et tarifs pro pour accélérer vos commandes.
            </p>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`px-4 py-2 text-sm font-semibold transition-colors ${
                filter === 'all'
                  ? 'bg-black text-white'
                  : 'bg-black/5 text-black hover:bg-black/10'
              }`}
            >
              Tout voir
            </button>
            <button
              type="button"
              onClick={() => setFilter('stock')}
              className={`px-4 py-2 text-sm font-semibold transition-colors ${
                filter === 'stock'
                  ? 'bg-[#4CAF50] text-white'
                  : 'bg-black/5 text-black hover:bg-black/10'
              }`}
            >
              En stock
            </button>
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((product, index) => (
              <motion.article
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
                onMouseEnter={() => setActive(product.id)}
                onMouseLeave={() => setActive(null)}
                className="group relative overflow-hidden border border-black/10 bg-[#FAFAFA]"
              >
                <div className="relative aspect-[5/4] overflow-hidden">
                  <motion.img
                    src={product.image}
                    alt={product.name}
                    animate={{ scale: active === product.id ? 1.08 : 1 }}
                    transition={{ duration: 0.55 }}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute left-3 top-3">
                    <span
                      className={`inline-block px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-white ${
                        product.stock ? 'bg-[#4CAF50]' : 'bg-black/70'
                      }`}
                    >
                      {product.stock ? 'En stock' : 'Sur commande'}
                    </span>
                  </div>
                  <div
                    className={`absolute inset-x-3 bottom-3 transition-all duration-300 ${
                      active === product.id
                        ? 'translate-y-0 opacity-100'
                        : 'translate-y-0 opacity-100 sm:translate-y-3 sm:opacity-0'
                    }`}
                  >
                    <button
                      type="button"
                      className="w-full bg-[#E60023] py-3 text-sm font-semibold text-white transition-colors hover:bg-[#FF6F00]"
                    >
                      Ajouter au panier
                    </button>
                  </div>
                </div>

                <div className="p-4 sm:p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-black/40">
                    {product.category}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-bold text-black sm:text-xl">
                    {product.name}
                  </h3>
                  <p className="mt-1 text-xs text-black/45">Réf. {product.ref}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <p className="text-lg font-semibold text-black">
                      {product.price}{' '}
                      <span className="text-sm font-medium text-black/45">€ HT</span>
                    </p>
                    <span className="text-sm text-[#E60023] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      Détails →
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
