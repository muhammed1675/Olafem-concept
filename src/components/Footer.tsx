import React from 'react';
import { PhoneIcon, MessageCircleIcon, MapPinIcon } from 'lucide-react';
import { Logo } from './Logo';
import { PHONE_DISPLAY, WHATSAPP_URL, TEL_URL } from '../lib/site';
const NAV_LINKS = [
{
  label: 'Services',
  href: '#services'
},
{
  label: 'Work',
  href: '#work'
},
{
  label: 'Why Us',
  href: '#why'
},
{
  label: 'Contact',
  href: '#contact'
}];

export function Footer() {
  return (
    <footer className="bg-slate-900 py-14 text-slate-300">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <Logo variant="light" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              Your one-stop partner for graphic design, printing, gift items and
              branding. Let's talk business.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-white">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) =>
              <li key={link.href}>
                  <a
                  href={link.href}
                  className="text-sm text-slate-400 transition-colors hover:text-white">
                  
                    {link.label}
                  </a>
                </li>
              )}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-white">
              Get in touch
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={TEL_URL}
                  className="flex items-center gap-3 text-sm text-slate-400 transition-colors hover:text-white">
                  
                  <PhoneIcon className="h-4 w-4 text-accent-400" />
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-slate-400 transition-colors hover:text-white">
                  
                  <MessageCircleIcon className="h-4 w-4 text-accent-400" />
                  Chat on WhatsApp
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-400">
                <MapPinIcon className="h-4 w-4 text-accent-400" />
                Nigeria
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-800 pt-6 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} Olafem Concept. All rights reserved.
        </div>
      </div>
    </footer>);

}