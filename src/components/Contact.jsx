import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, MessageCircle, Clock } from 'lucide-react';

export default function Contact() {
  const contactDetails = [
    {
      icon: <MapPin className="h-5 w-5 text-gold" />,
      label: "Showroom Address",
      value: "Gondra, Vadodara Highway, Godhra, Gujarat, India",
      action: {
        type: "link",
        label: "Get Directions",
        url: "https://maps.google.com/?q=Gondra,+Vadodara+Highway,+Godhra"
      }
    },
    {
      icon: <Phone className="h-5 w-5 text-gold" />,
      label: "Contact Numbers",
      value: "+91 79906 17281 / +91 96620 50471",
      action: {
        type: "tel",
        label: "Call Showroom",
        url: "tel:+917990617281"
      }
    },
    {
      icon: <MessageCircle className="h-5 w-5 text-gold" />,
      label: "Online Support",
      value: "Message our advisors directly on WhatsApp.",
      action: {
        type: "whatsapp",
        label: "Message on WhatsApp",
        url: "https://wa.me/917990617281"
      }
    },
    {
      icon: <Clock className="h-5 w-5 text-gold" />,
      label: "Business Hours",
      value: "Mon - Sat: 9:00 AM - 7:30 PM \nSunday: Closed",
      action: null
    }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  };

  return (
    <section id="contact" className="relative py-16 sm:py-24 lg:py-32 px-5 sm:px-12 lg:px-20 overflow-hidden bg-black/40">
      
      {/* Background glow highlights */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none">
        <div className="absolute bottom-[10%] left-[10%] w-[500px] h-[500px] bg-gold/[0.01] rounded-full filter blur-[150px]"></div>
      </div>

      <div className="max-w-7xl mx-auto z-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          
          {/* Left Column: Contact details */}
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-4">
              <span className="text-[9px] font-semibold uppercase tracking-[0.35em] text-gold block">
                Connect With Us
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-semibold uppercase tracking-[0.06em] text-white leading-tight">
                VISIT THE SHOWROOM
              </h2>
              <p className="text-gray-300 font-light text-sm tracking-wide leading-relaxed">
                Experience the BELI lineup in person, consult with our specialists, or procure certified spare parts.
              </p>
            </div>

            {/* List */}
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="space-y-4"
            >
              {contactDetails.map((detail, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="glass-card rounded-2xl p-5 flex items-start space-x-4 relative group"
                >
                  <div className="p-2.5 rounded-lg bg-gold/5 border border-gold/15 flex items-center justify-center text-gold shadow-md shadow-gold/5 group-hover:border-gold/30 group-hover:bg-gold/10 transition-colors duration-300 mt-0.5">
                    {detail.icon}
                  </div>
                  <div className="flex-grow space-y-1.5">
                    <h4 className="text-[9px] font-semibold uppercase tracking-[0.15em] text-gold">{detail.label}</h4>
                    <p className="text-gray-300 font-light text-xs sm:text-sm leading-relaxed whitespace-pre-line">
                      {detail.value}
                    </p>
                    {detail.action && (
                      <div className="pt-1">
                        <a 
                          href={detail.action.url}
                          target={detail.action.type !== 'tel' ? '_blank' : undefined}
                          rel={detail.action.type !== 'tel' ? 'noopener noreferrer' : undefined}
                          className="inline-flex items-center space-x-1.5 text-gold hover:text-white font-semibold text-[9px] uppercase tracking-wider transition-colors duration-300 border-b border-gold/30 hover:border-white pb-0.5"
                        >
                          <span>{detail.action.label}</span>
                        </a>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Google Maps (Satellite Mode Inverted) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="lg:col-span-7 h-[280px] sm:h-[380px] lg:h-[450px] w-full rounded-2xl overflow-hidden border border-white/5 shadow-2xl relative select-none"
          >
            {/* Ambient decorative border highlights */}
            <div className="absolute inset-0 border border-gold/10 rounded-2xl pointer-events-none z-10"></div>
            
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117565.43329061405!2d73.54117865207085!3d22.76834015099307!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3960ef093a388fbf%3A0xe54fb72cd5bdfdfa!2sGodhra%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1700000000000" 
              className="w-full h-full border-0 dark-map-iframe z-0" 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="BELI Showroom Location Map"
            ></iframe>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
