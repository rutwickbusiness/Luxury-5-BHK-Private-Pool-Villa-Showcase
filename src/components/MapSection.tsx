/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MapPin, Compass, Shield, Car } from 'lucide-react';
import { VILLA_LOCATION } from '../data';

export default function MapSection() {
  const directions = [
    { label: "Ngurah Rai Airport (DPS)", detail: "18.2 km • ~35 mins VIP shuttle transfer" },
    { label: "Nusa Dua Heliport", detail: "15.0 km • ~12 mins chopper shuttle" },
    { label: "Bingin Surf Beach", detail: "1.5 km • ~4 mins private buggy escort" },
    { label: "Savaya Dayclub Bali", detail: "5.1 km • ~12 mins drive" },
  ];

  return (
    <section className="py-24 bg-luxury-blue-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(204,160,37,0.03),transparent)]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Panel: Location context and address specs */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-display tracking-[0.3em] font-semibold text-gold-400 uppercase block">
                The Location
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl tracking-wide leading-tight">
                Perfect Serenity Atop the Uluwatu Cliffs
              </h2>
              <div className="w-16 h-[1px] bg-gold-400 mt-4" />
              <p className="text-sm text-luxury-blue-200/80 font-light font-sans leading-relaxed">
                Villa Aura Celeste sits gracefully in Bali's highly secure and prestigious cliff corridor, surrounded by luxury five-star resorts and pristine nature, offering panoramic views of the Indian Ocean.
              </p>
            </div>

            {/* Address and details box */}
            <div className="p-6 rounded-2xl bg-luxury-blue-950/80 border border-white/5 space-y-4 shadow-xl">
              <div className="flex items-start space-x-3.5">
                <MapPin className="w-5 h-5 text-gold-400 mt-1 flex-shrink-0" />
                <div>
                  <span className="block text-[9px] tracking-widest font-display text-white/40 uppercase font-bold">Property Address</span>
                  <span className="text-sm font-semibold font-serif text-white">{VILLA_LOCATION}</span>
                  <span className="block text-xs text-luxury-blue-200/60 font-sans mt-1">
                    Kuta Selatan, Badung Regency, Bali 80361, Indonesia
                  </span>
                </div>
              </div>

              <div className="h-[1px] bg-white/5" />

              <div className="flex items-center space-x-3 text-xs text-luxury-blue-200/80 font-sans">
                <Shield className="w-4 h-4 text-gold-500" />
                <span>Gated private entry road with 24/7 security watch</span>
              </div>
            </div>

            {/* Distances and travel specs list */}
            <div className="space-y-4">
              <span className="block text-[9px] tracking-widest font-display text-gold-400 uppercase font-bold">VIP Transit Metrics</span>
              <div className="space-y-3">
                {directions.map((dir, idx) => (
                  <div key={idx} className="flex items-center space-x-3 text-sm">
                    <div className="w-7 h-7 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center flex-shrink-0">
                      <Car className="w-4 h-4 text-gold-400" />
                    </div>
                    <div className="font-sans">
                      <span className="block font-medium text-white text-xs sm:text-sm">{dir.label}</span>
                      <span className="text-[10px] text-luxury-blue-200/60">{dir.detail}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Panel: Embedded Map Iframe */}
          <div className="lg:col-span-8 bg-luxury-blue-950/40 rounded-3xl overflow-hidden border border-white/5 p-4 relative min-h-[400px] shadow-2xl">
            {/* Grid pattern accents overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:30px_30px] opacity-20 pointer-events-none" />

            <iframe
              title="Villa Aura Celeste Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15770.835467362031!2d115.08381524317625!3d-8.83522201380962!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd25e11df3324d9%3A0xe67ca6709848520!2sUluwatu%20Temple!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid"
              className="w-full h-full min-h-[350px] rounded-2xl border border-white/10 relative z-10"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
