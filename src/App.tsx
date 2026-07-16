/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Overview from './components/Overview';
import Gallery from './components/Gallery';
import Amenities from './components/Amenities';
import FloorPlan from './components/FloorPlan';
import Attractions from './components/Attractions';
import Reviews from './components/Reviews';
import BookingForm from './components/BookingForm';
import MapSection from './components/MapSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-luxury-blue-950 font-sans text-white antialiased selection:bg-gold-500 selection:text-luxury-blue-950">
      {/* Dynamic Background Noise Accent overlay for premium feel */}
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top_right,rgba(204,160,37,0.03),transparent_50%),radial-gradient(ellipse_at_bottom_left,rgba(78,125,167,0.02),transparent_50%)] z-40" />

      {/* Main Structural Layout Modules */}
      <Navbar />
      <Hero />
      <Overview />
      <Gallery />
      <Amenities />
      <FloorPlan />
      <Attractions />
      <Reviews />
      <BookingForm />
      <MapSection />
      <Footer />
    </div>
  );
}
