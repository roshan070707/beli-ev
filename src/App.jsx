import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import FleetShowcase from './components/FleetShowcase';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col font-sans">
      
      {/* Premium Sticky Navigation */}
      <Navbar />

      {/* Main Single Page Sections */}
      <main className="flex-grow w-full">
        {/* 1. Hero Section */}
        <Hero />

        {/* 2. About Section */}
        <About />

        {/* 3. Services Section */}
        <Services />

        {/* 4. Fleet Showcase Section (Preparing for Supabase products fetch) */}
        <FleetShowcase />

        {/* 5. Contact Section with location details & satellite map */}
        <Contact />
      </main>

      {/* Elegant Footer */}
      <Footer />
      
    </div>
  );
}
