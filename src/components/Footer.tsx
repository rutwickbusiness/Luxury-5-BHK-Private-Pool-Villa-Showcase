/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Instagram, Facebook, Youtube, CheckCircle, Send } from 'lucide-react';
import { VILLA_NAME, VILLA_LOCATION } from '../data';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSubscribed(true);
    setTimeout(() => {
      setEmail('');
      setIsSubscribed(false);
    }, 3000);
  };

  const quickLinks = [
    { name: "Overview", href: "#overview" },
    { name: "Gallery", href: "#gallery" },
    { name: "Amenities", href: "#amenities" },
    { name: "Floor Plan", href: "#floorplan" },
    { name: "Attractions", href: "#attractions" },
    { name: "Reviews", href: "#reviews" },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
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
    <footer className="bg-luxury-blue-950 text-white pt-20 pb-12 border-t border-white/5 relative overflow-hidden">
      {/* Decorative linear lines to frame layout */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          
          {/* Column 1: Brand details (lg:col-span-4) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex flex-col">
              <span className="font-serif text-2xl tracking-widest text-gold-300 font-semibold">
                AURA CELESTE
              </span>
              <span className="text-[10px] tracking-[0.3em] font-display text-gold-400 font-medium -mt-1 uppercase">
                Uluwatu Private Villa
              </span>
            </div>

            <p className="text-xs sm:text-sm text-luxury-blue-200/60 font-light font-sans leading-relaxed">
              A private cliffside sanctuary engineered for the elite. Bringing contemporary Mediterranean lines together with sacred Balinese harmony. Owned and managed by Aura Private Estates.
            </p>

            {/* Social media icons */}
            <div className="flex space-x-4">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-gold-400 hover:text-gold-300 border border-white/5 hover:border-gold-500/20 transition-all shadow-md" aria-label="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-gold-400 hover:text-gold-300 border border-white/5 hover:border-gold-500/20 transition-all shadow-md" aria-label="Facebook">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-gold-400 hover:text-gold-300 border border-white/5 hover:border-gold-500/20 transition-all shadow-md" aria-label="Youtube">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation (lg:col-span-2) */}
          <div className="lg:col-span-2 space-y-6">
            <h4 className="text-xs font-display tracking-[0.2em] text-gold-400 font-bold uppercase border-b border-white/5 pb-2">
              The Estate
            </h4>
            <ul className="space-y-3 text-sm font-sans text-luxury-blue-200/80">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="hover:text-gold-300 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact details (lg:col-span-3) */}
          <div className="lg:col-span-3 space-y-6">
            <h4 className="text-xs font-display tracking-[0.2em] text-gold-400 font-bold uppercase border-b border-white/5 pb-2">
              Concierge Desk
            </h4>
            <ul className="space-y-4 text-xs sm:text-sm font-sans text-luxury-blue-200/80">
              <li className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-gold-400 mt-1 flex-shrink-0" />
                <span className="text-xs leading-relaxed">{VILLA_LOCATION}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <span className="text-xs">+62 812 3456 789</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <span className="text-xs">concierge@auraceleste.com</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter Box (lg:col-span-3) */}
          <div className="lg:col-span-3 space-y-6">
            <h4 className="text-xs font-display tracking-[0.2em] text-gold-400 font-bold uppercase border-b border-white/5 pb-2">
              Private Newsletter
            </h4>
            <p className="text-xs text-luxury-blue-200/60 font-sans leading-relaxed">
              Subscribe to unlock seasonal cliff retreats, chef degustation notifications, and exclusive priority stay listings.
            </p>

            {isSubscribed ? (
              <div className="p-4 rounded-xl bg-gold-400/10 border border-gold-400/20 text-gold-300 flex items-center space-x-2 text-xs">
                <CheckCircle className="w-4 h-4 stroke-[2.5] flex-shrink-0" />
                <span>Joined private registry!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-3 font-sans">
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 text-xs focus:outline-none focus:border-gold-400 focus:bg-white/10 transition-all font-medium pr-10"
                  />
                  <button
                    type="submit"
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-gold-400 hover:text-gold-300 transition-colors cursor-pointer"
                    aria-label="Subscribe"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>

        </div>

        {/* Bottom copyright statement */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-white/40 font-sans">
          <p>© 2026 Aura Celeste Private Villa. All Rights Reserved. Owned and Operated by Aura Group Indonesia.</p>
          <div className="flex space-x-4 mt-4 sm:mt-0">
            <a href="#" className="hover:text-gold-300 transition-colors">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-gold-300 transition-colors">Rental Agreements</a>
            <span>•</span>
            <a href="#" className="hover:text-gold-300 transition-colors">FAQ Desk</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
