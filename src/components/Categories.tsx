import React from 'react';
import { motion } from 'framer-motion';
import { categories } from '../data/mock';

const Categories: React.FC = () => {
  return (
    <section id="categories" className="relative bg-[#0a0a0a] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#E60023]">
              Navigation
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-5xl">
              Catégories phares
            </h2>
          </div>
          <p className="max-w-sm text-sm text-white/55 sm:text-base">
            Filtrez par univers clinique et accédez rapidement aux références de votre quotidien.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat, index) => (
            <motion.a
              key={cat.id}
              href="#catalogue"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: index * 0.07 }}
              whileHover={{ y: -6 }}
              className="group relative block aspect-[4/3] overflow-hidden"
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent transition-opacity duration-500 group-hover:from-black/95" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                      {cat.name}
                    </h3>
                    <p className="mt-1 text-sm text-white/60">{cat.count} références</p>
                  </div>
                  <span className="translate-x-2 text-white opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
                    →
                  </span>
                </div>
                <div className="mt-3 h-px w-0 bg-[#E60023] transition-all duration-500 group-hover:w-full" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
