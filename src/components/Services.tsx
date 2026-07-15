import React from 'react';
import { motion } from 'framer-motion';
import {
  PaletteIcon,
  PrinterIcon,
  CreditCardIcon,
  GiftIcon,
  AwardIcon,
  ShirtIcon,
  BoxIcon } from
'lucide-react';
import { SERVICES, SERVICE_CATALOGUE } from '../lib/site';
const ICON_MAP: Record<string, BoxIcon> = {
  palette: PaletteIcon,
  printer: PrinterIcon,
  creditcard: CreditCardIcon,
  gift: GiftIcon,
  award: AwardIcon,
  shirt: ShirtIcon
};
export function Services() {
  return (
    <section id="services" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wide text-accent-500">
            Our Services
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Everything you need, printed to perfection
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            From a single business card to a full brand rollout — we handle it
            end to end.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => {
            const Icon = ICON_MAP[service.icon] ?? PaletteIcon;
            return (
              <motion.article
                key={service.title}
                initial={{
                  opacity: 0,
                  y: 20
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
                  duration: 0.45,
                  delay: i % 3 * 0.08
                }}
                className="group rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-brand-200 hover:shadow-lg hover:shadow-brand-900/5">
                
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-slate-900">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {service.description}
                </p>
              </motion.article>);

          })}
        </div>

        {/* Full catalogue */}
        <div className="mt-14 rounded-3xl bg-brand-600 p-8 md:p-12">
          <h3 className="font-display text-xl font-bold text-white">
            The full list of what we print & make
          </h3>
          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICE_CATALOGUE.map((group) =>
            <div key={group.group}>
                <p className="text-sm font-semibold uppercase tracking-wide text-accent-400">
                  {group.group}
                </p>
                <ul className="mt-3 space-y-2">
                  {group.items.map((item) =>
                <li key={item} className="text-sm text-brand-100">
                      {item}
                    </li>
                )}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>);

}