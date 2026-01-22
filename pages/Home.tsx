import React, { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Star, Shield, Zap, Droplets, MapPin, Phone, Instagram, ChevronLeft, ChevronRight } from 'lucide-react';
import { MOCK_SERVICES } from '../types';

const GALLERY_IMAGES = [
  "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?q=80&w=600&auto=format&fit=crop", // Dark sleek car
  "https://images.unsplash.com/photo-1507136566006-cfc505b114fc?q=80&w=600&auto=format&fit=crop", // Polishing
  "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=600&auto=format&fit=crop", // Sports car
  "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=600&auto=format&fit=crop",  // Detail shot
  // Duplicates to demonstrate scrolling on larger screens
  "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1507136566006-cfc505b114fc?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=600&auto=format&fit=crop"
];

export const Home: React.FC = () => {
  const location = useLocation();
  const galleryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check if we need to scroll to a section on mount
    if (location.state && location.state.scrollTo) {
      if (location.state.scrollTo === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const element = document.getElementById(location.state.scrollTo);
        if (element) {
          // A small delay ensures the layout is fully rendered before scrolling
          setTimeout(() => {
            element.scrollIntoView({ behavior: 'smooth' });
          }, 100);
        }
      }
    } else {
        // Scroll to top by default when visiting home without specific scroll target
        window.scrollTo(0, 0);
    }
  }, [location]);

  const scrollGallery = (direction: 'left' | 'right') => {
    if (galleryRef.current) {
      const { current } = galleryRef;
      // Get width of first item + gap (16px from gap-4) to scroll one item at a time
      const itemWidth = current.children[0]?.clientWidth || 300;
      const gap = 16;
      const scrollAmount = itemWidth + gap;
      
      if (direction === 'left') {
        // If near start, loop to end
        if (current.scrollLeft <= 10) { 
             current.scrollTo({ left: current.scrollWidth, behavior: 'smooth' });
        } else {
             current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        }
      } else {
        // If near end, loop to start
        const maxScroll = current.scrollWidth - current.clientWidth;
        if (current.scrollLeft >= maxScroll - 10) {
            current.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
            current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
      }
    }
  };

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      {/* md:h-[50vh] reduces height on tablet (was 65vh) to crop top of image and move content up. */}
      <div id="home" className="relative h-screen md:h-[50vh] lg:h-screen w-full overflow-hidden flex items-center">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=80&w=1920&auto=format&fit=crop" 
            alt="Supercar" 
            className="w-full h-full object-cover object-[70%] md:object-[center_75%] lg:object-center"
          />
          {/* Dark overlay for better text readability */}
          <div className="absolute inset-0 bg-black/50"></div>
          {/* Gradient to blend with the next section and darken the top for navbar */}
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-black/70"></div>
        </div>
        
        {/* Main Content Container - Adjusted padding for Tablet/Mobile */}
        {/* Reduced pt to md:pt-24 to accommodate shorter height. Increased pb to md:pb-12 to lift content up. */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full h-full flex flex-col justify-end lg:justify-center pb-16 pt-32 md:pt-24 md:pb-12 lg:py-0">
          
          {/* Flex Container for Hero Content - Tablet now uses Row layout (md:flex-row) to match desktop */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end w-full gap-8 md:gap-0">
            {/* Left Column: Text & CTA */}
            <div className="max-w-2xl w-full z-10">
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-tight uppercase leading-[0.9] mb-4 md:mb-6 drop-shadow-2xl">
                The Detailing <span className="text-brand-red block md:inline">Studio</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-200 mb-8 border-l-4 border-brand-red pl-4 drop-shadow-lg max-w-lg">
                Premium automotive care. Unrivaled excellence. <br className="hidden md:block"/>
                We restore your vehicle to showroom perfection.
              </p>
              
              {/* Buttons - Stack vertically on very small screens, row on mobile/desktop */}
              <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                <Link 
                  to="/booking" 
                  className="bg-brand-red hover:bg-red-700 text-center text-white px-8 py-4 rounded font-bold text-lg uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(211,47,47,0.4)] hover:shadow-[0_0_30px_rgba(211,47,47,0.6)]"
                >
                  Book Now
                </Link>
                <button 
                  onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                  className="backdrop-blur-md bg-white/10 border border-white/30 hover:bg-white/20 text-white px-8 py-4 rounded font-bold text-lg uppercase tracking-wider transition-all"
                >
                  Explore Services
                </button>
              </div>
            </div>

            {/* Right Column (Bottom on Mobile/Tablet): Contact & Socials */}
            {/* md:items-end -> md:items-center to align social icons with the center of the phone button on tablet/desktop */}
            <div className="w-full md:w-auto flex flex-col items-start md:items-center gap-4 animate-fade-in z-20 mt-4 md:mt-0">
                
                {/* Unified Phone Button (Pill Style) for all views */}
                {/* Added whitespace-nowrap to prevent wrapping, and md:px-8 for wider button on tablet */}
                <a href="tel:+01116557733" className="flex w-full md:w-auto items-center justify-center md:justify-start gap-2 bg-black/40 backdrop-blur-md border border-white/20 hover:bg-brand-red hover:border-brand-red text-white px-5 md:px-8 py-3 rounded-full font-bold transition-all group shadow-lg">
                    <Phone size={18} className="text-brand-red group-hover:text-white transition-colors" />
                    <span className="tracking-wide whitespace-nowrap">+011 1655 7733</span>
                </a>

                {/* Social Icons Row - Centered on mobile, centered relative to phone button on tablet/desktop */}
                {/* Increased gap from 3 to 6 for tablet/desktop */}
                <div className="flex gap-3 md:gap-6 w-full md:w-auto justify-center">
                    {/* WhatsApp */}
                    <a href="#" className="w-12 h-12 flex items-center justify-center bg-black/40 backdrop-blur-md border border-white/20 rounded-full text-white hover:bg-[#25D366] hover:border-[#25D366] transition-all shadow-lg group">
                        <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="group-hover:fill-current group-hover:stroke-none">
                            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                        </svg>
                    </a>
                    {/* Instagram */}
                    <a href="#" className="w-12 h-12 flex items-center justify-center bg-black/40 backdrop-blur-md border border-white/20 rounded-full text-white hover:bg-[#E1306C] hover:border-[#E1306C] transition-all shadow-lg">
                        <Instagram size={24} />
                    </a>
                    {/* TikTok */}
                    <a href="#" className="w-12 h-12 flex items-center justify-center bg-black/40 backdrop-blur-md border border-white/20 rounded-full text-white hover:bg-black hover:border-white/50 transition-all shadow-lg group">
                       <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" className="text-white">
                            <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                        </svg>
                    </a>
                </div>
            </div>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <section id="services" className="py-24 bg-neutral-950 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-brand-gold uppercase tracking-widest mb-2">Our Expertise</h2>
            <h3 className="text-4xl font-extrabold text-white uppercase">Services We Offer</h3>
            <div className="w-24 h-1 bg-brand-red mx-auto mt-4"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {MOCK_SERVICES.slice(0, 6).map((service, idx) => (
              <div key={service.id} className="group bg-neutral-900 border border-white/5 hover:border-brand-red/50 p-8 rounded-xl transition-all hover:transform hover:-translate-y-2">
                <div className="w-14 h-14 bg-white/5 rounded-lg flex items-center justify-center mb-6 text-brand-red group-hover:bg-brand-red group-hover:text-white transition-colors">
                  {idx === 0 ? <Droplets size={28} /> : idx === 1 ? <Shield size={28} /> : <Zap size={28} />}
                </div>
                <h4 className="text-xl font-bold text-white mb-3">{service.name}</h4>
                <p className="text-gray-400 mb-6">{service.description}</p>
                <div className="flex justify-between items-center border-t border-white/10 pt-4">
                  <span className="text-brand-red font-bold text-lg">EGP {service.price}</span>
                  <span className="text-xs text-gray-500 uppercase tracking-wider">{service.duration}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 bg-black scroll-mt-20">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-brand-gold uppercase tracking-widest mb-2">Gallery</h2>
              <h3 className="text-4xl font-extrabold text-white uppercase">Our Work</h3>
            </div>
            {/* Controls */}
            <div className="flex gap-2">
               <button 
                 onClick={() => scrollGallery('left')}
                 className="w-10 h-10 border border-white/20 rounded flex items-center justify-center text-white hover:bg-brand-red hover:border-brand-red transition"
                 aria-label="Previous image"
               >
                 <ChevronLeft size={20} />
               </button>
               <button 
                 onClick={() => scrollGallery('right')}
                 className="w-10 h-10 border border-white/20 rounded flex items-center justify-center text-white hover:bg-brand-red hover:border-brand-red transition"
                 aria-label="Next image"
               >
                 <ChevronRight size={20} />
               </button>
            </div>
          </div>

          <div 
            ref={galleryRef}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 scroll-smooth"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {GALLERY_IMAGES.map((src, i) => (
              <div 
                key={i} 
                className="w-72 md:w-80 flex-shrink-0 snap-start relative aspect-square overflow-hidden rounded-xl group border border-white/10"
              >
                <img 
                  src={src} 
                  alt="Gallery Item" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <p className="text-white font-bold uppercase tracking-widest border border-white px-4 py-2">View Project</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location Map Section */}
      <section id="location" className="py-24 bg-neutral-900">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
               <h2 className="text-3xl font-bold text-brand-gold uppercase tracking-widest mb-2">Visit Us</h2>
               <h3 className="text-4xl font-extrabold text-white uppercase">Our Location</h3>
               <div className="w-24 h-1 bg-brand-red mx-auto mt-4"></div>
            </div>
            <div className="w-full h-[500px] rounded-xl overflow-hidden border border-white/10 shadow-2xl relative group">
                <iframe 
                    width="100%" 
                    height="100%" 
                    frameBorder="0" 
                    scrolling="no" 
                    marginHeight={0} 
                    marginWidth={0} 
                    title="The Detailing Studio Location"
                    src="https://maps.google.com/maps?q=30.0076214,31.4395357&hl=en&z=15&output=embed"
                    className="filter grayscale group-hover:grayscale-0 transition-all duration-700"
                >
                </iframe>
                <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-md p-5 rounded-lg border border-white/10 max-w-xs shadow-xl">
                    <p className="text-white font-bold text-lg mb-1">The Detailing Studio</p>
                    <p className="text-gray-400 text-sm flex items-start gap-2 mb-3">
                        <MapPin size={16} className="text-brand-red flex-shrink-0 mt-0.5" />
                        P1-Clinico-New Cairo
                    </p>
                    <a 
                        href="https://maps.app.goo.gl/eFZBhVJqF18H53pGA" 
                        target="_blank" 
                        rel="noreferrer" 
                        className="flex items-center justify-center w-full bg-brand-red text-white py-2 rounded text-xs font-bold uppercase tracking-wider hover:bg-red-700 transition"
                    >
                        Get Directions
                    </a>
                </div>
            </div>
         </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-black">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="flex justify-center gap-2 mb-6">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} className="text-brand-gold w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 fill-current" />
            ))}
          </div>
          <p className="text-2xl md:text-3xl text-gray-200 font-light italic leading-relaxed mb-8">
            "I've never seen my car look this good since I drove it off the lot. The attention to detail is simply unmatched in Cairo. Highly recommended!"
          </p>
          <div>
            <h5 className="text-white font-bold uppercase tracking-wider">Ahmed Hassan</h5>
            <p className="text-brand-red text-sm">Owner, Porsche 911</p>
          </div>
        </div>
      </section>

      {/* CTA Footer-ish */}
      <section className="py-20 bg-gradient-to-r from-brand-red to-red-800 text-center">
        <h2 className="text-4xl font-bold text-white uppercase mb-6">Ready to transform your vehicle?</h2>
        <Link 
          to="/booking" 
          className="inline-block bg-black text-white px-10 py-4 rounded font-bold uppercase tracking-widest hover:bg-neutral-900 transition-colors shadow-2xl"
        >
          Schedule Appointment
        </Link>
      </section>
    </div>
  );
};