/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { MapPin, ChevronDown, Calendar, Star } from 'lucide-react';
import { VILLA_NAME, VILLA_TAGLINE, VILLA_LOCATION, VILLA_PRICE_NIGHT, VILLA_CURRENCY } from '../data';

export default function Hero() {
  const handleScrollToBooking = () => {
    const bookingSection = document.querySelector('#book');
    if (bookingSection) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = bookingSection.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleScrollToOverview = () => {
    const overviewSection = document.querySelector('#overview');
    if (overviewSection) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = overviewSection.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-luxury-blue-950">
      {/* Background Image with Zoom Effect */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-all duration-1000 scale-105"
          style={{ 
            backgroundImage: "url('https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1920&q=85')" 
          }}
        />
        {/* Gradients overlay to blend with typography */}
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-blue-950 via-luxury-blue-950/40 to-black/60" />
        <div className="absolute inset-0 bg-black/10" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20 flex flex-col items-center">
        {/* Luxury Gold Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full glass-panel border-gold-500/20 mb-6 sm:mb-8"
        >
          <Star className="w-4 h-4 text-gold-400 fill-gold-400" />
          <span className="text-[10px] sm:text-xs font-display tracking-[0.25em] font-semibold text-gold-200 uppercase">
            Winner of Bali Luxury Villa Awards 2026
          </span>
        </motion.div>

        {/* Villa Name */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
          className="font-serif text-4xl sm:text-6xl md:text-8xl text-white tracking-wide leading-tight mb-4"
        >
          {VILLA_NAME}
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease: "easeOut" }}
          className="text-md sm:text-xl md:text-2xl text-luxury-blue-100 font-light tracking-wide max-w-3xl mb-8 font-sans"
        >
          {VILLA_TAGLINE}
        </motion.p>

        {/* Location & Key Stats */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 text-white/90 mb-10 font-display text-xs sm:text-sm tracking-widest uppercase font-medium"
        >
          <div className="flex items-center space-x-2 text-gold-300">
            <MapPin className="w-4 h-4" />
            <span className="text-white">{VILLA_LOCATION}</span>
          </div>
          <span className="hidden sm:inline text-gold-500/50">|</span>
          <div className="flex items-center space-x-2">
            <span>5 BHK Suite</span>
          </div>
          <span className="hidden sm:inline text-gold-500/50">|</span>
          <div className="flex items-center space-x-2">
            <span>Private Infinity Pool</span>
          </div>
        </motion.div>

        {/* Action Button and Pricing Capsule */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
        >
          <button
            onClick={handleScrollToBooking}
            className="w-full sm:w-auto px-10 py-4 font-display text-sm font-semibold tracking-widest text-luxury-blue-950 uppercase bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 hover:from-gold-200 hover:to-gold-400 rounded-full transition-all duration-300 shadow-xl shadow-gold-950/40 hover:scale-105 active:scale-95 flex items-center justify-center space-x-2"
          >
            <Calendar className="w-4 h-4 mr-1" />
            <span>Reserve Villa</span>
          </button>

          <div className="px-6 py-4 rounded-full glass-panel border-white/10 flex items-center space-x-4">
            <div className="text-left">
              <span className="block text-[10px] tracking-widest text-white/50 uppercase font-display font-medium">Exclusive Rates</span>
              <span className="font-serif text-xl sm:text-2xl text-gold-300 font-semibold">
                {VILLA_CURRENCY}{VILLA_PRICE_NIGHT}
                <span className="text-xs font-sans font-light text-white/70 tracking-normal ml-1">/ night</span>
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Floating Indicators */}
      <div className="absolute bottom-10 left-0 w-full z-10 flex flex-col items-center">
        <button
          onClick={handleScrollToOverview}
          className="text-white/50 hover:text-gold-400 transition-colors duration-300 flex flex-col items-center cursor-pointer group"
        >
          <span className="text-[10px] tracking-[0.3em] font-display uppercase mb-2 font-semibold">Explore Estate</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          >
            <ChevronDown className="w-5 h-5 text-gold-400 group-hover:text-gold-300 transition-colors" />
          </motion.div>
        </button>
      </div>
    </section>
  );
}
