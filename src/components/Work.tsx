import React from 'react';
import { motion } from 'framer-motion';
import { IMAGES } from '../lib/site';
const ITEMS = [
{
  src: IMAGES.mockups,
  alt: 'Branded mug, tote bag, business cards and rolled poster mockups',
  label: 'Brand kits & merch',
  tall: true
},
{
  src: IMAGES.gifts,
  alt: 'Custom gift items: throw pillow, photo frame, key holder and towel',
  label: 'Personalised gifts',
  tall: false
},
{
  src: IMAGES.hero,
  alt: 'Flat lay of assorted printed products',
  label: 'Print showcase',
  tall: false
}];

export function Work() {
  return (
    <section id="work" className="bg-slate-50 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl">
            <span className="text-sm font-semibold uppercase tracking-wide text-accent-500">
              Our Work
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Real products, real impact
            </h2>
          </div>
          <p className="max-w-sm text-slate-600">
            A glimpse of the designs and printed items we deliver for businesses
            and individuals across Nigeria.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map((item, i) =>
          <motion.figure
            key={item.label}
            initial={{
              opacity: 0,
              y: 24
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true,
              margin: '-60px'
            }}
            transition={{
              duration: 0.5,
              delay: i * 0.1
            }}
            className={`group relative overflow-hidden rounded-2xl shadow-sm ${item.tall ? 'md:row-span-2' : ''}`}>
            
              <img
              src={item.src}
              alt={item.alt}
              className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${item.tall ? 'h-full min-h-[280px]' : 'h-64'}`} />
            
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/70 to-transparent p-5">
                <span className="font-display text-sm font-semibold text-white">
                  {item.label}
                </span>
              </figcaption>
            </motion.figure>
          )}
        </div>
      </div>
    </section>);

}