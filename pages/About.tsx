import React from 'react';

export const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white uppercase mb-6">
            The Story Behind <span className="text-brand-red">TDS</span>
          </h1>
          <div className="w-20 h-1 bg-brand-gold mb-8"></div>
          <p className="text-gray-300 leading-relaxed mb-6">
            Founded in 2015, The Detailing Studio was born from a simple obsession: perfection. What started as a small garage operation has grown into Cairo's premier automotive care facility.
          </p>
          <p className="text-gray-300 leading-relaxed mb-6">
            We believe that every car tells a story, and our job is to make sure it shines. From classic restorations to modern ceramic coatings on supercars, we treat every vehicle with the same level of meticulous attention.
          </p>
          <div className="grid grid-cols-2 gap-6 mt-8">
            <div className="border-l-2 border-brand-red pl-4">
              <span className="block text-3xl font-bold text-white">8+</span>
              <span className="text-gray-500 text-sm uppercase">Years Experience</span>
            </div>
            <div className="border-l-2 border-brand-red pl-4">
              <span className="block text-3xl font-bold text-white">5k+</span>
              <span className="text-gray-500 text-sm uppercase">Cars Detailed</span>
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -inset-4 bg-brand-red/20 blur-xl rounded-full"></div>
          <img 
            src="https://images.unsplash.com/photo-1507136566006-cfc505b114fc?q=80&w=800&auto=format&fit=crop" 
            alt="Detailing Process" 
            className="relative w-full aspect-square md:aspect-[4/3] object-cover rounded-xl shadow-2xl border border-white/10"
          />
        </div>
      </div>
    </div>
  );
};