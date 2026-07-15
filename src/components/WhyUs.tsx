import React from 'react';
import { motion } from 'framer-motion';
import { ZapIcon, SparklesIcon, TruckIcon, HeadphonesIcon } from 'lucide-react';
const REASONS = [
{
  icon: ZapIcon,
  title: 'Fast turnaround',
  text: 'We work to your deadline and deliver on time, every time.'
},
{
  icon: SparklesIcon,
  title: 'Premium finish',
  text: 'Quality materials and crisp printing that represent your brand well.'
},
{
  icon: TruckIcon,
  title: 'Nationwide delivery',
  text: 'Wherever you are, we get your order to your doorstep.'
},
{
  icon: HeadphonesIcon,
  title: 'Friendly support',
  text: 'Talk to a real person on call or WhatsApp from start to finish.'
}];

export function WhyUs() {
  return (
    <section id="why" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wide text-accent-500">
            Why Olafem
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            A partner you can count on
          </h2>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map((reason, i) =>
          <motion.div
            key={reason.title}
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
              delay: i * 0.08
            }}
            className="rounded-2xl border border-slate-100 p-7 text-center">
            
              <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-accent-500/10 text-accent-600">
                <reason.icon className="h-7 w-7" />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold text-slate-900">
                {reason.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {reason.text}
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}