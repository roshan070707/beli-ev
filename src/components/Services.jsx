import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import {
  ShieldCheck, Wrench, Zap, Clock, BadgeDollarSign,
  ThumbsUp, Phone, MessageCircle, ChevronRight,
  Cpu, Battery, BatteryCharging, Disc, Gauge,
  Search, Settings, PackageCheck, CheckCircle2, Truck,
} from 'lucide-react';

/* ─────────────────────────────────── DATA ─────────────────────────────────── */

const SPARE_PARTS = [
  {
    image: '/spareparts/E-controllar.png',
    title: 'Controller',
    description: 'Precision power delivery unit that controls motor speed, torque and overall vehicle performance — the brain of your EV.',
    icon: <Cpu className="h-5 w-5" />,
    tag: 'Power Management',
  },
  {
    image: '/spareparts/E-motor.png',
    title: 'BLDC Hub Motor',
    description: 'High-efficiency brushless DC motor engineered for silent, smooth and powerful acceleration on every terrain.',
    icon: <Zap className="h-5 w-5" />,
    tag: 'Drive System',
  },
  {
    image: '/spareparts/E-charger.png',
    title: 'EV Charger',
    description: 'Fast, reliable and thermally protected charging solution compatible with all BELI electric scooter models.',
    icon: <BatteryCharging className="h-5 w-5" />,
    tag: 'Charging',
  },
  {
    image: '/spareparts/break-liner.png',
    title: 'Brake Liner',
    description: 'Premium friction material delivering consistent, durable braking performance and maximum rider safety.',
    icon: <Disc className="h-5 w-5" />,
    tag: 'Safety',
  },
  {
    image: '/spareparts/speedometer.png',
    title: 'Digital Meter',
    description: 'Smart digital cluster displaying real-time speed, battery status, trip data and diagnostics at a glance.',
    icon: <Gauge className="h-5 w-5" />,
    tag: 'Instrumentation',
  },
  {
    image: '/spareparts/lithiam battery.png',
    title: 'Lithium Battery',
    description: 'Lightweight, high-cycle lithium cells delivering extended range, fast charge acceptance and long service life.',
    icon: <Battery className="h-5 w-5" />,
    tag: 'Energy Storage',
  },
  {
    image: '/spareparts/lead acid battery.png',
    title: 'Lead Acid Battery',
    description: 'Robust and cost-effective sealed lead acid packs — proven reliability for budget-conscious everyday commuting.',
    icon: <Battery className="h-5 w-5" />,
    tag: 'Energy Storage',
  },
];

const WHY_CHOOSE = [
  {
    icon: <ShieldCheck className="h-6 w-6" />,
    title: 'Genuine Parts',
    desc: '100% authentic components sourced directly from manufacturers.',
  },
  {
    icon: <Wrench className="h-6 w-6" />,
    title: 'Expert Installation',
    desc: 'Certified EV technicians with hands-on experience.',
  },
  {
    icon: <Battery className="h-6 w-6" />,
    title: 'Battery Solutions',
    desc: 'Lithium & lead acid options for every budget and range need.',
  },
  {
    icon: <Clock className="h-6 w-6" />,
    title: 'Fast Service',
    desc: 'Quick turnaround so you spend less time waiting.',
  },
  {
    icon: <ThumbsUp className="h-6 w-6" />,
    title: 'Warranty Support',
    desc: 'Every part comes with manufacturer-backed guarantee.',
  },
  {
    icon: <BadgeDollarSign className="h-6 w-6" />,
    title: 'Affordable Pricing',
    desc: 'Competitive rates with no hidden charges, ever.',
  },
];

// Each step now has a proper icon
const TIMELINE_STEPS = [
  {
    number: '01',
    title: 'Inquiry',
    desc: 'Reach out via WhatsApp or call us directly.',
    icon: <MessageCircle className="h-7 w-7" />,
  },
  {
    number: '02',
    title: 'Inspection',
    desc: 'Our technicians diagnose your EV thoroughly.',
    icon: <Search className="h-7 w-7" />,
  },
  {
    number: '03',
    title: 'Repair',
    desc: 'Genuine parts installed by certified experts.',
    icon: <Settings className="h-7 w-7" />,
  },
  {
    number: '04',
    title: 'Testing',
    desc: 'Full performance and safety checks before handover.',
    icon: <CheckCircle2 className="h-7 w-7" />,
  },
  {
    number: '05',
    title: 'Delivery',
    desc: 'Your scooter returned in peak condition.',
    icon: <Truck className="h-7 w-7" />,
  },
];

