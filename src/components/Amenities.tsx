/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Droplet, Cpu, Heart, Sparkles, Flame, Tv, Activity, Wifi } from 'lucide-react';
import { AMENITIES } from '../data';

export default function Amenities() {
  
  // Resolve icon component dynamically from name mapping
  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'Droplet':
        return <Droplet className="w-8 h-8 text-gold-400 stroke-[1.5]" />;
      case 'Cpu':
        return <Cpu className="w-8 h-8 text-gold-400 stroke-[1.5]" />;
      case 'Heart':
        return <Heart className="w-8 h-8 text-gold-400 stroke-[1.5]" />;
      case 'Sparkles':
        return <Sparkles className="w-8 h-8 text-gold-400 stroke-[1.5]" />;
      case 'Flame':
        return <Flame className="w-8 h-8 text-gold-400 stroke-[1.5]" />;
      case 'Tv':
        return <Tv className="w-8 h-8 text-gold-400 stroke-[1.5]" />;
      case 'Activity':
        return <Activity className="w-8 h-8 text-gold-400 stroke-[1.5]" />;
      case 'Wifi':
        return <Wifi className="w-8 h-8 text-gold-400 stroke-[1.5]" />;
      default:
        return <Sparkles className="w-8 h-8 text-gold-400 stroke-[1.5]" />;
    }
  };

  return (
    <section id="amenities" className="py-24 bg-white text-luxury-blue-950 relative overflow-hidden">
      {/* Decorative side accent lines */}
      <div className="absolute top-1/4 left-0 w-24 h-[1px] bg-gold-300/30 hidden lg:block" />
      <div className="absolute top-1/4 right-0 w-24 h-[1px] bg-gold-300/30 hidden lg:block" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="text-xs font-display tracking-[0.3em] font-semibold text-gold-600 uppercase block">
            The Gold Standard
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl tracking-wide text-luxury-blue-900 leading-tight">
            Curated Amenities & Unrivaled Comfort
          </h2>
          <div className="w-16 h-[1px] bg-gold-400 mx-auto mt-4" />
          <p className="text-sm sm:text-base text-luxury-blue-700/80 font-light font-sans">
            Every feature has been selected to deliver absolute tranquility, digital convenience, and culinary indulgence across your stay.
          </p>
        </div>

        {/* Amenities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {AMENITIES.map((amenity) => (
            <div
              key={amenity.id}
              className="p-8 rounded-2xl bg-luxury-blue-50/50 hover:bg-white border border-luxury-blue-100 hover:border-gold-300/50 hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center group cursor-default"
            >
              {/* Icon Capsule */}
              <div className="w-16 h-16 rounded-2xl bg-luxury-blue-100/40 group-hover:bg-gold-50 flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-105">
                {renderIcon(amenity.iconName)}
              </div>

              {/* Title */}
              <h3 className="font-serif text-lg text-luxury-blue-900 font-semibold mb-3 tracking-wide">
                {amenity.name}
              </h3>

              {/* Description */}
              <p className="text-xs sm:text-sm text-luxury-blue-700/80 font-light leading-relaxed font-sans">
                {amenity.description}
              </p>
            </div>
          ))}
        </div>

        {/* Highlight Banner */}
        <div className="mt-20 p-8 sm:p-12 rounded-3xl bg-luxury-blue-950 text-white relative overflow-hidden shadow-2xl border border-white/5">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(204,160,37,0.1),transparent)]" />
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-4 text-center lg:text-left max-w-2xl">
              <span className="text-[10px] tracking-widest font-display text-gold-400 font-bold uppercase block">
                Bespeak Experience
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold leading-tight">
                Have A Special Request For Your Stay?
              </h3>
              <p className="text-xs sm:text-sm text-luxury-blue-200/80 font-light font-sans leading-relaxed">
                Whether you need luxury yacht charters, private diving instructors, bespoke dietary planning, or private airfield pickups, our dedicated 24/7 concierge office can orchestrate it seamlessly.
              </p>
            </div>
            <div className="flex-shrink-0 flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
              <a
                href="https://wa.me/628123456789?text=Hi,%20I'm%20planning%20a%20stay%20and%20have%20some%20special%20requests."
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3.5 rounded-full text-center font-display text-xs font-semibold tracking-widest text-luxury-blue-950 bg-gradient-to-r from-gold-300 to-gold-500 hover:from-gold-200 hover:to-gold-400 uppercase transition-all shadow-lg shadow-gold-950/20"
              >
                Chat with Concierge
              </a>
              <a
                href="#book"
                className="px-8 py-3.5 rounded-full text-center font-display text-xs font-semibold tracking-widest text-white border border-white/20 hover:border-gold-400 hover:bg-white/5 uppercase transition-all"
              >
                Inquire Stay
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
