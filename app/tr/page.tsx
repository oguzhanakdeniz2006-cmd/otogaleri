'use client';

import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import FeaturedCars from '@/components/FeaturedCars';
import Inventory from '@/components/Inventory';
import TrustSection from '@/components/TrustSection';
import Gallery from '@/components/Gallery';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <Navbar />
      <Hero />
      <FeaturedCars />
      <Inventory />
      <TrustSection />
      <Gallery />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}
