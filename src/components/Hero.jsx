import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, ArrowRight } from 'lucide-react';

const scooterHeroImg = '/zoomie2.png';

export default function Hero() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-black text-white z-10"
    >
      {/* Ambient glow */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none">
        <div className="absolute top-[10%] right-[-5%] w-[320px] sm:w-[600px] lg:w-[850px] h-[320px] sm:h-[600px] lg:h-[850px] bg-gradient-to-br from-gold/12 to-yellow-600/[0.01] rounded-full filter blur-[100px] mix-blend-screen opacity-80" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      </div>

      {/* ── MOBILE LAYOUT (stacked) ── */}
      <div className="lg:hidden w-full px-5 pt-24 pb-10 flex flex-col items-center text-center z-10 relative space-y-6">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold/25 bg-gold/[0.05] text-gold font-bold text-[10px] tracking-[0.2em] uppercase"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-gold" />
          </span>
          ⚡ BELI ELECTRIC VEHICLES
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-[2.2rem] leading-[1.2] font-display font-extrabold tracking-tight text-white"
        >
          Godhra's Trusted<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-yellow-300 to-gold">
            Electric Vehicle
          </span><br />
          Store
        </motion.h1>

        {/* Scooter image — full width, no clipping */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="relative w-full max-w-[340px] mx-auto"
        >
          {/* Gold glow */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[280px] h-[200px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,215,0,0.15)_0%,transparent_70%)] blur-[12px]" />
          </div>
          <motion.img
            src={scooterHeroImg}
            alt="BELI Electric Scooter"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="relative z-10 w-full h-auto object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.6)]"
            style={{ imageRendering: '-webkit-optimize-contrast' }}
          />
          {/* Floor shadow */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[60%] h-4 bg-black/60 blur-[12px] rounded-full" />
        </motion.div>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="text-[15px] text-gray-400 font-light leading-relaxed max-w-sm"
        >
          Premium electric scooters, genuine spare parts, batteries and professional service — all under one roof.
        </motion.p>

        {/* Trust points */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="grid grid-cols-2 gap-x-8 gap-y-2.5 text-[13px] text-gray-400 w-full max-w-xs text-left"
        >
          {['Genuine Spare Parts', 'EV Sales & Service', 'WhatsApp Support', 'Located in Godhra'].map((p, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="text-gold font-bold">✓</span>
              <span>{p}</span>
            </div>
          ))}
        </motion.div>

        {/* CTA Buttons — full width, stacked */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="flex flex-col gap-3 w-full max-w-xs"
        >
          <button
            onClick={() => scrollTo('fleet')}
            className="w-full h-[52px] py-3.5 flex items-center justify-center gap-2 border border-gold text-gold bg-gold/5 hover:bg-gold hover:text-black font-bold uppercase tracking-wider text-[12px] rounded-xl transition-all duration-300 active:scale-95"
          >
            Explore Vehicles
            <ArrowRight className="h-4 w-4 stroke-[2.5px]" />
          </button>
          <a
            href="https://wa.me/917990617281"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full h-[52px] py-3.5 flex items-center justify-center gap-2 bg-gold text-black font-bold uppercase tracking-wider text-[12px] rounded-xl transition-all duration-300 active:scale-95 shadow-[0_0_20px_rgba(255,215,0,0.2)]"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp Us
          </a>
        </motion.div>

        {/* Feature chips */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-2 gap-3 w-full max-w-xs"
        >
          {[
            { icon: '🔋', label: '150 KM Range' },
            { icon: '⚡', label: 'BLDC Motor' },
            { icon: '🔄', label: 'Reverse Mode' },
            { icon: '🛡', label: 'Anti Theft' },
          ].map((f, i) => (
            <div
              key={i}
              className="flex items-center gap-2.5 bg-white/[0.03] border border-white/[0.06] rounded-xl px-3 py-2.5"
            >
              <span className="text-lg">{f.icon}</span>
              <span className="text-[11px] font-semibold text-gray-300 tracking-wide">{f.label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* ── DESKTOP LAYOUT (unchanged side-by-side) ── */}
      <div className="hidden lg:grid max-w-7xl w-full mx-auto px-20 grid-cols-12 gap-12 items-center z-10 py-0 min-h-screen">

        {/* Left */}
        <div className="col-span-5 flex flex-col items-start text-left space-y-8 pr-4">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold/20 bg-gold/[0.04] text-gold font-bold text-[10px] tracking-[0.25em] uppercase"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-gold" />
            </span>
            ⚡ BELI ELECTRIC VEHICLES
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl font-display font-extrabold tracking-tight leading-[1.15] text-white"
          >
            Godhra's Trusted<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-yellow-300 to-gold drop-shadow-[0_2px_15px_rgba(255,215,0,0.15)]">
              Electric Vehicle
            </span><br />
            Store
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-base text-gray-300 font-light max-w-lg tracking-wide leading-relaxed"
          >
            Explore premium electric scooters, genuine spare parts, batteries, and professional service solutions — all under one roof.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm text-gray-400 w-full"
          >
            {['Genuine Spare Parts', 'EV Sales & Service', 'WhatsApp Support', 'Located in Godhra'].map((p, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="text-gold font-bold text-base">✓</span>
                <span className="tracking-wide">{p}</span>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex items-center gap-4"
          >
            <button
              onClick={() => scrollTo('fleet')}
              className="w-44 h-12 flex items-center justify-center border border-gold text-gold bg-gold/5 hover:bg-gold hover:text-black font-bold uppercase tracking-wider text-[11px] rounded-lg transition-all duration-300"
            >
              Explore Vehicles
              <ArrowRight className="ml-2 h-3.5 w-3.5 stroke-[3px]" />
            </button>
            <a
              href="https://wa.me/917990617281"
              target="_blank"
              rel="noopener noreferrer"
              className="w-44 h-12 flex items-center justify-center border border-gold text-gold bg-gold/5 hover:bg-gold hover:text-black font-bold uppercase tracking-wider text-[11px] rounded-lg transition-all duration-300"
            >
              <MessageCircle className="mr-2 h-4 w-4" />
              WhatsApp Us
            </a>
          </motion.div>
        </div>

        {/* Right */}
        <div className="col-span-7 flex flex-col items-center justify-center relative select-none min-h-[600px] pl-8 pt-28">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
            <div className="w-[850px] h-[850px] rounded-full bg-[radial-gradient(circle_at_center,rgba(253,224,71,0.14)_0%,transparent_70%)] translate-x-[15%] translate-y-[10%]" />
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.15 }}
            className="relative w-full h-auto flex items-center justify-center z-10"
          >
            <div className="w-full animate-float">
              <div className="w-full scale-[1.65] xl:scale-[1.75] origin-bottom-right translate-x-[12%] translate-y-[24%]">
                <motion.img
                  src={scooterHeroImg}
                  alt="Zoomie Electric Scooter"
                  whileHover={{ y: -8, scale: 1.015 }}
                  transition={{ duration: 0.5 }}
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>
            <div className="absolute bottom-[15%] left-[15%] right-[-15%] h-[30px] bg-gradient-to-r from-transparent via-gold/15 to-transparent blur-[18px] rounded-full opacity-50 scale-125 translate-x-[12%] translate-y-[8%] pointer-events-none" />
            <div className="absolute bottom-[16%] left-[25%] right-[5%] h-[15px] bg-black blur-[10px] rounded-full opacity-90 scale-125 translate-x-[12%] translate-y-[8%] pointer-events-none" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="w-full max-w-[480px] mt-8 bg-white/[0.02] border border-white/5 backdrop-blur-md rounded-2xl p-7 shadow-2xl relative z-20 hover:border-gold/20 transition-all duration-300 group"
          >
            <div className="grid grid-cols-2 gap-x-6 gap-y-4">
              {[
                { label: 'Up to 150 KM Range', icon: '🔋' },
                { label: 'Brushless DC Motor', icon: '⚡' },
                { label: 'Reverse Mode', icon: '🔄' },
                { label: 'Anti Theft System', icon: '🛡' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-2xl filter drop-shadow-[0_2px_6px_rgba(255,215,0,0.25)] group-hover:scale-110 transition-transform duration-300">{item.icon}</span>
                  <span className="text-sm font-semibold tracking-wide text-gray-300 group-hover:text-white transition-colors duration-300">{item.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
