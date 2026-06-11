import React from 'react';
import { FaInstagram, FaFacebook, FaTwitter } from 'react-icons/fa';

const LOGO_SRC = '/logo.png';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 85;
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
    <footer className="relative bg-black border-t border-white/5 py-10 sm:py-16 px-5 sm:px-12 lg:px-20 overflow-hidden">
      
      {/* Decorative top gold border highlight */}
      <div className="absolute top-0 left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-transparent via-gold/40 to-transparent"></div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8 relative z-10">
        
        {/* Left Side: Brand Logo & Copyright */}
        <div className="flex flex-col items-center md:items-start space-y-4">
          <div
            onClick={() => scrollToSection('home')}
            className="flex items-center gap-3 cursor-pointer select-none group"
          >
            {/* Logo mark — natural aspect ratio */}
            <div className="relative flex-shrink-0">
              <div className="absolute inset-0 bg-gold/10 blur-[10px] scale-150 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              <img
                src={LOGO_SRC}
                alt="BELI Electric Vehicles Logo"
                className="h-[56px] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                style={{
                  imageRendering: '-webkit-optimize-contrast',
                  filter: 'drop-shadow(0 0 8px rgba(255,215,0,0.18))',
                  maxWidth: 'none',
                }}
              />
            </div>
            {/* Brand text */}
            <div className="flex flex-col justify-center leading-none gap-[3px]">
              <span className="font-display font-black text-[20px] tracking-[0.12em] text-white uppercase leading-none group-hover:text-gold transition-colors duration-300">
                BELI
              </span>
              <span className="text-[8px] font-bold text-gold tracking-[0.28em] uppercase leading-none">
                Electric Vehicles
              </span>
            </div>
          </div>
          <p className="text-[10px] text-gray-500 font-light tracking-widest uppercase">
            &copy; {currentYear} BELI Electric Vehicles. All rights reserved.
          </p>
        </div>

        {/* Center: Navigation Links */}
        <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-2">
          {['Home', 'About', 'Services', 'Contact'].map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item.toLowerCase())}
              className="text-gray-400 hover:text-gold text-[10px] font-semibold uppercase tracking-widest transition-colors duration-300 outline-none"
            >
              {item}
            </button>
          ))}
        </div>

        {/* Right Side: Social Media links */}
        <div className="flex items-center space-x-5">
          <a 
            href="#" 
            className="p-2.5 rounded-full border border-white/5 bg-white/[0.02] hover:border-gold/30 hover:bg-gold/5 text-gray-400 hover:text-gold transition-all duration-300 shadow-md"
            aria-label="Instagram"
          >
            <FaInstagram className="h-4 w-4" />
          </a>
          <a 
            href="#" 
            className="p-2.5 rounded-full border border-white/5 bg-white/[0.02] hover:border-gold/30 hover:bg-gold/5 text-gray-400 hover:text-gold transition-all duration-300 shadow-md"
            aria-label="Facebook"
          >
            <FaFacebook className="h-4 w-4" />
          </a>
          <a 
            href="#" 
            className="p-2.5 rounded-full border border-white/5 bg-white/[0.02] hover:border-gold/30 hover:bg-gold/5 text-gray-400 hover:text-gold transition-all duration-300 shadow-md"
            aria-label="Twitter"
          >
            <FaTwitter className="h-4 w-4" />
          </a>
        </div>

      </div>
    </footer>
  );
}
