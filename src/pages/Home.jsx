import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FaWhatsapp, 
  FaPhoneAlt, 
  FaMapMarkerAlt, 
  FaChargingStation, 
  FaBatteryFull, 
  FaTools, 
  FaRupeeSign, 
  FaAward, 
  FaBolt 
} from 'react-icons/fa';
import ProductCard from '../components/ProductCard';
import scooterHeroImg from '../assets/scooter_hero.png';

export default function Home() {
  const whyBeli = [
    {
      icon: <FaBolt className="text-3xl text-gold" />,
      title: "Eco Friendly",
      desc: "Zero carbon emissions, contributing to a clean green ecosystem with sustainable daily commutes."
    },
    {
      icon: <FaBatteryFull className="text-3xl text-gold" />,
      title: "Long Battery Life",
      desc: "State-of-the-art Lithium-Ion batteries equipped with intelligent BMS for extended ranges."
    },
    {
      icon: <FaTools className="text-3xl text-gold" />,
      title: "Reliable Service",
      desc: "Expert technical mechanics and 100% genuine EV spare parts available in Godhra."
    },
    {
      icon: <FaRupeeSign className="text-3xl text-gold" />,
      title: "Low Running Cost",
      desc: "Minimal operational charges. Save up to 85% compared to rising petrol expenses."
    }
  ];

  const stats = [
    { value: "500+", label: "Happy Customers" },
    { value: "1000+", label: "Vehicles Sold" },
    { value: "5+", label: "Years Experience" },
    { value: "24/7", label: "Customer Support" }
  ];

  const gallery = [
    {
      url: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=800",
      title: "Beli Cruiser Design"
    },
    {
      url: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&q=80&w=800",
      title: "Powertrain Detailing"
    },
    {
      url: "https://images.unsplash.com/photo-1508962914676-134849a727f0?auto=format&fit=crop&q=80&w=800",
      title: "Advanced Dashboard"
    },
    {
      url: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=800",
      title: "Charging Grid"
    },
    {
      url: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&q=80&w=800",
      title: "High-End Wheel Detailing"
    }
  ];

  const featuredProducts = [
    {
      id: 1,
      name: "Beli E-Scooter Alpha",
      price: 125000,
      category: "Scooter",
      imageUrl: "",
      specs: {
        "Top Speed": "85 km/h",
        "Range": "85 km",
        "Battery": "2.8 kWh"
      }
    },
    {
      id: 2,
      name: "Beli E-Scooter Pro",
      price: 169900,
      category: "Scooter",
      imageUrl: "",
      specs: {
        "Top Speed": "95 km/h",
        "Range": "120 km",
        "Battery": "3.6 kWh"
      }
    },
    {
      id: 3,
      name: "Beli Cruiser Max",
      price: 210000,
      category: "Bike",
      imageUrl: "",
      specs: {
        "Top Speed": "110 km/h",
        "Range": "150 km",
        "Battery": "4.2 kWh"
      }
    }
  ];

  return (
    <div className="bg-[#080808] text-white min-h-screen">
      
      {/* 1. Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center px-4 md:px-8 lg:px-16 overflow-hidden bg-gradient-to-b from-[#080808] via-[#0D0D0D] to-[#080808] border-b border-gold/10 w-full">
        {/* Luxury Gold & Orange Radial Glows */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold/5 rounded-full blur-[150px] pointer-events-none select-none"></div>
        <div className="absolute right-10 top-1/3 w-[450px] h-[450px] bg-orange/5 rounded-full blur-[120px] pointer-events-none select-none"></div>

        <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10 py-16">
          {/* Left Column - Content */}
          <div className="lg:col-span-7 text-left space-y-8 flex flex-col items-start justify-center">
            {/* Small Badge */}
            <span className="inline-flex items-center space-x-2 px-4.5 py-2 rounded-full border border-gold/25 bg-gold/5 text-gold font-extrabold text-[10px] tracking-[0.25em] uppercase select-none shadow-lg shadow-gold/5 animate-fade-in">
              <span className="text-amber-400">⚡</span>
              <span>Beli Electric Vehicles</span>
            </span>
            
            {/* Main Title */}
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tight leading-[0.95] uppercase text-white animate-text-reveal">
              Your Ride, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-amber-400 to-yellow-500 filter drop-shadow-[0_0_15px_rgba(255,215,0,0.15)]">
                Our Service
              </span>
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg text-gray-400 font-medium max-w-xl tracking-wide leading-relaxed animate-fade-in-delayed">
              Premium Electric Vehicles & Genuine Spare Parts in Godhra
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto pt-2 animate-buttons-fade">
              <Link 
                to="/products"
                className="w-full sm:w-auto bg-gradient-to-r from-gold via-amber-400 to-yellow-500 hover:from-yellow-500 hover:to-gold text-dark font-black px-10 py-4 rounded-xl transition-all duration-300 shadow-xl shadow-gold/15 hover:shadow-gold/30 hover:scale-[1.03] active:scale-[0.98] text-center text-xs uppercase tracking-widest border border-gold/10"
              >
                Explore Vehicles
              </Link>
              <a 
                href="https://wa.me/917990617281"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-gradient-to-r from-emerald-600 to-green-500 hover:from-green-500 hover:to-emerald-600 text-white font-black px-10 py-4 rounded-xl flex items-center justify-center space-x-3.5 transition-all duration-300 shadow-xl shadow-green-950/20 hover:shadow-green-500/10 hover:scale-[1.03] active:scale-[0.98] text-xs uppercase tracking-widest border border-green-500/10"
              >
                <FaWhatsapp className="text-lg" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>

          {/* Right Column - Premium Scooter Showcase (floating centerpiece) */}
          <div className="lg:col-span-5 flex items-center justify-center relative select-none animate-float mt-8 lg:mt-0">
            {/* Soft gold halo backplate glow */}
            <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-gold/10 blur-[100px] -z-10 animate-pulse"></div>
            
            <img 
              src={scooterHeroImg} 
              alt="Premium Beli Electric Scooter" 
              className="w-full max-w-[420px] md:max-w-[480px] h-auto object-contain filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.85)] hover:scale-[1.02] transition-transform duration-500"
            />
          </div>
        </div>
      </section>

      {/* 2. Why Beli? Section */}
      <section className="py-24 px-4 max-w-7xl mx-auto border-b border-gold/10">
        <div className="text-center mb-16 space-y-4">
          <span className="text-[10px] font-black uppercase tracking-[0.25em] text-gold">Why Beli?</span>
          <h2 className="text-3xl md:text-5xl font-black uppercase text-white tracking-tight">
            Premium <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-yellow-500">EV Standards</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto text-sm">
            Experience engineered efficiency, battery robustness, and premier automotive care.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyBeli.map((item, idx) => (
            <div 
              key={idx}
              className="bg-[#121212]/50 backdrop-blur-md border border-gray-850 hover:border-gold/30 rounded-2xl p-6 flex flex-col items-start space-y-4 transition-all duration-300 hover:translate-y-[-4px] shadow-lg group"
            >
              <div className="p-3 bg-dark rounded-xl border border-gray-850 shadow-inner group-hover:border-gold/25 transition-all">
                {item.icon}
              </div>
              <h3 className="font-bold text-white tracking-wide text-lg group-hover:text-gold transition-colors">
                {item.title}
              </h3>
              <p className="text-gray-400 text-xs leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Featured Products Section */}
      <section className="py-24 px-4 max-w-7xl mx-auto border-b border-gold/10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div className="space-y-3">
            <span className="text-[10px] font-black uppercase tracking-[0.25em] text-gold">Showroom Catalog</span>
            <h2 className="text-3xl md:text-5xl font-black uppercase text-white tracking-tight">
              Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-yellow-500">Models</span>
            </h2>
            <p className="text-gray-400 text-sm">
              Handpicked premium electric two-wheelers for optimal city commute.
            </p>
          </div>
          <Link 
            to="/products"
            className="inline-flex items-center space-x-2 text-gold hover:text-yellow-500 font-extrabold transition-all duration-300 border-b border-gold/30 hover:border-gold text-xs uppercase tracking-widest pb-1"
          >
            <span>View All Products</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 4. Stats Ribbon */}
      <section className="py-20 bg-darkcard border-b border-gold/10 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-gold/5 rounded-full blur-[100px] pointer-events-none select-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 lg:grid-cols-4 gap-10 text-center relative z-10">
          {stats.map((stat, idx) => (
            <div key={idx} className="space-y-2 group">
              <div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gold to-amber-500 tracking-tight group-hover:scale-105 transition-transform duration-300">
                {stat.value}
              </div>
              <div className="text-xs font-bold text-gray-300 uppercase tracking-widest">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Masonry Gallery Showcase */}
      <section className="py-24 px-4 max-w-7xl mx-auto border-b border-gold/10">
        <div className="text-center mb-16 space-y-4">
          <span className="text-[10px] font-black uppercase tracking-[0.25em] text-gold">Showroom Experience</span>
          <h2 className="text-3xl md:text-5xl font-black uppercase text-white tracking-tight">
            Brand <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-yellow-500">Showcase</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto text-sm">
            Step inside Beli Electric Vehicles Godhra and see our luxury standards.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 max-w-6xl mx-auto">
          {/* Top row */}
          <div className="md:col-span-8 rounded-2xl overflow-hidden aspect-video relative group border border-gray-850 shadow-lg">
            <img src={gallery[0].url} alt={gallery[0].title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="text-sm font-bold tracking-widest text-gold uppercase">{gallery[0].title}</span>
            </div>
          </div>
          <div className="md:col-span-4 rounded-2xl overflow-hidden aspect-square md:aspect-auto relative group border border-gray-850 shadow-lg">
            <img src={gallery[1].url} alt={gallery[1].title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="text-sm font-bold tracking-widest text-gold uppercase">{gallery[1].title}</span>
            </div>
          </div>

          {/* Bottom row */}
          <div className="md:col-span-4 rounded-2xl overflow-hidden aspect-square md:aspect-auto relative group border border-gray-850 shadow-lg">
            <img src={gallery[2].url} alt={gallery[2].title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="text-sm font-bold tracking-widest text-gold uppercase">{gallery[2].title}</span>
            </div>
          </div>
          <div className="md:col-span-4 rounded-2xl overflow-hidden aspect-square md:aspect-auto relative group border border-gray-850 shadow-lg">
            <img src={gallery[3].url} alt={gallery[3].title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="text-sm font-bold tracking-widest text-gold uppercase">{gallery[3].title}</span>
            </div>
          </div>
          <div className="md:col-span-4 rounded-2xl overflow-hidden aspect-square md:aspect-auto relative group border border-gray-850 shadow-lg">
            <img src={gallery[4].url} alt={gallery[4].title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="text-sm font-bold tracking-widest text-gold uppercase">{gallery[4].title}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Split Contact & Dark Satellite Map */}
      <section className="py-24 bg-[#0A0A0A] w-full relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-orange/5 rounded-full blur-[100px] pointer-events-none select-none"></div>

        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10 relative">
          
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <span className="text-[10px] font-black uppercase tracking-[0.25em] text-gold">Get In Touch</span>
              <h2 className="text-3xl md:text-5xl font-black uppercase text-white tracking-tight">
                Visit our <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-yellow-500">Showroom</span>
              </h2>
              <p className="text-gray-400 text-sm">
                Connect with our advisors to schedule a test ride or get parts service logs.
              </p>
            </div>

            <div className="space-y-4">
              {/* Address */}
              <div className="flex items-start space-x-3.5 bg-darkcard border border-gray-850 p-4.5 rounded-2xl transition-all duration-300 hover:border-gold/25">
                <FaMapMarkerAlt className="text-gold text-xl mt-1 flex-shrink-0" />
                <div>
                  <h4 className="text-xs uppercase font-extrabold text-gray-400 tracking-wider">Location</h4>
                  <p className="text-sm font-semibold text-white leading-relaxed mt-1">
                    Gondra, Vadodara Highway, Godhra
                  </p>
                </div>
              </div>

              {/* Call Link */}
              <div className="flex items-start space-x-3.5 bg-darkcard border border-gray-850 p-4.5 rounded-2xl transition-all duration-300 hover:border-gold/25">
                <FaPhoneAlt className="text-gold text-lg mt-1 flex-shrink-0" />
                <div>
                  <h4 className="text-xs uppercase font-extrabold text-gray-400 tracking-wider">Contact Lines</h4>
                  <div className="mt-1 flex flex-col gap-1 text-sm font-semibold text-white">
                    <a href="tel:917990617281" className="hover:text-gold transition-colors">Call: 7990617281</a>
                    <a href="tel:919662050471" className="hover:text-gold transition-colors">Call: 9662050471</a>
                  </div>
                </div>
              </div>

              {/* WhatsApp Support Link */}
              <div className="flex items-start space-x-3.5 bg-darkcard border border-gray-850 p-4.5 rounded-2xl transition-all duration-300 hover:border-gold/25">
                <FaWhatsapp className="text-gold text-xl mt-1 flex-shrink-0" />
                <div>
                  <h4 className="text-xs uppercase font-extrabold text-gray-400 tracking-wider">Online Enquiries</h4>
                  <p className="text-sm font-semibold text-white mt-1">
                    <a href="https://wa.me/917990617281" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors flex items-center gap-1.5">
                      <span>Message on WhatsApp</span>
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Embedded Google Map (Dark Satellite Mode) */}
          <div className="lg:col-span-7 h-[420px] rounded-2xl overflow-hidden border border-gray-850 shadow-2xl relative select-none">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117565.43329061405!2d73.54117865207085!3d22.76834015099307!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3960ef093a388fbf%3A0xe54fb72cd5bdfdfa!2sGodhra%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1700000000000" 
              className="w-full h-full min-h-[350px] rounded-2xl border-0 dark-map-iframe" 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="BELI Showroom Location Map"
            ></iframe>
          </div>

        </div>
      </section>

    </div>
  );
}
