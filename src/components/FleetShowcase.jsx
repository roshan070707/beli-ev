import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Zap, Battery, RotateCcw, Shield, Disc, Gauge } from 'lucide-react';

/* ─────────────────────────────────────────────────────────────────────────
   Real BELI EV vehicle data — transparent PNG images, accurate specs
───────────────────────────────────────────────────────────────────────── */
const VEHICLES = [
  {
    id: 1,
    name: 'Sparkie',
    tagline: 'Built for the Streets.',
    image: '/products/sparkie1.png',
    description:
      'A spirited everyday commuter engineered for urban roads. The Sparkie combines a punchy BLDC motor, smart safety features and a sleek silhouette — your perfect city ride.',
    controller: '48V / 60V / 72V',
    specs: [
      { icon: <Zap className="h-4 w-4" />, label: 'BLDC Motor' },
      { icon: <Disc className="h-4 w-4" />, label: 'Disc Front' },
      { icon: <RotateCcw className="h-4 w-4" />, label: 'Reverse Mode' },
      { icon: <Shield className="h-4 w-4" />, label: 'Anti Theft' },
    ],
  },
  {
    id: 2,
    name: 'Galaxie',
    tagline: 'Style Meets Performance.',
    image: '/products/galaxie1.png',
    description:
      'The Galaxie turns heads with its bold dual-tone styling while delivering a confident, smooth ride. For riders who refuse to compromise on looks or performance.',
    controller: '48V / 60V / 72V',
    specs: [
      { icon: <Zap className="h-4 w-4" />, label: 'BLDC Motor' },
      { icon: <Disc className="h-4 w-4" />, label: 'Disc Front' },
      { icon: <RotateCcw className="h-4 w-4" />, label: 'Reverse Mode' },
      { icon: <Shield className="h-4 w-4" />, label: 'Anti Theft' },
    ],
  },
  {
    id: 3,
    name: 'Classie',
    tagline: 'Timeless Design. Modern Power.',
    image: '/products/classie1.png',
    description:
      'Retro curves meet electric drivetrain innovation. The Classie is for riders who appreciate heritage aesthetics backed by modern brushless motor technology.',
    controller: '60V / 72V',
    specs: [
      { icon: <Zap className="h-4 w-4" />, label: 'BLDC Motor' },
      { icon: <Disc className="h-4 w-4" />, label: 'Disc Front' },
      { icon: <RotateCcw className="h-4 w-4" />, label: 'Reverse Mode' },
      { icon: <Shield className="h-4 w-4" />, label: 'Anti Theft' },
    ],
  },
  {
    id: 4,
    name: 'Fantacie',
    tagline: 'Aggressive. Agile. Electric.',
    image: '/products/fantacie1.png',
    description:
      'Sharp lines, sporty stance and a powerful powertrain — the Fantacie is built for those who want their commute to feel like a statement. Pure electric aggression.',
    controller: '60V / 72V',
    specs: [
      { icon: <Zap className="h-4 w-4" />, label: 'BLDC Motor' },
      { icon: <Disc className="h-4 w-4" />, label: 'Disc Front' },
      { icon: <RotateCcw className="h-4 w-4" />, label: 'Reverse Mode' },
      { icon: <Shield className="h-4 w-4" />, label: 'Anti Theft' },
    ],
  },
  {
    id: 5,
    name: 'Dreamie',
    tagline: 'Ride in Total Comfort.',
    image: '/products/dreamie1.png',
    description:
      'Designed with long-distance comfort in mind, the Dreamie features premium suspension, a spacious seat and a whisper-quiet motor — ideal for effortless daily commuting.',
    controller: '60V / 72V',
    specs: [
      { icon: <Zap className="h-4 w-4" />, label: 'BLDC Motor' },
      { icon: <Disc className="h-4 w-4" />, label: 'Disc Front' },
      { icon: <RotateCcw className="h-4 w-4" />, label: 'Reverse Mode' },
      { icon: <Shield className="h-4 w-4" />, label: 'Anti Theft' },
    ],
  },
  {
    id: 6,
    name: 'Zoomie',
    tagline: 'Compact. Efficient. Unstoppable.',
    image: '/products/zoomie1.png',
    description:
      'The Zoomie packs maximum efficiency into a compact, nimble frame. Dual disc brakes, a high-cycle battery and a tight turning radius make it the ultimate urban navigator.',
    controller: '60V / 72V',
    specs: [
      { icon: <Zap className="h-4 w-4" />, label: 'BLDC Motor' },
      { icon: <Disc className="h-4 w-4" />, label: 'Disc Front & Rear' },
      { icon: <RotateCcw className="h-4 w-4" />, label: 'Reverse Mode' },
      { icon: <Shield className="h-4 w-4" />, label: 'Anti Theft' },
    ],
  },
];