const STATS = [
  { value: 1000, suffix: '+', label: 'Parts Installed' },
  { value: 500, suffix: '+', label: 'Happy Customers' },
  { value: 5, suffix: '+', label: 'Years Experience' },
  { value: 100, suffix: '%', label: 'Genuine Parts' },
];

/* ─────────────────────────── ANIMATED COUNTER ──────────────────────────── */

function AnimatedCounter({ target, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}{suffix}
    </span>
  );
}

/* ─────────────────────────── FLOATING PARTICLES ────────────────────────── */

function Particles() {
  const [particles] = useState(() =>
    Array.from({ length: 18 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 10 + 8,
      delay: Math.random() * 5,
    }))
  );

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-gold/30"
          style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size }}
          animate={{ y: [0, -30, 0], opacity: [0, 0.6, 0] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
}

/* ─────────────────────────── ANIMATION VARIANTS ────────────────────────── */

const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

const fadeLeft = {
  hidden: { opacity: 0, x: -48 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

const fadeRight = {
  hidden: { opacity: 0, x: 48 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

const stagger = (delay = 0.1) => ({
  hidden: {},
  visible: { transition: { staggerChildren: delay } },
});

/* ─────────────────────────── ANIMATED TIMELINE LINE ────────────────────── */

function AnimatedTimelineLine() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const scaleX = useTransform(scrollYProgress, [0.1, 0.6], [0, 1]);

  return (
    <div ref={ref} className="hidden lg:block absolute top-[52px] left-[10%] right-[10%] h-[2px] overflow-visible">
      {/* Track */}
      <div className="absolute inset-0 bg-white/[0.04] rounded-full" />
      {/* Animated gold fill */}
      <motion.div
        style={{ scaleX, originX: 0 }}
        className="absolute inset-0 rounded-full bg-gradient-to-r from-gold/60 via-yellow-300 to-gold/60 shadow-[0_0_12px_rgba(255,215,0,0.5)]"
      />
    </div>
  );
}

/* ═══════════════════════════════ MAIN SECTION ══════════════════════════════ */

export default function Services() {
  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 85;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const waLink = `https://wa.me/917990617281?text=${encodeURIComponent(
    'Hello BELI EV team, I would like to enquire about spare parts and service.'
  )}`;

  return (
    <section id="services" className="relative bg-black overflow-hidden">

      {/* ══════════════════════════════════════════════════════
          1. HERO BANNER — unchanged
      ══════════════════════════════════════════════════════ */}
      <div className="relative min-h-[85vh] sm:min-h-[70vh] flex items-center justify-center py-24 sm:py-28 px-5 sm:px-12 lg:px-20 overflow-hidden">

        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(255,215,0,0.07)_0%,transparent_70%)]" />
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
        </div>

        <Particles />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger(0.12)}
          className="relative z-10 max-w-4xl mx-auto text-center space-y-8"
        >
          <motion.span variants={fadeUp} className="inline-block text-[10px] font-bold uppercase tracking-[0.35em] text-gold border border-gold/20 bg-gold/[0.05] px-5 py-2 rounded-full">
            Spare Parts & Service
          </motion.span>

          <motion.h1 variants={fadeUp} className="text-3xl sm:text-5xl lg:text-6xl font-display font-extrabold text-white leading-tight tracking-tight">
            Premium EV{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-yellow-300 to-gold">
              Spare Parts
            </span>{' '}
            & Service Solutions
          </motion.h1>

          <motion.p variants={fadeUp} className="text-gray-400 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto font-light">
            Original spare parts, batteries, controllers, chargers and professional repair
            solutions for electric scooters and bikes — all under one roof.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 h-12 px-8 rounded-full bg-gold text-black font-bold uppercase tracking-widest text-[11px] hover:bg-yellow-400 transition-all duration-300 shadow-[0_0_24px_rgba(255,215,0,0.25)]"
            >
              <MessageCircle className="h-4 w-4 flex-shrink-0" />
              WhatsApp Inquiry
            </a>
            <button
              onClick={scrollToContact}
              className="inline-flex items-center justify-center gap-2 h-12 px-8 rounded-full border border-white/15 text-white hover:border-gold/50 hover:text-gold font-bold uppercase tracking-widest text-[11px] transition-all duration-300"
            >
              Contact Us
              <ChevronRight className="h-4 w-4" />
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* ══════════════════════════════════════════════════════
          2. SPARE PARTS SHOWCASE — alternating layout
      ══════════════════════════════════════════════════════ */}
      <div className="relative py-16 sm:py-24 px-5 sm:px-12 lg:px-20 border-t border-white/[0.04]">

        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[20%] right-[10%] w-[600px] h-[600px] bg-gold/[0.025] rounded-full blur-[160px]" />
          <div className="absolute bottom-[10%] left-[5%] w-[400px] h-[400px] bg-gold/[0.015] rounded-full blur-[140px]" />
        </div>

        <div className="max-w-6xl mx-auto relative z-10">

          {/* Header */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger(0.12)}
            className="text-center mb-16 sm:mb-20 space-y-4"
          >
            <motion.span variants={fadeUp} className="inline-block text-[10px] font-bold uppercase tracking-[0.35em] text-gold border border-gold/20 bg-gold/[0.04] px-4 py-2 rounded-full">
              Parts Catalog
            </motion.span>
            <motion.h2 variants={fadeUp} className="text-2xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white tracking-tight">
              Genuine Spare Parts
            </motion.h2>
            <motion.p variants={fadeUp} className="text-gray-400 font-light max-w-xl mx-auto leading-relaxed">
              Every component is sourced directly — no counterfeits, no compromises.
            </motion.p>
          </motion.div>

          {/* Alternating rows */}
          <div className="space-y-12 sm:space-y-20">
            {SPARE_PARTS.map((part, i) => {
              const isEven = i % 2 === 0;
              return (
                <motion.div
                  key={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-80px' }}
                  variants={stagger(0.12)}
                  className={`group flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-8 lg:gap-16 rounded-3xl border border-white/[0.05] bg-white/[0.015] p-6 sm:p-10 hover:border-gold/20 hover:bg-white/[0.03] transition-all duration-500 hover:shadow-[0_8px_60px_rgba(0,0,0,0.5),0_0_50px_rgba(255,215,0,0.04)]`}
                >
                  {/* Image */}
                  <motion.div
                    variants={isEven ? fadeLeft : fadeRight}
                    className="relative flex-shrink-0 flex items-center justify-center w-full lg:w-[45%]"
                  >
                    {/* Gold radial glow */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="w-[220px] h-[180px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,215,0,0.12)_0%,transparent_70%)] blur-[8px] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                    </div>
                    <img
                      src={part.image}
                      alt={part.title}
                      loading="lazy"
                      className="relative z-10 h-[175px] sm:h-[220px] w-auto object-contain select-none pointer-events-none transition-transform duration-700 group-hover:scale-110"
                      style={{
                        imageRendering: '-webkit-optimize-contrast',
                        filter: 'drop-shadow(0 16px 32px rgba(0,0,0,0.5))',
                      }}
                    />
                    {/* Floor shadow */}
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[60%] h-3 bg-black/50 blur-[10px] rounded-full" />
                  </motion.div>

                  {/* Content */}
                  <motion.div
                    variants={isEven ? fadeRight : fadeLeft}
                    className="flex-grow space-y-5 text-center lg:text-left"
                  >
                    {/* Tag */}
                    <span className="inline-block text-[9px] font-bold uppercase tracking-[0.28em] text-gold/70 border border-gold/15 px-3 py-1 rounded-full bg-gold/[0.04]">
                      {part.tag}
                    </span>

                    {/* Title + Icon */}
                    <div className="flex items-center justify-center lg:justify-start gap-3">
                      <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center rounded-xl bg-gold/[0.08] border border-gold/15 text-gold group-hover:bg-gold/[0.14] group-hover:border-gold/30 transition-all duration-300">
                        {part.icon}
                      </div>
                      <h3 className="font-display font-extrabold text-xl sm:text-2xl text-white tracking-tight group-hover:text-gold transition-colors duration-300">
                        {part.title}
                      </h3>
                    </div>

                    {/* Description */}
                    <p className="text-gray-400 text-sm sm:text-base font-light leading-relaxed max-w-lg mx-auto lg:mx-0">
                      {part.description}
                    </p>

                    {/* Bottom accent */}
                    <div className="flex justify-center lg:justify-start">
                      <div className="h-[2px] w-0 group-hover:w-20 bg-gradient-to-r from-gold to-transparent rounded-full transition-all duration-700" />
                    </div>

                    {/* CTA */}
                    <div className="flex justify-center lg:justify-start">
                      <a
                        href={waLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-gold border border-gold/30 px-5 py-2.5 rounded-full hover:bg-gold hover:text-black transition-all duration-300"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        Enquire Now
                      </a>
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════
          3. WHY CHOOSE — unchanged layout, improved mobile
      ══════════════════════════════════════════════════════ */}
      <div className="relative py-16 sm:py-24 px-5 sm:px-12 lg:px-20 border-t border-white/[0.04]">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute bottom-0 left-[15%] w-[500px] h-[400px] bg-gold/[0.02] rounded-full blur-[140px]" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger(0.1)}
            className="text-center mb-14 space-y-4"
          >
            <motion.span variants={fadeUp} className="inline-block text-[10px] font-bold uppercase tracking-[0.35em] text-gold border border-gold/20 bg-gold/[0.04] px-4 py-2 rounded-full">
              Our Promise
            </motion.span>
            <motion.h2 variants={fadeUp} className="text-2xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
              Why Choose Our Spare Parts?
            </motion.h2>
          </motion.div>

          <motion.div
            variants={stagger(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
          >
            {WHY_CHOOSE.map((item, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="group flex items-start gap-5 p-6 rounded-2xl border border-white/[0.05] bg-white/[0.02] hover:border-gold/25 hover:bg-white/[0.035] transition-all duration-300"
              >
                <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-xl bg-gold/[0.06] border border-gold/15 text-gold group-hover:bg-gold/[0.12] group-hover:border-gold/30 transition-all duration-300">
                  {item.icon}
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-bold text-white text-sm tracking-wide group-hover:text-gold transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="text-[13px] text-gray-500 font-light leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════
          4. STATISTICS — now ABOVE the timeline
      ══════════════════════════════════════════════════════ */}
      <div className="relative py-16 sm:py-20 px-5 sm:px-12 lg:px-20 border-t border-white/[0.04]">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/15 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/15 to-transparent" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[200px] bg-gold/[0.02] rounded-full blur-[100px]" />
        </div>

        <motion.div
          variants={stagger(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-5xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-10"
        >
          {STATS.map((stat, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="group flex flex-col items-center text-center space-y-3 p-6 rounded-2xl border border-white/[0.04] bg-white/[0.015] hover:border-gold/20 hover:bg-white/[0.03] transition-all duration-300"
            >
              <span className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-gold via-yellow-300 to-gold drop-shadow-[0_0_20px_rgba(255,215,0,0.3)]">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gray-500 group-hover:text-gray-300 transition-colors duration-300">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* ══════════════════════════════════════════════════════
          5. SERVICE PROCESS TIMELINE — premium redesign
      ══════════════════════════════════════════════════════ */}
      <div className="relative py-16 sm:py-24 px-5 sm:px-12 lg:px-20 border-t border-white/[0.04] overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gold/[0.025] rounded-full blur-[160px]" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger(0.1)}
            className="text-center mb-14 sm:mb-20 space-y-4"
          >
            <motion.span variants={fadeUp} className="inline-block text-[10px] font-bold uppercase tracking-[0.35em] text-gold border border-gold/20 bg-gold/[0.04] px-4 py-2 rounded-full">
              How It Works
            </motion.span>
            <motion.h2 variants={fadeUp} className="text-2xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
              Our Service Process
            </motion.h2>
          </motion.div>

          {/* Timeline wrapper */}
          <div className="relative">

            {/* Animated scroll-driven connecting line — desktop only */}
            <AnimatedTimelineLine />

            {/* Steps */}
            <motion.div
              variants={stagger(0.15)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-40px' }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8 sm:gap-6"
            >
              {TIMELINE_STEPS.map((step, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  className="group flex flex-col items-center text-center gap-5"
                >
                  {/* Large premium circle */}
                  <div className="relative">
                    {/* Outer glow ring — always faint, pulses on hover */}
                    <div className="absolute -inset-2 rounded-full bg-gold/0 group-hover:bg-gold/[0.08] blur-[10px] transition-all duration-500" />
                    {/* Second pulse ring */}
                    <div className="absolute -inset-4 rounded-full border border-gold/0 group-hover:border-gold/20 transition-all duration-700" />

                    <div className="relative w-[104px] h-[104px] rounded-full border-2 border-gold/20 bg-[#0a0a0a] group-hover:border-gold/60 group-hover:bg-gold/[0.06] flex flex-col items-center justify-center gap-1 transition-all duration-500 shadow-[0_0_0px_rgba(255,215,0,0)] group-hover:shadow-[0_0_32px_rgba(255,215,0,0.2)]">
                      {/* Step number */}
                      <span className="text-[9px] font-bold tracking-widest text-gold/40 group-hover:text-gold/70 transition-colors duration-300">
                        {step.number}
                      </span>
                      {/* Icon */}
                      <span className="text-gold/50 group-hover:text-gold transition-colors duration-400 group-hover:scale-110 transform">
                        {step.icon}
                      </span>
                    </div>
                  </div>

                  {/* Text */}
                  <div className="space-y-2">
                    <h3 className="font-display font-bold text-white text-base tracking-wide group-hover:text-gold transition-colors duration-300">
                      {step.title}
                    </h3>
                    <p className="text-[13px] text-gray-500 leading-relaxed font-light max-w-[160px] mx-auto">
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════
          6. CALL TO ACTION — premium full-width redesign
      ══════════════════════════════════════════════════════ */}
      <div className="relative py-20 sm:py-28 px-5 sm:px-12 lg:px-20 overflow-hidden border-t border-white/[0.04]">

        {/* Full-width gold burst */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[900px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(255,215,0,0.09)_0%,transparent_65%)]" />
          {/* Horizontal gold lines */}
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger(0.12)}
          className="relative z-10 max-w-3xl mx-auto text-center space-y-7"
        >
          <motion.span
            variants={fadeUp}
            className="inline-block text-[10px] font-bold uppercase tracking-[0.35em] text-gold border border-gold/20 bg-gold/[0.05] px-5 py-2 rounded-full"
          >
            Get In Touch
          </motion.span>

          <motion.h2
            variants={fadeUp}
            className="text-3xl sm:text-5xl font-display font-extrabold text-white leading-tight tracking-tight"
          >
            Need Genuine{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-yellow-300 to-gold">
              EV Parts?
            </span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="text-gray-400 text-base sm:text-lg leading-relaxed font-light max-w-xl mx-auto"
          >
            Controllers, Batteries, Chargers, Motors and Complete EV Service Solutions —
            all available at BELI Electric Vehicles, Godhra.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="flex flex-col sm:flex-row gap-4 justify-center pt-2"
          >
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 h-[52px] py-3.5 px-10 rounded-full bg-gold text-black font-bold uppercase tracking-widest text-[12px] hover:bg-yellow-300 transition-all duration-300 shadow-[0_0_36px_rgba(255,215,0,0.35)] hover:shadow-[0_0_50px_rgba(255,215,0,0.5)] active:scale-[0.98]"
            >
              <MessageCircle className="h-4 w-4 flex-shrink-0" />
              WhatsApp Now
            </a>
            <a
              href="tel:+917990617281"
              className="inline-flex items-center justify-center gap-2.5 h-[52px] py-3.5 px-10 rounded-full border-2 border-gold/40 bg-gold/[0.04] text-gold hover:bg-gold hover:text-black hover:border-gold font-bold uppercase tracking-widest text-[12px] transition-all duration-300 active:scale-[0.98]"
            >
              <Phone className="h-4 w-4 flex-shrink-0" />
              Call Now
            </a>
          </motion.div>
        </motion.div>
      </div>

    </section>
  );
}
