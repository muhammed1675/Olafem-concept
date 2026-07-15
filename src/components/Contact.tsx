import React from 'react';
import { motion } from 'framer-motion';
import { PhoneIcon, MessageCircleIcon } from 'lucide-react';
import { IMAGES, PHONE_DISPLAY, WHATSAPP_URL, TEL_URL } from '../lib/site';
export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-20 md:py-28">
      <img
        src={IMAGES.cta}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover" />
      
      <div className="absolute inset-0 bg-brand-800/90" aria-hidden="true" />

      <motion.div
        className="relative mx-auto max-w-3xl px-5 text-center"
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
          margin: '-80px'
        }}
        transition={{
          duration: 0.6
        }}>
        
        <span className="text-sm font-semibold uppercase tracking-wide text-accent-400">
          Get started
        </span>
        <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
          Ready to bring your idea to life?
        </h2>
        <p className="mt-5 text-lg text-brand-100">
          Call or send us a message on WhatsApp. Tell us what you need and we'll
          handle the rest.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent-500 px-7 py-4 text-base font-semibold text-white shadow-lg transition-colors hover:bg-accent-600 sm:w-auto">
            
            <MessageCircleIcon className="h-5 w-5" />
            WhatsApp us now
          </a>
          <a
            href={TEL_URL}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-base font-semibold text-brand-800 transition-colors hover:bg-brand-50 sm:w-auto">
            
            <PhoneIcon className="h-5 w-5" />
            {PHONE_DISPLAY}
          </a>
        </div>
      </motion.div>
    </section>);

}