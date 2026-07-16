/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import * as Lucide from 'lucide-react';
import { VILLA_STATS, VILLA_CURRENCY, VILLA_PRICE_NIGHT, VILLA_LOCATION } from '../data';

// Helper to resolve icon by name
const getIcon = (name: string) => {
  const IconComponent = (Lucide as any)[name];
  if (IconComponent) {
    return <IconComponent className="w-6 h-6 text-gold-400" />;
  }
  return <Lucide.Sparkles className="w-6 h-6 text-gold-400" />;
};

export default function Overview() {
  const features = [
    "Private ocean-facing heated infinity pool",
    "Double-height master lounge with marble fittings",
    "Personal award-winning chef preparing 5-star cuisines",
    "Private acoustic home cinema with Dolby Atmos surround",
    "Professional steam sauna & wellness treatment room",
    "Dedicated 24/7 butler, housekeeping, and concierge team",
  ];

  return (
    <section id="overview" className="py-24 bg-white text-luxury-blue-950 relative overflow-hidden">
      {/* Absolute design accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-luxury-blue-50/50 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold-50/50 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Descriptive text and features list */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-display tracking-[0.3em] font-semibold text-gold-600 uppercase block">
                Exclusive Sanctuary
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl tracking-wide text-luxury-blue-900 leading-tight">
                Designed for Absolute Privacy & Unrivaled Comfort
              </h2>
            </div>

            <p className="text-md sm:text-lg text-luxury-blue-700/80 font-light leading-relaxed font-sans">
              Villa Aura Celeste sits gracefully atop the dramatic sea cliffs of Uluwatu. A architectural masterpiece that seamlessly merges contemporary luxury with Balinese peace. Our 5 grand bedroom suites have been meticulously aligned to capture cool ocean breezes and panoramic sunsets, offering an unparalleled luxury residential experience.
            </p>

            {/* List of details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {features.map((feat, idx) => (
                <div key={idx} className="flex items-start space-x-3">
                  <div className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-gold-100 flex items-center justify-center">
                    <Lucide.Check className="w-3.5 h-3.5 text-gold-600 stroke-[3]" />
                  </div>
                  <span className="text-sm font-sans font-medium text-luxury-blue-800">
                    {feat}
                  </span>
                </div>
              ))}
            </div>

            {/* Stats grid */}
            <div className="border-t border-luxury-blue-100 pt-8 mt-4">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 sm:gap-8">
                {VILLA_STATS.map((stat, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="flex items-center space-x-2 text-luxury-blue-400">
                      {getIcon(stat.icon)}
                      <span className="text-[10px] tracking-widest font-display uppercase font-semibold text-luxury-blue-500">
                        {stat.label}
                      </span>
                    </div>
                    <p className="font-serif text-md sm:text-lg text-luxury-blue-900 font-semibold leading-tight">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Premium overlapping image composition */}
          <div className="lg:col-span-5 relative mt-8 lg:mt-0">
            <div className="relative z-10 w-full rounded-2xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/5] max-w-md mx-auto">
              <img
                src="https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1200&q=80"
                alt="Infinity Pool"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              {/* Glass Info Pill */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl glass-panel-light border-white/60 shadow-lg text-luxury-blue-950 flex justify-between items-center">
                <div>
                  <span className="block text-[9px] tracking-widest font-display font-bold uppercase text-gold-700">Location</span>
                  <span className="font-serif font-semibold text-sm">{VILLA_LOCATION}</span>
                </div>
                <div className="text-right">
                  <span className="block text-[9px] tracking-widest font-display font-bold uppercase text-gold-700">Pricing</span>
                  <span className="font-serif font-bold text-sm text-gold-700">
                    {VILLA_CURRENCY}{VILLA_PRICE_NIGHT}<span className="text-xs font-sans font-normal text-luxury-blue-800">/nt</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Background gold decorative box */}
            <div className="absolute -bottom-6 -right-6 w-4/5 h-4/5 border border-gold-400/40 rounded-2xl -z-10 translate-x-4 translate-y-4 hidden sm:block" />
          </div>

        </div>
      </div>
    </section>
  );
}
