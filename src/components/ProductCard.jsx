import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Battery, Zap, RotateCcw, Shield, ArrowRight } from 'lucide-react';

export default function ProductCard({ vehicle }) {
  const {
    name = 'BELI Electric Scooter',
    image = '',
    range = '',
    controller = '',
    motor = '',
    frontBrake = '',
    rearBrake = '',
    suspension = '',
    reverseMode = false,
    usb = false,
    antiTheft = false,
  } = vehicle || {};

  const whatsappLink = `https://wa.me/917990617281?text=${encodeURIComponent(
    `Hello, I would like information about the ${name}.`
  )}`;

  const features = [
    { icon: <Zap className="h-3.5 w-3.5" />, label: 'Brushless DC Motor' },
    { icon: <Battery className="h-3.5 w-3.5" />, label: 'Hydraulic Suspension' },
    { icon: <RotateCcw className="h-3.5 w-3.5" />, label: 'Reverse Mode' },
    { icon: <Shield className="h-3.5 w-3.5" />, label: 'Anti Theft' },
  ];

  return (
    <div className="group relative flex flex-col rounded-2xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-sm overflow-hidden transition-all duration-500 hover:border-gold/25 hover:-translate-y-1.5 hover:shadow-[0_20px_60px_rgba(0,0,0,0.6),0_0_40px_rgba(255,215,0,0.04)]">

      {/* Gold border glow on hover */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-gold/[0.06] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-10" />

      {/* Image Area */}
      <div className="relative overflow-hidden bg-[#0a0a0a] aspect-[16/10]">

        {/* Gold radial glow behind scooter */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[260px] h-[260px] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,215,0,0.08)_0%,transparent_70%)]" />
        </div>

        {image ? (
          <img
            src={image}
            alt={name}
            loading="lazy"
            className="w-full h-full object-contain p-4 select-none pointer-events-none transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Zap className="h-12 w-12 text-gold/30" />
          </div>
        )}

        {/* Range Badge */}
        {range && (
          <div className="absolute top-4 left-4 flex items-center space-x-1.5 bg-black/80 backdrop-blur-md border border-gold/20 text-gold px-3 py-1 rounded-full select-none">
            <Battery className="h-3 w-3" />
            <span className="text-[10px] font-bold tracking-widest uppercase">{range}</span>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-col flex-grow p-6 space-y-5">

        {/* Vehicle Name */}
        <div className="space-y-1">
          <h3 className="text-xl font-display font-extrabold text-white tracking-tight group-hover:text-gold transition-colors duration-300">
            {name}
          </h3>
          <p className="text-[11px] text-gray-500 font-medium uppercase tracking-widest">
            BELI Electric Vehicles
          </p>
        </div>

        {/* Specs Row */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-2 py-4 border-t border-b border-white/[0.05] text-[11px]">
          <div className="flex items-center justify-between">
            <span className="text-gray-500 uppercase tracking-wider">Controller</span>
            <span className="text-gray-300 font-semibold text-right">{controller}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-500 uppercase tracking-wider">Front</span>
            <span className="text-gray-300 font-semibold">{frontBrake}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-500 uppercase tracking-wider">Motor</span>
            <span className="text-gray-300 font-semibold">BLDC</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-500 uppercase tracking-wider">Rear</span>
            <span className="text-gray-300 font-semibold">{rearBrake}</span>
          </div>
        </div>

        {/* Feature Highlights */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-2">
          {features.map((f, i) => (
            <div key={i} className="flex items-center space-x-2">
              <span className="text-gold">{f.icon}</span>
              <span className="text-[11px] text-gray-400 font-medium tracking-wide">
                {f.label}
              </span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="pt-1">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full h-11 flex items-center justify-center gap-2 rounded-xl border border-gold text-gold bg-gold/5 hover:bg-gold hover:text-black font-bold uppercase tracking-wider text-[11px] transition-all duration-300 group/btn"
          >
            <MessageCircle className="h-4 w-4 transition-transform duration-300 group-hover/btn:scale-110" />
            <span>Enquire on WhatsApp</span>
          </a>
        </div>

      </div>
    </div>
  );
}
