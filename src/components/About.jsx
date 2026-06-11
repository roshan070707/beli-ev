import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Target, Eye } from 'lucide-react';

export default function About() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' }
    }
  };

  return (
    <section id="about" className="relative py-16 sm:py-24 lg:py-32 px-5 sm:px-12 lg:px-20 overflow-hidden bg-black/40">
      
      {/* Background ambient accents */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none">
        <div className="absolute top-[40%] left-[20%] w-[500px] h-[500px] bg-gold/[0.02] rounded-full filter blur-[120px]"></div>
      </div>

      <div className="max-w-7xl mx-auto z-10 relative">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start"
        >
          
          {/* Left Side: Brand Profile */}
          <div className="lg:col-span-5 space-y-6">
            <motion.span 
              variants={itemVariants}
              className="text-[9px] font-semibold uppercase tracking-[0.35em] text-gold"
            >
              Who We Are
            </motion.span>
            <motion.h2 
              variants={itemVariants}
              className="text-2xl sm:text-3xl sm:text-4xl font-display font-semibold uppercase tracking-[0.06em] text-white leading-tight"
            >
              REDEFINING <br />
              ELECTRIC COMMUTES
            </motion.h2>
            <motion.div 
              variants={itemVariants}
              className="h-[1px] w-16 bg-gradient-to-r from-gold to-yellow-600 rounded-full"
            />
            <motion.p 
              variants={itemVariants}
              className="text-gray-300 font-light text-sm tracking-wide leading-relaxed"
            >
              BELI Electric Vehicles is a premier EV brand dedicated to driving the future of clean, sustainable mobility. 
              By merging exceptional automotive craftsmanship with cutting-edge clean-energy technology, we deliver an elite 
              two-wheeler ownership experience that is clean, quiet, and exceptionally powerful.
            </motion.p>
          </div>

          {/* Right Side: Mission & Vision */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-8">
            
            {/* Mission Card */}
            <motion.div 
              variants={itemVariants}
              className="glass-card rounded-2xl p-8 space-y-5 transition-all duration-300 relative group overflow-hidden"
            >
              <div className="absolute -inset-[1px] bg-gradient-to-r from-gold/0 via-gold/10 to-gold/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none"></div>
              <div className="h-12 w-12 rounded-xl bg-gold/5 border border-gold/15 flex items-center justify-center text-gold shadow-lg shadow-gold/5 group-hover:border-gold/30 group-hover:bg-gold/10 transition-colors duration-300">
                <Target className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-semibold text-white uppercase tracking-widest group-hover:text-gold transition-colors duration-300">
                Our Mission
              </h3>
              <p className="text-gray-400 font-light text-xs sm:text-sm leading-relaxed">
                To accelerate the adoption of zero-emission transit by manufacturing high-performance electric vehicles and 
                maintaining an uncompromising standard of after-sales spare parts support and maintenance care.
              </p>
            </motion.div>

            {/* Vision Card */}
            <motion.div 
              variants={itemVariants}
              className="glass-card rounded-2xl p-8 space-y-5 transition-all duration-300 relative group overflow-hidden"
            >
              <div className="absolute -inset-[1px] bg-gradient-to-r from-gold/0 via-gold/10 to-gold/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none"></div>
              <div className="h-12 w-12 rounded-xl bg-gold/5 border border-gold/15 flex items-center justify-center text-gold shadow-lg shadow-gold/5 group-hover:border-gold/30 group-hover:bg-gold/10 transition-colors duration-300">
                <Eye className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-semibold text-white uppercase tracking-widest group-hover:text-gold transition-colors duration-300">
                Our Vision
              </h3>
              <p className="text-gray-400 font-light text-sm leading-relaxed">
                To build an eco-friendly grid where premium electric mobility is the benchmark for premium transportation, 
                establishing BELI as the gold standard for luxury EV service, genuine spare parts, and ultimate user trust.
              </p>
            </motion.div>

          </div>

        </motion.div>
      </div>
    </section>
  );
}
