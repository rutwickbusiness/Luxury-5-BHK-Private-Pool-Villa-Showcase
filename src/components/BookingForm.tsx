/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Calendar, Users, DollarSign, MessageCircle, Phone, ArrowRight, CheckCircle2, CreditCard } from 'lucide-react';
import { VILLA_NAME, VILLA_PRICE_NIGHT, VILLA_LOCATION, VILLA_CURRENCY } from '../data';

export default function BookingForm() {
  // Input fields state
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(2);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [requests, setRequests] = useState('');

  // Invoice calculation states
  const [nights, setNights] = useState(1);
  const [subtotal, setSubtotal] = useState(VILLA_PRICE_NIGHT);
  const [tax, setTax] = useState(0);
  const [serviceFee, setServiceFee] = useState(0);
  const [total, setTotal] = useState(0);

  // Flow states
  const [isCalculated, setIsCalculated] = useState(false);
  const [isReceiptOpen, setIsReceiptOpen] = useState(false);

  // Set default dates on load
  useEffect(() => {
    const today = new Date();
    const tomorrow = new Date();
    tomorrow.setDate(today.getDate() + 3); // Default 3 night stay

    const formatDate = (date: Date) => {
      const yyyy = date.getFullYear();
      const mm = String(date.getMonth() + 1).padStart(2, '0');
      const dd = String(date.getDate()).padStart(2, '0');
      return `${yyyy}-${mm}-${dd}`;
    };

    setCheckIn(formatDate(today));
    setCheckOut(formatDate(tomorrow));
  }, []);

  // Recalculate price whenever date changes
  useEffect(() => {
    if (checkIn && checkOut) {
      const d1 = new Date(checkIn);
      const d2 = new Date(checkOut);
      
      if (d2 > d1) {
        const timeDiff = d2.getTime() - d1.getTime();
        const calculatedNights = Math.ceil(timeDiff / (1000 * 3600 * 24));
        
        setNights(calculatedNights);
        
        const calculatedSubtotal = VILLA_PRICE_NIGHT * calculatedNights;
        setSubtotal(calculatedSubtotal);

        const calculatedTax = parseFloat((calculatedSubtotal * 0.10).toFixed(2)); // 10% Luxury Government Tax
        setTax(calculatedTax);

        const calculatedService = parseFloat((calculatedSubtotal * 0.05).toFixed(2)); // 5% Resort Service Fee
        setServiceFee(calculatedService);

        setTotal(calculatedSubtotal + calculatedTax + calculatedService);
        setIsCalculated(true);
      } else {
        setIsCalculated(false);
        setNights(0);
        setSubtotal(0);
        setTax(0);
        setServiceFee(0);
        setTotal(0);
      }
    }
  }, [checkIn, checkOut]);

  const handleSubmitInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isCalculated || nights <= 0) return;
    setIsReceiptOpen(true);
  };

  const closeReceipt = () => {
    setIsReceiptOpen(false);
    // Reset form fields
    setFullName('');
    setEmail('');
    setPhone('');
    setRequests('');
  };

  // Generate customized WhatsApp Link based on invoice metrics
  const getWhatsAppLink = () => {
    const message = `Hi Villa Manager, I'm interested in booking *${VILLA_NAME}*!
    
*Reservation Invoice Details:*
- Check-In: ${checkIn}
- Check-Out: ${checkOut}
- Nights: ${nights}
- Guests: ${guests}

*Guest Profile:*
- Name: ${fullName}
- Phone: ${phone}
- Email: ${email}
- Special Request: ${requests || "None"}

*Calculated Invoice:*
- Subtotal: ${VILLA_CURRENCY}${subtotal.toLocaleString()}
- Luxury Tax (10%): ${VILLA_CURRENCY}${tax.toLocaleString()}
- Service Charge (5%): ${VILLA_CURRENCY}${serviceFee.toLocaleString()}
- *Estimated Total: ${VILLA_CURRENCY}${total.toLocaleString()}*

Please advise on availability and transaction procedures. Thank you!`;

    return `https://wa.me/628123456789?text=${encodeURIComponent(message)}`;
  };

  return (
    <section id="book" className="py-24 bg-luxury-blue-50 text-luxury-blue-950 relative overflow-hidden">
      {/* Background circular decorations */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold-200/20 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-luxury-blue-100/50 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Context Card */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-display tracking-[0.3em] font-semibold text-gold-600 uppercase block">
                Make Reservation
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl tracking-wide text-luxury-blue-900 leading-tight">
                Plan Your Private Escape
              </h2>
              <div className="w-16 h-[1px] bg-gold-400 mt-4" />
            </div>

            <p className="text-sm sm:text-base text-luxury-blue-700/80 font-light leading-relaxed font-sans">
              Reserve your private suites, poolside bars, and personal butler. Fill out our automated quote generator, analyze immediate pricing estimates, and directly synchronize with our head concierge desk via Call or WhatsApp.
            </p>

            {/* Pricing Card Details */}
            <div className="p-8 rounded-3xl bg-luxury-blue-950 text-white border border-white/5 relative overflow-hidden shadow-xl">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(204,160,37,0.08),transparent)]" />
              
              <div className="relative z-10 space-y-6">
                <div>
                  <span className="block text-[10px] tracking-widest font-display text-gold-400 font-bold uppercase mb-1">Standard All-Inclusive rate</span>
                  <div className="flex items-baseline space-x-2">
                    <span className="font-serif text-4xl font-bold text-white">{VILLA_CURRENCY}{VILLA_PRICE_NIGHT}</span>
                    <span className="text-sm font-sans font-light text-luxury-blue-200">/ night</span>
                  </div>
                </div>

                <div className="h-[1px] bg-white/10" />

                {/* List of pricing contents */}
                <div className="space-y-3 text-xs sm:text-sm font-sans text-luxury-blue-200">
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-gold-400 flex-shrink-0" />
                    <span>Access to entire 6,500 sq ft gated estate</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-gold-400 flex-shrink-0" />
                    <span>Complimentary breakfast crafted by chef</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-gold-400 flex-shrink-0" />
                    <span>Personal butler, maids, and night watchmen</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-gold-400 flex-shrink-0" />
                    <span>Airport luxury SUV shuttle service (both ways)</span>
                  </div>
                </div>

                <div className="h-[1px] bg-white/10" />

                {/* Instant Buttons */}
                <div className="space-y-3">
                  <span className="block text-[9px] tracking-widest font-display text-white/50 uppercase font-semibold">Immediate Assistance</span>
                  <div className="grid grid-cols-2 gap-4">
                    <a
                      href="tel:+628123456789"
                      className="px-4 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl flex items-center justify-center space-x-2 transition-all font-display text-xs font-semibold tracking-wider text-white uppercase"
                    >
                      <Phone className="w-4 h-4 text-gold-400" />
                      <span>Call Manager</span>
                    </a>
                    <a
                      href="https://wa.me/628123456789?text=Hi%20Villa%20Manager,%20I'm%20interested%20in%20Villa%20Aura%20Celeste!"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-3 bg-emerald-600/10 hover:bg-emerald-600/20 border border-emerald-500/20 rounded-xl flex items-center justify-center space-x-2 transition-all font-display text-xs font-semibold tracking-wider text-emerald-400 uppercase"
                    >
                      <MessageCircle className="w-4 h-4 text-emerald-400" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Calculator Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-8 sm:p-12 border border-luxury-blue-100 shadow-xl">
              <h3 className="font-serif text-xl sm:text-2xl font-bold tracking-wide text-luxury-blue-900 mb-8 pb-4 border-b border-luxury-blue-50">
                Reservation Pricing Engine
              </h3>

              <form onSubmit={handleSubmitInquiry} className="space-y-6 font-sans">
                {/* Check In / Check Out */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-semibold tracking-wider text-luxury-blue-600 uppercase block">Check-In Date</label>
                    <div className="relative">
                      <input
                        type="date"
                        required
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-luxury-blue-50 border border-luxury-blue-100 text-sm text-luxury-blue-900 focus:outline-none focus:border-gold-500 focus:bg-white transition-all font-medium"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold tracking-wider text-luxury-blue-600 uppercase block">Check-Out Date</label>
                    <div className="relative">
                      <input
                        type="date"
                        required
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-luxury-blue-50 border border-luxury-blue-100 text-sm text-luxury-blue-900 focus:outline-none focus:border-gold-500 focus:bg-white transition-all font-medium"
                      />
                    </div>
                  </div>
                </div>

                {/* Guests and Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-semibold tracking-wider text-luxury-blue-600 uppercase block">Number of Guests</label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(parseInt(e.target.value))}
                      className="w-full px-4 py-3 rounded-xl bg-luxury-blue-50 border border-luxury-blue-100 text-sm text-luxury-blue-900 focus:outline-none focus:border-gold-500 focus:bg-white transition-all font-medium"
                    >
                      {[...Array(12)].map((_, i) => (
                        <option key={i + 1} value={i + 1}>
                          {i + 1} Guest{i > 0 ? 's' : ''} {i >= 10 ? '(Extra Beds Needed)' : ''}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold tracking-wider text-luxury-blue-600 uppercase block">Full Name</label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Robert Sterling"
                      className="w-full px-4 py-3 rounded-xl bg-luxury-blue-50 border border-luxury-blue-100 text-sm text-luxury-blue-900 focus:outline-none focus:border-gold-500 focus:bg-white transition-all font-medium placeholder-luxury-blue-300"
                    />
                  </div>
                </div>

                {/* Email and Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-semibold tracking-wider text-luxury-blue-600 uppercase block">Email Address</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="robert@sterling.com"
                      className="w-full px-4 py-3 rounded-xl bg-luxury-blue-50 border border-luxury-blue-100 text-sm text-luxury-blue-900 focus:outline-none focus:border-gold-500 focus:bg-white transition-all font-medium placeholder-luxury-blue-300"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold tracking-wider text-luxury-blue-600 uppercase block">Phone Number</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (555) 902-1200"
                      className="w-full px-4 py-3 rounded-xl bg-luxury-blue-50 border border-luxury-blue-100 text-sm text-luxury-blue-900 focus:outline-none focus:border-gold-500 focus:bg-white transition-all font-medium placeholder-luxury-blue-300"
                    />
                  </div>
                </div>

                {/* Special Requests */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold tracking-wider text-luxury-blue-600 uppercase block">Special Culinary or Event Requests (Optional)</label>
                  <textarea
                    rows={3}
                    value={requests}
                    onChange={(e) => setRequests(e.target.value)}
                    placeholder="Describe dietary plans, private events, pool decorations, or charter boat requests..."
                    className="w-full px-4 py-3 rounded-xl bg-luxury-blue-50 border border-luxury-blue-100 text-sm text-luxury-blue-900 focus:outline-none focus:border-gold-500 focus:bg-white transition-all font-medium placeholder-luxury-blue-300 resize-none"
                  />
                </div>

                {/* Real-Time Price Estimator Breakdown panel */}
                {isCalculated && nights > 0 ? (
                  <div className="p-6 rounded-2xl bg-luxury-blue-50 border border-luxury-blue-100 space-y-4 animate-fade-in mt-6">
                    <div className="text-xs font-display tracking-widest uppercase font-semibold text-luxury-blue-500 pb-2 border-b border-luxury-blue-100/50">
                      Calculated Estimator Profile ({nights} Night{nights > 1 ? 's' : ''})
                    </div>
                    <div className="space-y-2 text-sm text-luxury-blue-800">
                      <div className="flex justify-between">
                        <span>All-Inclusive Rent ({nights} nights × {VILLA_CURRENCY}{VILLA_PRICE_NIGHT})</span>
                        <span className="font-semibold text-luxury-blue-900">{VILLA_CURRENCY}{subtotal.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Luxury Government Tax (10%)</span>
                        <span className="font-semibold text-luxury-blue-900">{VILLA_CURRENCY}{tax.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Resort Service Charge (5%)</span>
                        <span className="font-semibold text-luxury-blue-900">{VILLA_CURRENCY}{serviceFee.toLocaleString()}</span>
                      </div>
                      <div className="h-[1px] bg-luxury-blue-200/50 my-2" />
                      <div className="flex justify-between text-base font-bold text-luxury-blue-900 font-serif">
                        <span>Estimated Total Rate</span>
                        <span className="text-gold-600">{VILLA_CURRENCY}{total.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 rounded-xl bg-red-50 text-red-700 text-xs border border-red-100 font-medium text-center">
                    Please ensure Check-Out Date is after Check-In Date to render calculations.
                  </div>
                )}

                {/* Booking Button */}
                <button
                  type="submit"
                  disabled={!isCalculated}
                  className={`w-full py-4 text-xs font-display font-semibold tracking-widest text-luxury-blue-950 uppercase rounded-xl transition-all duration-300 shadow-lg flex items-center justify-center space-x-2 cursor-pointer ${
                    isCalculated
                      ? 'bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 hover:from-gold-200 hover:to-gold-400 shadow-gold-950/10 hover:scale-[1.01]'
                      : 'bg-luxury-blue-100 text-luxury-blue-400 cursor-not-allowed shadow-none'
                  }`}
                >
                  <span>Request Full Reservation Quote</span>
                  <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>

      {/* Success Receipt Modal */}
      {isReceiptOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 max-w-lg w-full shadow-2xl border border-luxury-blue-100 relative font-sans text-luxury-blue-950">
            
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-200">
                <CheckCircle2 className="w-8 h-8 stroke-[2.5]" />
              </div>
              <h4 className="font-serif text-2xl font-bold tracking-wide text-luxury-blue-900 leading-tight">Quote Compiled Successfully</h4>
              <p className="text-xs text-luxury-blue-600 font-medium">Your formal estate request record has been locked. Please choose a routing path below to confirm reservation.</p>
            </div>

            <div className="bg-luxury-blue-50 rounded-2xl p-6 border border-luxury-blue-100 my-6 space-y-3.5">
              <div className="text-[10px] tracking-widest font-display font-bold uppercase text-gold-700 border-b border-luxury-blue-100 pb-2">
                Locked Receipt Profile
              </div>
              <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs sm:text-sm">
                <div>
                  <span className="block text-[9px] font-display text-luxury-blue-400 uppercase font-bold">Primary Guest</span>
                  <span className="font-bold text-luxury-blue-900">{fullName}</span>
                </div>
                <div>
                  <span className="block text-[9px] font-display text-luxury-blue-400 uppercase font-bold">Total Stay</span>
                  <span className="font-semibold text-luxury-blue-900">{nights} Night{nights > 1 ? 's' : ''}</span>
                </div>
                <div>
                  <span className="block text-[9px] font-display text-luxury-blue-400 uppercase font-bold">Check-In</span>
                  <span className="font-medium text-luxury-blue-800">{checkIn}</span>
                </div>
                <div>
                  <span className="block text-[9px] font-display text-luxury-blue-400 uppercase font-bold">Check-Out</span>
                  <span className="font-medium text-luxury-blue-800">{checkOut}</span>
                </div>
              </div>
              <div className="h-[1px] bg-luxury-blue-100 my-2" />
              <div className="flex justify-between items-center">
                <span className="text-xs font-display text-luxury-blue-500 uppercase font-semibold">Estimated Gross Total</span>
                <span className="font-serif text-lg font-bold text-gold-600">{VILLA_CURRENCY}{total.toLocaleString()}</span>
              </div>
            </div>

            {/* CTA action buttons */}
            <div className="space-y-3">
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 rounded-xl text-center font-display text-xs font-bold tracking-widest text-white bg-emerald-600 hover:bg-emerald-500 uppercase transition-all shadow-lg shadow-emerald-900/10 flex items-center justify-center space-x-2"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Synchronize on WhatsApp</span>
              </a>

              <a
                href="tel:+628123456789"
                className="w-full py-4 rounded-xl text-center font-display text-xs font-bold tracking-widest text-luxury-blue-950 border border-luxury-blue-200 bg-luxury-blue-50 hover:bg-luxury-blue-100 uppercase transition-all flex items-center justify-center space-x-2"
              >
                <Phone className="w-4 h-4 text-gold-600" />
                <span>Call Head Concierge Desk</span>
              </a>

              <button
                onClick={closeReceipt}
                className="w-full py-2.5 text-center font-display text-[10px] font-semibold tracking-wider text-luxury-blue-400 hover:text-luxury-blue-900 uppercase transition-all"
              >
                Edit Form Parameters
              </button>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}
