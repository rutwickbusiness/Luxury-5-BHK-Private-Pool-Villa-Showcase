/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, MessageSquarePlus, Check, Sparkles, User, Calendar } from 'lucide-react';
import { INITIAL_REVIEWS } from '../data';
import { Review } from '../types';

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  
  // Form states
  const [author, setAuthor] = useState('');
  const [rating, setRating] = useState(5);
  const [stayDate, setStayDate] = useState('');
  const [comment, setComment] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Load reviews on mount
  useEffect(() => {
    const saved = localStorage.getItem('villa_reviews');
    if (saved) {
      try {
        setReviews(JSON.parse(saved));
      } catch (e) {
        setReviews(INITIAL_REVIEWS);
      }
    } else {
      setReviews(INITIAL_REVIEWS);
      localStorage.setItem('villa_reviews', JSON.stringify(INITIAL_REVIEWS));
    }
  }, []);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author || !comment || !stayDate) return;

    const newReview: Review = {
      id: `user-rev-${Date.now()}`,
      author,
      rating,
      date: new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric'
      }),
      stayDate,
      comment
    };

    const updatedReviews = [newReview, ...reviews];
    setReviews(updatedReviews);
    localStorage.setItem('villa_reviews', JSON.stringify(updatedReviews));

    // Reset Form
    setIsSubmitted(true);
    setTimeout(() => {
      setAuthor('');
      setRating(5);
      setStayDate('');
      setComment('');
      setIsSubmitted(false);
      setIsFormOpen(false);
    }, 2000);
  };

  // Calculate Average Rating
  const averageRating = reviews.length > 0
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : "5.0";

  return (
    <section id="reviews" className="py-24 bg-luxury-blue-950 text-white relative overflow-hidden">
      {/* Dynamic background lighting */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold-950/20 rounded-full blur-3xl -z-10" />
      <div className="absolute top-0 left-10 w-96 h-96 bg-luxury-blue-900/40 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block with Rating Metrics */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="space-y-4 max-w-2xl">
            <span className="text-xs font-display tracking-[0.3em] font-semibold text-gold-400 uppercase block">
              Guest Impressions
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl tracking-wide leading-tight">
              Testimonials of Blissful Stays
            </h2>
            <div className="w-16 h-[1px] bg-gold-400 mt-4" />
            <p className="text-sm sm:text-base text-luxury-blue-200/70 font-light font-sans">
              Discover the experiences shared by families, newlyweds, and luxury travelers who spent their getaways under the celestial skies of Villa Aura Celeste.
            </p>
          </div>

          {/* Aggregate Rating Score Card */}
          <div className="flex-shrink-0 flex items-center space-x-6 p-6 rounded-2xl glass-panel border-white/10">
            <div className="text-center">
              <span className="block text-4xl font-serif text-gold-300 font-bold">{averageRating}</span>
              <span className="text-[10px] tracking-widest font-display font-medium text-white/50 uppercase">Out of 5.0</span>
            </div>
            <div className="h-10 w-[1px] bg-white/10" />
            <div className="space-y-1">
              <div className="flex text-gold-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-gold-400" />
                ))}
              </div>
              <span className="text-xs text-luxury-blue-200/80 font-sans block">
                Based on {reviews.length} authentic stays
              </span>
            </div>
          </div>
        </div>

        {/* Buttons to write reviews */}
        <div className="flex justify-end mb-10">
          <button
            onClick={() => setIsFormOpen(!isFormOpen)}
            className="flex items-center space-x-2 px-6 py-3 rounded-full font-display text-xs font-semibold tracking-widest uppercase bg-white/5 hover:bg-white/10 text-gold-300 border border-gold-400/20 hover:border-gold-300 transition-all cursor-pointer"
          >
            <MessageSquarePlus className="w-4 h-4" />
            <span>{isFormOpen ? "Close Review Panel" : "Leave Your Review"}</span>
          </button>
        </div>

        {/* Review Submission Form Panel (Animate Drawer) */}
        <AnimatePresence>
          {isFormOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden mb-12"
            >
              <div className="p-8 rounded-3xl glass-panel border-gold-500/10 max-w-2xl mx-auto">
                <h3 className="font-serif text-xl font-bold mb-6 text-gold-300 flex items-center space-x-2">
                  <Sparkles className="w-5 h-5 text-gold-400" />
                  <span>Share Your Experience</span>
                </h3>

                {isSubmitted ? (
                  <div className="py-12 flex flex-col items-center justify-center space-y-4 text-center">
                    <div className="w-16 h-16 bg-gold-400/20 text-gold-300 border border-gold-300/30 rounded-full flex items-center justify-center animate-bounce">
                      <Check className="w-8 h-8 stroke-[3]" />
                    </div>
                    <h4 className="font-serif text-xl font-semibold">Review Received!</h4>
                    <p className="text-xs sm:text-sm text-luxury-blue-200/70 font-sans">Thank you for sharing your beautiful stay. Your feedback is highly treasured.</p>
                  </div>
                ) : (
                  <form onSubmit={handleReviewSubmit} className="space-y-6 font-sans">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Name */}
                      <div className="space-y-2">
                        <label className="text-xs font-semibold tracking-wider text-white/70 uppercase">Your Full Name</label>
                        <input
                          type="text"
                          required
                          value={author}
                          onChange={(e) => setAuthor(e.target.value)}
                          placeholder="e.g., Katherine Sterling"
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 text-sm focus:outline-none focus:border-gold-400 focus:bg-white/10 transition-all"
                        />
                      </div>

                      {/* Stay Date */}
                      <div className="space-y-2">
                        <label className="text-xs font-semibold tracking-wider text-white/70 uppercase">Date of Stay</label>
                        <input
                          type="text"
                          required
                          value={stayDate}
                          onChange={(e) => setStayDate(e.target.value)}
                          placeholder="e.g., June 2026"
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 text-sm focus:outline-none focus:border-gold-400 focus:bg-white/10 transition-all"
                        />
                      </div>
                    </div>

                    {/* Rating Select */}
                    <div className="space-y-2">
                      <label className="text-xs font-semibold tracking-wider text-white/70 uppercase block">Your Villa Experience Rating</label>
                      <div className="flex space-x-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setRating(star)}
                            className="p-1 focus:outline-none transition-transform hover:scale-110"
                          >
                            <Star
                              className={`w-6 h-6 ${
                                star <= rating
                                  ? 'fill-gold-400 text-gold-400'
                                  : 'text-white/20 hover:text-gold-500'
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Message */}
                    <div className="space-y-2">
                      <label className="text-xs font-semibold tracking-wider text-white/70 uppercase">Review Description</label>
                      <textarea
                        required
                        rows={4}
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="Describe the hospitality, private pool, dining, and overall architecture..."
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 text-sm focus:outline-none focus:border-gold-400 focus:bg-white/10 transition-all resize-none"
                      />
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      className="w-full py-3 bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 hover:from-gold-200 hover:to-gold-400 text-luxury-blue-950 font-display font-bold text-xs tracking-widest uppercase rounded-xl transition-all shadow-lg shadow-gold-950/20 cursor-pointer"
                    >
                      Post Experience Log
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="p-8 rounded-3xl glass-panel border-white/5 flex flex-col justify-between space-y-6 relative hover:border-gold-500/20 transition-all duration-300 shadow-xl"
            >
              {/* Quote marks background design */}
              <span className="absolute top-4 right-6 font-serif text-8xl text-gold-500/5 select-none pointer-events-none">“</span>

              <div className="space-y-4">
                {/* Rating Stars */}
                <div className="flex text-gold-400">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${i < rev.rating ? 'fill-gold-400' : 'text-white/10'}`}
                    />
                  ))}
                </div>

                {/* Comment */}
                <p className="text-xs sm:text-sm text-luxury-blue-100/90 font-light font-sans leading-relaxed line-clamp-6 italic">
                  "{rev.comment}"
                </p>
              </div>

              {/* Reviewer Profile details */}
              <div className="border-t border-white/5 pt-4 flex items-center space-x-3.5">
                <div className="w-10 h-10 rounded-full bg-gold-400/15 border border-gold-400/20 flex items-center justify-center text-gold-300 text-sm font-bold uppercase">
                  {rev.author.charAt(0)}
                </div>
                <div>
                  <h4 className="font-serif text-sm text-white font-semibold leading-tight">
                    {rev.author}
                  </h4>
                  <div className="flex items-center space-x-2 text-[10px] text-white/50 tracking-wider uppercase mt-1 font-display">
                    <Calendar className="w-3 h-3 text-gold-500" />
                    <span>Stayed: {rev.stayDate}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
