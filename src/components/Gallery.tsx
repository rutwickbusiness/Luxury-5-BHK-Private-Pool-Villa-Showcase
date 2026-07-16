/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { GALLERY_ITEMS } from '../data';
import { GalleryItem } from '../types';

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = [
    { id: 'all', label: 'All Spaces' },
    { id: 'exterior', label: 'Exterior' },
    { id: 'pool', label: 'Infinity Pool' },
    { id: 'living', label: 'Social Lounges' },
    { id: 'bedroom', label: 'Bedroom Suites' },
    { id: 'wellness', label: 'Wellness & Cuisine' },
  ];

  const filteredItems = activeCategory === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === activeCategory);

  const openLightbox = (id: string) => {
    const index = GALLERY_ITEMS.findIndex(item => item.id === id);
    if (index !== -1) {
      setLightboxIndex(index);
    }
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % GALLERY_ITEMS.length);
    }
  };

  return (
    <section id="gallery" className="py-24 bg-luxury-blue-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-display tracking-[0.3em] font-semibold text-gold-400 uppercase block">
            Visual Tour
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl tracking-wide">
            A Glimpse Into Celestial Luxury
          </h2>
          <div className="w-16 h-[1px] bg-gold-400 mx-auto mt-4" />
          <p className="text-sm sm:text-base text-luxury-blue-200/70 font-light font-sans max-w-2xl mx-auto">
            Explore the sophisticated craftsmanship and tropical harmony across the estate. Every space is meticulously framed for relaxation.
          </p>
        </div>

        {/* Categories Tab Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12 border-b border-white/5 pb-6">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full font-display text-xs font-medium tracking-widest uppercase transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-gold-300 to-gold-500 text-luxury-blue-950 shadow-md font-semibold'
                  : 'text-white/70 hover:text-white bg-white/5 hover:bg-white/10 border border-white/5'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Images Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                className="group relative cursor-pointer overflow-hidden rounded-2xl aspect-[4/3] bg-luxury-blue-900 border border-white/5"
                onClick={() => openLightbox(item.id)}
              >
                {/* Image */}
                <img
                  src={item.url}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />

                {/* Glassmorphic Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-blue-950 via-luxury-blue-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 space-y-2">
                    <span className="inline-block px-2.5 py-1 rounded-full text-[9px] tracking-widest uppercase font-display bg-gold-400 text-luxury-blue-950 font-bold">
                      {item.category}
                    </span>
                    <h3 className="font-serif text-lg text-white font-semibold flex items-center justify-between">
                      <span>{item.title}</span>
                      <Maximize2 className="w-4 h-4 text-gold-400 stroke-[2.5]" />
                    </h3>
                    <p className="text-xs text-luxury-blue-200/80 font-light font-sans line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Quick Aspect Card Frame */}
                <div className="absolute inset-0 border border-white/0 group-hover:border-white/10 rounded-2xl pointer-events-none transition-colors duration-500" />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-lg flex flex-col justify-between p-4 md:p-8"
            onClick={closeLightbox}
          >
            {/* Top Toolbar */}
            <div className="flex justify-between items-center w-full max-w-7xl mx-auto py-2">
              <div>
                <span className="text-xs tracking-widest text-gold-400 font-display font-semibold uppercase">
                  Image {lightboxIndex + 1} of {GALLERY_ITEMS.length}
                </span>
                <h3 className="font-serif text-white text-md sm:text-xl font-semibold">
                  {GALLERY_ITEMS[lightboxIndex].title}
                </h3>
              </div>
              <button
                onClick={closeLightbox}
                className="p-3 bg-white/5 hover:bg-white/10 rounded-full border border-white/10 text-white hover:text-gold-400 transition-all cursor-pointer"
                aria-label="Close Lightbox"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Middle Media Area */}
            <div className="relative flex-1 flex items-center justify-center w-full max-w-7xl mx-auto py-4">
              {/* Left Arrow */}
              <button
                onClick={handlePrev}
                className="absolute left-2 md:left-4 z-10 p-3 bg-black/40 hover:bg-white/10 text-white hover:text-gold-400 rounded-full border border-white/5 transition-all cursor-pointer"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Main Image */}
              <div 
                className="relative max-h-[70vh] md:max-h-[75vh] w-full flex items-center justify-center"
                onClick={(e) => e.stopPropagation()} // Prevent closing when clicking on image
              >
                <motion.img
                  key={lightboxIndex}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  src={GALLERY_ITEMS[lightboxIndex].url}
                  alt={GALLERY_ITEMS[lightboxIndex].title}
                  className="max-h-[70vh] md:max-h-[75vh] max-w-full object-contain rounded-xl shadow-2xl border border-white/5"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Right Arrow */}
              <button
                onClick={handleNext}
                className="absolute right-2 md:right-4 z-10 p-3 bg-black/40 hover:bg-white/10 text-white hover:text-gold-400 rounded-full border border-white/5 transition-all cursor-pointer"
                aria-label="Next image"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Bottom Details Footer */}
            <div className="w-full max-w-4xl mx-auto text-center py-4 bg-white/5 px-6 rounded-2xl glass-panel border-white/5 mb-2">
              <p className="text-sm text-luxury-blue-100/90 font-light leading-relaxed max-w-3xl mx-auto font-sans">
                {GALLERY_ITEMS[lightboxIndex].description}
              </p>
              <div className="flex items-center justify-center space-x-2 mt-3">
                <span className="inline-block px-3 py-1 rounded-full text-[10px] tracking-widest uppercase font-display bg-gold-500/20 text-gold-300 font-semibold border border-gold-400/20">
                  {GALLERY_ITEMS[lightboxIndex].category.toUpperCase()} SPACE
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
