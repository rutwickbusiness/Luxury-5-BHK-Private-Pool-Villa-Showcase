/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MapPin, Clock, Compass } from 'lucide-react';
import { ATTRACTIONS } from '../data';

export default function Attractions() {
  return (
    <section id="attractions" className="py-24 bg-white text-luxury-blue-950 relative overflow-hidden">
      {/* Background soft styling gradient */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-luxury-blue-50/40 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-display tracking-[0.3em] font-semibold text-gold-600 uppercase block">
            Local Context
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl tracking-wide text-luxury-blue-900 leading-tight">
            The Magic of Uluwatu Cliffs
          </h2>
          <div className="w-16 h-[1px] bg-gold-400 mx-auto mt-4" />
          <p className="text-sm sm:text-base text-luxury-blue-700/80 font-light font-sans max-w-2xl mx-auto">
            While Villa Aura Celeste offers absolute enclosure, Bali's finest white beaches, historic temples, and award-winning dining lounges sit moments away.
          </p>
        </div>

        {/* Attractions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {ATTRACTIONS.map((attr) => (
            <div
              key={attr.id}
              className="bg-white rounded-3xl overflow-hidden border border-luxury-blue-100 hover:border-gold-300/40 hover:shadow-2xl transition-all duration-500 flex flex-col justify-between group"
            >
              {/* Image Container with Hover Scale */}
              <div className="relative aspect-[4/3] overflow-hidden bg-luxury-blue-100">
                <img
                  src={attr.imageUrl}
                  alt={attr.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                
                {/* Float Category Tag */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 text-[9px] tracking-widest font-display font-bold text-luxury-blue-950 bg-gradient-to-r from-gold-200 to-gold-400 uppercase rounded-md shadow-md">
                    {attr.category}
                  </span>
                </div>
              </div>

              {/* Content Panel */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  {/* Distance Indicators */}
                  <div className="flex items-center space-x-4 text-[11px] font-display font-semibold tracking-wider text-gold-600 uppercase">
                    <div className="flex items-center space-x-1">
                      <Compass className="w-3.5 h-3.5" />
                      <span>{attr.distance}</span>
                    </div>
                    <div className="flex items-center space-x-1 text-luxury-blue-500">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{attr.duration}</span>
                    </div>
                  </div>

                  <h3 className="font-serif text-lg text-luxury-blue-900 font-bold tracking-wide group-hover:text-gold-600 transition-colors">
                    {attr.name}
                  </h3>
                  
                  <p className="text-xs sm:text-sm text-luxury-blue-700/80 font-light leading-relaxed font-sans line-clamp-3">
                    {attr.description}
                  </p>
                </div>

                {/* Bottom Card Footer */}
                <div className="border-t border-luxury-blue-100 pt-4 mt-2 flex items-center justify-between">
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(attr.name + " " + attr.distance)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[10px] tracking-widest font-display font-bold text-luxury-blue-900 hover:text-gold-600 transition-colors uppercase flex items-center space-x-1"
                  >
                    <MapPin className="w-3.5 h-3.5 text-gold-500" />
                    <span>Get Directions</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Transportation Help Section */}
        <div className="mt-16 p-6 sm:p-8 rounded-2xl bg-luxury-blue-50 border border-luxury-blue-100/50 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-full bg-gold-100 flex items-center justify-center flex-shrink-0">
              <Clock className="w-6 h-6 text-gold-600" />
            </div>
            <div>
              <h4 className="font-serif text-md sm:text-lg text-luxury-blue-900 font-semibold">Complimentary Airport Transfers Included</h4>
              <p className="text-xs sm:text-sm text-luxury-blue-600 font-light font-sans">Every booking includes premium air-conditioned luxury SUV airport pickups and dropoffs.</p>
            </div>
          </div>
          <a
            href="#book"
            className="px-6 py-2.5 rounded-full text-center font-display text-xs font-semibold tracking-widest text-white bg-luxury-blue-950 hover:bg-luxury-blue-900 uppercase transition-all flex-shrink-0"
          >
            Inquire Pickup
          </a>
        </div>

      </div>
    </section>
  );
}
