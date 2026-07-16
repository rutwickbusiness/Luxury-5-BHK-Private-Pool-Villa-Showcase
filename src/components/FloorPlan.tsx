/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Maximize, HelpCircle, ArrowRight, Compass } from 'lucide-react';
import { FLOOR_PLANS } from '../data';
import { FloorPlan as FloorPlanType, FloorHotspot } from '../types';

export default function FloorPlan() {
  const [selectedFloorIdx, setSelectedFloorIdx] = useState<number>(0);
  const [selectedHotspot, setSelectedHotspot] = useState<FloorHotspot>(
    FLOOR_PLANS[0].hotspots[0]
  );

  const activeFloorPlan = FLOOR_PLANS[selectedFloorIdx];

  // Auto-select first hotspot when floor changes
  useEffect(() => {
    setSelectedHotspot(FLOOR_PLANS[selectedFloorIdx].hotspots[0]);
  }, [selectedFloorIdx]);

  return (
    <section id="floorplan" className="py-24 bg-luxury-blue-900 text-white relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(204,160,37,0.03),transparent)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-display tracking-[0.3em] font-semibold text-gold-400 uppercase block">
            Spatial Design
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl tracking-wide">
            Interactive Property Layout
          </h2>
          <div className="w-16 h-[1px] bg-gold-400 mx-auto mt-4" />
          <p className="text-sm sm:text-base text-luxury-blue-200/70 font-light font-sans max-w-2xl mx-auto">
            Experience the harmonious architecture and spatial relationships across our 5 BHK private estate. Select a floor and click the glowing hotspots to explore rooms.
          </p>
        </div>

        {/* Floor Switcher Tabs */}
        <div className="flex items-center justify-center gap-4 mb-12">
          {FLOOR_PLANS.map((floor, idx) => (
            <button
              key={floor.id}
              onClick={() => setSelectedFloorIdx(idx)}
              className={`px-8 py-3 rounded-full font-display text-xs font-semibold tracking-widest uppercase transition-all duration-300 border ${
                selectedFloorIdx === idx
                  ? 'bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 text-luxury-blue-950 border-gold-400 shadow-lg shadow-gold-900/15'
                  : 'text-white/85 bg-white/5 hover:bg-white/10 border-white/10'
              }`}
            >
              {floor.name}
            </button>
          ))}
        </div>

        {/* Main Floor Plan Dashboard */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left / Center Panel: Architectural Blueprint Layout Canvas */}
          <div className="lg:col-span-7 bg-luxury-blue-950/80 border border-white/5 rounded-3xl p-6 sm:p-10 flex flex-col justify-between relative overflow-hidden min-h-[450px] lg:min-h-[550px] shadow-2xl">
            {/* Compass and grid overlays */}
            <div className="absolute top-6 right-6 opacity-30 flex flex-col items-center">
              <Compass className="w-8 h-8 text-gold-300 animate-spin-slow" />
              <span className="text-[8px] font-display tracking-[0.2em] font-semibold text-gold-400 mt-1 uppercase">North</span>
            </div>
            
            {/* Grid background lines */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:40px_40px] opacity-70 pointer-events-none" />

            <div>
              <span className="text-[10px] tracking-widest font-display font-semibold text-gold-400 uppercase">
                Interactive Blueprints
              </span>
              <h3 className="font-serif text-xl sm:text-2xl mt-1 text-white">
                {activeFloorPlan.name} Layout
              </h3>
              <p className="text-xs sm:text-sm text-luxury-blue-200/60 font-light font-sans max-w-xl mt-2 leading-relaxed">
                {activeFloorPlan.description}
              </p>
            </div>

            {/* Simulated Architectural Floor Map with Hotspots */}
            <div className="relative flex-1 w-full my-8 flex items-center justify-center bg-luxury-blue-950/60 rounded-2xl border border-white/5 p-4 min-h-[250px] sm:min-h-[350px]">
              {/* Outer Villa Blueprint Contour Box (CSS layout simulating real architectural blueprint lines) */}
              <div className="w-full max-w-[500px] aspect-[5/3] border-2 border-dashed border-luxury-blue-300/10 rounded-xl relative p-4 flex items-center justify-center">
                {/* Simulated Room Dividers */}
                <div className="absolute top-0 left-1/3 w-[1px] h-full border-r border-white/5" />
                <div className="absolute top-1/2 left-0 w-full h-[1px] border-b border-white/5" />
                <div className="absolute top-0 right-1/4 w-[1px] h-2/3 border-r border-white/5" />
                
                {/* Outdoor Pool indicator on Ground Floor */}
                {selectedFloorIdx === 0 && (
                  <div className="absolute bottom-4 left-1/4 right-8 h-1/3 border border-sky-400/10 bg-sky-500/5 rounded-lg flex items-center justify-center">
                    <span className="text-[9px] font-display tracking-widest text-sky-400/40 font-bold uppercase">Pool Deck Area</span>
                  </div>
                )}
                {/* Cinema Room Indicator on First Floor */}
                {selectedFloorIdx === 1 && (
                  <div className="absolute top-4 right-4 w-1/3 h-1/3 border border-gold-400/10 bg-gold-500/5 rounded-lg flex items-center justify-center">
                    <span className="text-[9px] font-display tracking-widest text-gold-400/40 font-bold uppercase">Cinema Suite</span>
                  </div>
                )}

                {/* Hotspots Rendering */}
                {activeFloorPlan.hotspots.map((hotspot) => (
                  <button
                    key={hotspot.id}
                    onClick={() => setSelectedHotspot(hotspot)}
                    className="absolute group z-20 cursor-pointer focus:outline-none"
                    style={{
                      left: `${hotspot.x}%`,
                      top: `${hotspot.y}%`,
                      transform: 'translate(-50%, -50%)'
                    }}
                  >
                    {/* Glowing outer rings */}
                    <span className={`absolute inline-flex h-12 w-12 rounded-full opacity-75 animate-ping duration-1000 ${
                      selectedHotspot.id === hotspot.id
                        ? 'bg-gold-400'
                        : 'bg-gold-500/30 group-hover:bg-gold-400'
                    }`} />
                    
                    {/* Ring divider */}
                    <span className={`absolute inline-flex h-8 w-8 rounded-full border opacity-50 ${
                      selectedHotspot.id === hotspot.id
                        ? 'border-gold-300 bg-gold-400/20'
                        : 'border-gold-500/50 group-hover:border-gold-400'
                    }`} />

                    {/* Core Point dot */}
                    <span className={`relative flex items-center justify-center rounded-full h-6 w-6 text-[10px] font-display font-semibold transition-all duration-300 ${
                      selectedHotspot.id === hotspot.id
                        ? 'bg-gold-400 text-luxury-blue-950 scale-110 shadow-lg shadow-gold-500/20'
                        : 'bg-luxury-blue-950 text-gold-400 border border-gold-500/50 group-hover:bg-gold-500 group-hover:text-luxury-blue-950'
                    }`}>
                      +
                    </span>

                    {/* Small hover tooltip label (hidden on mobile, shown on desktop hover) */}
                    <span className="absolute left-1/2 -top-10 -translate-x-1/2 bg-luxury-blue-950 text-white border border-white/10 text-[9px] tracking-wider font-display uppercase font-semibold px-2.5 py-1 rounded shadow-lg pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-30">
                      {hotspot.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Instruction Footer */}
            <div className="flex items-center space-x-2 text-white/50 text-xs font-sans">
              <HelpCircle className="w-4 h-4 text-gold-400" />
              <span>Tap any glowing golden hotspot (+) to load live space metrics and layouts.</span>
            </div>
          </div>

          {/* Right Panel: Selected Hotspot Live Metrics */}
          <div className="lg:col-span-5 flex flex-col">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedHotspot.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="bg-white text-luxury-blue-950 rounded-3xl overflow-hidden shadow-2xl border border-luxury-blue-100 flex-1 flex flex-col"
              >
                {/* Space Image Preview */}
                <div className="relative aspect-[16/10] overflow-hidden bg-luxury-blue-100 border-b border-luxury-blue-100">
                  <img
                    src={selectedHotspot.imageUrl}
                    alt={selectedHotspot.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  {/* Floating Area Tag */}
                  <div className="absolute top-4 right-4 px-3 py-1 bg-luxury-blue-950/90 text-gold-300 text-[10px] tracking-widest font-display font-bold uppercase rounded-lg">
                    {selectedHotspot.size}
                  </div>
                </div>

                {/* Space Content Details */}
                <div className="p-8 flex-1 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <span className="text-[9px] tracking-widest font-display font-bold uppercase text-gold-600 block">
                      Live Area Metrics
                    </span>
                    <h4 className="font-serif text-2xl font-bold tracking-wide text-luxury-blue-900 leading-snug">
                      {selectedHotspot.name}
                    </h4>
                    <p className="text-xs sm:text-sm text-luxury-blue-700/80 font-light leading-relaxed font-sans">
                      {selectedHotspot.description}
                    </p>
                  </div>

                  {/* Highlights Bullet block */}
                  <div className="border-t border-luxury-blue-100 pt-6">
                    <div className="flex items-center justify-between text-xs font-display tracking-widest uppercase font-semibold text-luxury-blue-500 mb-4">
                      <span>Specifications</span>
                      <span className="text-gold-600">{activeFloorPlan.name}</span>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex justify-between items-center text-sm font-sans">
                        <span className="text-luxury-blue-600 font-medium">Approximate Area</span>
                        <span className="text-luxury-blue-950 font-bold">{selectedHotspot.size}</span>
                      </div>
                      <div className="flex justify-between items-center text-sm font-sans">
                        <span className="text-luxury-blue-600 font-medium">Bespoke Furnishing</span>
                        <span className="text-luxury-blue-950 font-semibold">Italian Leather / Marble</span>
                      </div>
                      <div className="flex justify-between items-center text-sm font-sans">
                        <span className="text-luxury-blue-600 font-medium">Automated Zones</span>
                        <span className="text-luxury-blue-950 font-semibold">Climate, Sonos & Blinds</span>
                      </div>
                    </div>
                  </div>

                  {/* CTA link to Booking */}
                  <div className="pt-6 border-t border-luxury-blue-100 mt-2">
                    <a
                      href="#book"
                      className="w-full py-3.5 bg-luxury-blue-950 hover:bg-luxury-blue-900 text-gold-300 hover:text-white transition-all rounded-xl font-display text-xs font-semibold tracking-widest uppercase flex items-center justify-center space-x-2"
                    >
                      <span>Inquire This Suite</span>
                      <ArrowRight className="w-4 h-4 text-gold-400 stroke-[2.5]" />
                    </a>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
