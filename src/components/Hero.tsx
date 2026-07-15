import React from 'react';
import { motion } from 'framer-motion';
import { PhoneIcon, ArrowRightIcon, CheckCircleIcon } from 'lucide-react';
import { IMAGES, WHATSAPP_URL } from '../lib/site';
const HIGHLIGHTS = ['Fast turnaround', 'Premium quality', 'Nationwide delivery'];
export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-brand-50 pt-28 pb-16 md:pt-36 md:pb-24">
      
      {/* soft decorative shapes */}
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-100/70"
        aria-hidden="true" />
      
      <div
        className="pointer-events-none absolute -left-16 bottom-10 h-48 w-48 rounded-full bg-accent-500/10"
        aria-hidden="true" />
      

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-2">
        <motion.div
          initial={{
            opacity: 0,
            y: 24
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 0.6,
            ease: 'easeOut'
          }}>
          
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-brand-700">
            Print • Design • Branding
          </span>

          <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Let's talk{' '}
            <span className="relative whitespace-nowrap text-brand-600">
              business
              <svg
                className="absolute -bottom-2 left-0 w-full"
                height="10"
                viewBox="0 0 200 10"
                fill="none"
                aria-hidden="true">
                
                <path
                  d="M2 8C50 3 150 3 198 8"
                  stroke="#f97316"
                  strokeWidth="3"
                  strokeLinecap="round" />
                
              </svg>
            </span>
          </h1>

          <p className="mt-6 max-w-md text-lg leading-relaxed text-slate-600">
            Olafem Concept turns your ideas into beautifully printed products —
            from banners and business cards to mugs, gift items and branded
            merch. One team for all your design and printing needs.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-colors hover:bg-brand-700">
              
              <PhoneIcon className="h-4 w-4" />
              Chat on WhatsApp
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 transition-colors hover:border-brand-300 hover:text-brand-700">
              
              View services
              <ArrowRightIcon className="h-4 w-4" />
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
            {HIGHLIGHTS.map((h) =>
            <li
              key={h}
              className="flex items-center gap-2 text-sm font-medium text-slate-600">
              
                <CheckCircleIcon className="h-4 w-4 text-accent-500" />
                {h}
              </li>
            )}
          </ul>
        </motion.div>

        <motion.div
          className="relative"
          initial={{
            opacity: 0,
            scale: 0.96
          }}
          animate={{
            opacity: 1,
            scale: 1
          }}
          transition={{
            duration: 0.7,
            ease: 'easeOut',
            delay: 0.15
          }}>
          
          <div className="overflow-hidden rounded-3xl border-8 border-white shadow-2xl shadow-brand-900/10">
            <img
              src={IMAGES.hero}
              alt="Assortment of branded print products including business cards, a mug, tote bag and banner"
              className="h-full w-full object-cover" />
            
          </div>
          <div className="absolute -bottom-5 -left-5 rounded-2xl bg-white px-5 py-4 shadow-xl">
            <p className="font-display text-2xl font-extrabold text-brand-700">
              500+
            </p>
            <p className="text-xs font-medium text-slate-500">
              Happy customers
            </p>
          </div>
        </motion.div>
      </div>
    </section>);

}