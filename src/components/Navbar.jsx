import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const LOGO_SRC = '/logo.png';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Smooth scroll helper
  const scrollToSection = (id) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      // Offset for sticky navbar height (approx 80px)
      const offset = 85;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setActiveSection(id);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      // Change navbar background once scrolled
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Track active section on scroll
      const sections = ['home', 'about', 'fleet', 'services', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Fleet', id: 'fleet' },
    { name: 'Services', id: 'services' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled 
          ? 'glass-nav py-3 shadow-lg shadow-black/30' 
          : 'bg-transparent py-5 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo — Premium Dealership Branding */}
          <div
            onClick={() => scrollToSection('home')}
            className="flex items-center gap-3 cursor-pointer select-none group"
          >
            {/* Logo mark with gold glow — natural aspect ratio, never compressed */}
            <div className="relative flex-shrink-0">
              <div className="absolute inset-0 bg-gold/10 blur-[14px] scale-150 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              <img
                src={LOGO_SRC}
                alt="BELI Electric Vehicles Logo"
                className="h-[60px] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                style={{
                  imageRendering: '-webkit-optimize-contrast',
                  filter: 'drop-shadow(0 0 10px rgba(255,215,0,0.2))',
                  maxWidth: 'none',
                }}
              />
            </div>
            {/* Brand text — vertically centered */}
            <div className="flex flex-col justify-center leading-none gap-[3px]">
              <span className="font-display font-black text-[22px] tracking-[0.12em] text-white uppercase leading-none group-hover:text-gold transition-colors duration-300">
                BELI
              </span>
              <span className="text-[9px] font-bold text-gold tracking-[0.28em] uppercase leading-none">
                Electric Vehicles
              </span>
            </div>
          </div>

          {/* Center Navigation Links (Desktop) */}
          <div className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`relative font-sans text-xs font-semibold uppercase tracking-widest py-1 transition-all duration-300 outline-none`}
              >
                <span className={activeSection === link.id ? 'text-gold' : 'text-gray-400 hover:text-white'}>
                  {link.name}
                </span>
                {activeSection === link.id && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute -bottom-1.5 left-0 right-0 h-[2px] bg-gradient-to-r from-gold to-yellow-500 rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* CTA Button: Contact Us (Desktop) */}
          <div className="hidden md:flex items-center">
            <button
              onClick={() => scrollToSection('contact')}
              className="relative overflow-hidden group bg-transparent border border-gold text-gold hover:text-black font-semibold px-6 py-2.5 rounded-full text-xs uppercase tracking-widest transition-colors duration-300 active:scale-[0.98]"
            >
              <span className="relative z-10">Contact Us</span>
              <span className="absolute inset-0 bg-gold translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out origin-bottom -z-0"></span>
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-gray-400 hover:text-gold focus:outline-none transition-colors duration-300"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Navigation Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden bg-[#070707]/95 border-b border-gold/10 overflow-hidden"
          >
            <div className="px-6 py-6 space-y-4 flex flex-col">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`text-left font-sans text-xs font-bold uppercase tracking-widest py-2 border-b border-white/5 transition-colors duration-300 ${
                    activeSection === link.id ? 'text-gold' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {link.name}
                </button>
              ))}
              <button
                onClick={() => scrollToSection('contact')}
                className="w-full mt-4 bg-gold hover:bg-yellow-500 text-black font-bold py-3 rounded-full text-xs uppercase tracking-widest text-center transition-all duration-300 active:scale-[0.98] shadow-lg shadow-gold/10"
              >
                Contact Us
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
