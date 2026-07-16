/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';
import { VILLA_NAME } from '../data';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: "Overview", href: "#overview" },
    { name: "Gallery", href: "#gallery" },
    { name: "Amenities", href: "#amenities" },
    { name: "Floor Plan", href: "#floorplan" },
    { name: "Attractions", href: "#attractions" },
    { name: "Reviews", href: "#reviews" },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const offset = 80; // height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? 'glass-panel-dark py-4 shadow-lg border-b border-white/5'
            : 'bg-gradient-to-b from-black/60 to-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#" className="flex flex-col group">
              <span className="font-serif text-lg sm:text-2xl tracking-widest text-white font-semibold transition-all group-hover:text-gold-300">
                AURA CELESTE
              </span>
              <span className="text-[9px] sm:text-[10px] tracking-[0.3em] font-display text-gold-400 font-medium -mt-1 uppercase">
                Uluwatu Private Villa
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="text-sm font-display font-medium tracking-wide text-white/90 hover:text-gold-300 transition-colors duration-300 relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-gold-400 after:transition-all after:duration-300 hover:after:w-full"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden md:flex items-center space-x-4">
              <a
                href="https://wa.me/628123456789?text=Hi,%20I'm%20interested%20in%20booking%20Villa%20Aura%20Celeste!"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-full transition-all hover:border-gold-400"
                title="WhatsApp Concierge"
              >
                <MessageCircle className="w-5 h-5 text-gold-300" />
              </a>
              <a
                href="tel:+628123456789"
                className="p-2 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-full transition-all hover:border-gold-400"
                title="Call Villa Manager"
              >
                <Phone className="w-5 h-5 text-gold-300" />
              </a>
              <a
                href="#book"
                onClick={(e) => handleLinkClick(e, "#book")}
                className="px-6 py-2.5 font-display text-xs font-semibold tracking-widest text-luxury-blue-950 uppercase bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 hover:from-gold-200 hover:to-gold-400 rounded-full transition-all duration-300 shadow-md shadow-gold-900/20 hover:scale-[1.03]"
              >
                Book Now
              </a>
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden flex items-center space-x-3">
              <a
                href="#book"
                onClick={(e) => handleLinkClick(e, "#book")}
                className="px-4 py-1.5 font-display text-[10px] font-semibold tracking-widest text-luxury-blue-950 uppercase bg-gradient-to-r from-gold-300 to-gold-500 rounded-full"
              >
                Book
              </a>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 text-white/90 hover:text-gold-300 focus:outline-none transition-colors"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-500 ${
          isMobileMenuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/80 backdrop-blur-md"
          onClick={() => setIsMobileMenuOpen(false)}
        />

        {/* Drawer Content */}
        <div
          className={`absolute top-0 right-0 w-4/5 max-w-sm h-full bg-luxury-blue-950/95 border-l border-white/10 p-8 pt-24 flex flex-col justify-between transition-transform duration-500 ${
            isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Nav links */}
          <div className="flex flex-col space-y-6">
            <div className="text-xs tracking-widest text-gold-400 font-display font-medium uppercase border-b border-white/10 pb-2 mb-2">
              Navigation
            </div>
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="text-lg font-serif tracking-wide text-white/90 hover:text-gold-300 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="space-y-4 border-t border-white/10 pt-6">
            <div className="text-xs tracking-widest text-gold-400 font-display font-medium uppercase pb-2">
              Concierge Desk
            </div>
            <div className="flex items-center space-x-4">
              <a
                href="https://wa.me/628123456789?text=Hi,%20I'm%20interested%20in%20booking%20Villa%20Aura%20Celeste!"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 border border-emerald-500/20 rounded-xl flex items-center justify-center space-x-2 transition-all font-display text-sm font-medium"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
              <a
                href="tel:+628123456789"
                className="flex-1 py-3 bg-gold-600/10 hover:bg-gold-600/20 text-gold-400 border border-gold-500/20 rounded-xl flex items-center justify-center space-x-2 transition-all font-display text-sm font-medium"
              >
                <Phone className="w-4 h-4" />
                <span>Call Now</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
