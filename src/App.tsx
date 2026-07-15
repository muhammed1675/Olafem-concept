import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Work } from './components/Work';
import { WhyUs } from './components/WhyUs';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { WhatsAppFab } from './components/WhatsAppFab';
export function App() {
  return (
    <div className="min-h-full w-full bg-white font-sans text-slate-900">
      <Header />
      <main>
        <Hero />
        <Services />
        <Work />
        <WhyUs />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
    </div>);

}