/* ─────────────────────────────────────────────────────────────────────────
   Animation variants
───────────────────────────────────────────────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};
const fadeLeft = {
  hidden: { opacity: 0, x: -52 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.75, ease: 'easeOut' } },
};
const fadeRight = {
  hidden: { opacity: 0, x: 52 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.75, ease: 'easeOut' } },
};
const stagger = (d = 0.1) => ({
  hidden: {},
  visible: { transition: { staggerChildren: d } },
});

/* ─────────────────────────────────────────────────────────────────────────
   FleetShowcase Section — alternating showcase layout
───────────────────────────────────────────────────────────────────────── */
export default function FleetShowcase() {
  return (
    <section id="fleet" className="relative py-16 sm:py-24 lg:py-28 px-5 sm:px-12 lg:px-20 overflow-hidden bg-black">

      {/* Ambient glows */}
      <div className="pointer-events-none select-none absolute inset-0 z-0">
        <div className="absolute top-[5%] left-[20%] w-[700px] h-[700px] bg-gold/[0.02] rounded-full filter blur-[180px]" />
        <div className="absolute bottom-[10%] right-[10%] w-[500px] h-[500px] bg-gold/[0.015] rounded-full filter blur-[140px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">

        {/* ── Section Header ── */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger(0.12)}
          className="text-center mb-16 sm:mb-24 space-y-5"
        >
          <motion.span
            variants={fadeUp}
            className="inline-block text-[10px] font-bold uppercase tracking-[0.3em] text-gold border border-gold/20 bg-gold/[0.04] px-4 py-2 rounded-full select-none"
          >
            Our Lineup
          </motion.span>

          <motion.h2
            variants={fadeUp}
            className="text-2xl sm:text-3xl lg:text-5xl font-display font-extrabold text-white tracking-tight leading-tight"
          >
            Explore Our Vehicles
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="text-gray-400 font-light text-base sm:text-lg max-w-2xl mx-auto leading-relaxed"
          >
            Premium electric scooters designed for performance, comfort and reliability.
          </motion.p>
        </motion.div>

        {/* ── Alternating Vehicle Rows ── */}
        <div className="space-y-14 sm:space-y-24">
          {VEHICLES.map((v, i) => {
            const isEven = i % 2 === 0;
            const waLink = `https://wa.me/917990617281?text=${encodeURIComponent(
              `Hello, I would like information about the ${v.name} electric scooter.`
            )}`;

            return (
              <motion.div
                key={v.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-80px' }}
                variants={stagger(0.12)}
                className={`group relative flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-8 lg:gap-16 rounded-3xl border border-white/[0.05] bg-white/[0.015] p-6 sm:p-10 lg:p-12 transition-all duration-500 hover:border-gold/20 hover:bg-white/[0.025] hover:shadow-[0_12px_70px_rgba(0,0,0,0.6),0_0_60px_rgba(255,215,0,0.04)]`}
              >
                {/* Gold top shimmer on hover */}
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-t-3xl" />

                {/* ── Scooter Image Side ── */}
                <motion.div
                  variants={isEven ? fadeLeft : fadeRight}
                  className="relative flex-shrink-0 flex items-center justify-center w-full lg:w-[48%] min-h-[240px] sm:min-h-[300px]"
                >
                  {/* Gold radial glow behind scooter */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-[280px] sm:w-[360px] h-[200px] sm:h-[260px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,215,0,0.11)_0%,transparent_70%)] blur-[12px] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  </div>

                  <img
                    src={v.image}
                    alt={`BELI ${v.name} Electric Scooter`}
                    loading="lazy"
                    className="relative z-10 h-[200px] sm:h-[280px] lg:h-[320px] w-auto object-contain select-none pointer-events-none transition-transform duration-700 group-hover:scale-105 group-hover:-translate-y-3"
                    style={{
                      imageRendering: '-webkit-optimize-contrast',
                      filter: 'drop-shadow(0 20px 50px rgba(0,0,0,0.55))',
                    }}
                  />

                  {/* Floor reflection shadow */}
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[55%] h-4 bg-black/60 blur-[14px] rounded-full pointer-events-none" />

                  {/* Vehicle number watermark */}
                  <div className="absolute top-3 right-3 font-display font-extrabold text-[64px] sm:text-[80px] leading-none text-white/[0.03] select-none pointer-events-none">
                    {String(i + 1).padStart(2, '0')}
                  </div>
                </motion.div>

                {/* ── Content Side ── */}
                <motion.div
                  variants={isEven ? fadeRight : fadeLeft}
                  className="flex-grow space-y-6 text-center lg:text-left"
                >
                  {/* Controller badge */}
                  <span className="inline-block text-[9px] font-bold uppercase tracking-[0.28em] text-gold/70 border border-gold/15 px-3 py-1 rounded-full bg-gold/[0.04]">
                    {v.controller} Controller
                  </span>

                  {/* Name + Tagline */}
                  <div className="space-y-2">
                    <h3 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight leading-none group-hover:text-gold transition-colors duration-400">
                      {v.name}
                    </h3>
                    <p className="text-gold/70 font-medium text-sm sm:text-base tracking-wide italic">
                      {v.tagline}
                    </p>
                  </div>

                  {/* Divider */}
                  <div className="flex justify-center lg:justify-start">
                    <div className="h-px w-12 bg-gradient-to-r from-gold/60 to-transparent rounded-full" />
                  </div>

                  {/* Description */}
                  <p className="text-gray-400 text-sm sm:text-base font-light leading-relaxed max-w-md mx-auto lg:mx-0">
                    {v.description}
                  </p>

                  {/* Spec chips */}
                  <div className="flex flex-wrap gap-2.5 justify-center lg:justify-start">
                    {v.specs.map((spec, si) => (
                      <div
                        key={si}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.07] group-hover:border-gold/15 transition-colors duration-300"
                      >
                        <span className="text-gold/60 group-hover:text-gold/90 transition-colors duration-300">
                          {spec.icon}
                        </span>
                        <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
                          {spec.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* CTA */}
                  <div className="flex justify-center lg:justify-start">
                    <a
                      href={waLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/btn inline-flex items-center gap-2.5 h-12 px-7 rounded-full border border-gold/50 text-gold bg-gold/[0.05] hover:bg-gold hover:text-black font-bold uppercase tracking-wider text-[11px] transition-all duration-300 hover:shadow-[0_0_24px_rgba(255,215,0,0.2)] active:scale-[0.97]"
                    >
                      <MessageCircle className="h-4 w-4 flex-shrink-0 transition-transform duration-300 group-hover/btn:scale-110" />
                      Enquire on WhatsApp
                    </a>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
