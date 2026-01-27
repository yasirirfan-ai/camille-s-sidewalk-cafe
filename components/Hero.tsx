
import React from 'react';
import { ChevronDown } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background with Overlay */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1920&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <span className="text-amber-400 font-semibold tracking-widest uppercase mb-4 block animate-fade-in">
          Established in 1994
        </span>
        <h1 className="text-5xl md:text-7xl lg:text-8xl text-white font-bold mb-6 leading-tight">
          Eat, Relax, <span className="text-amber-500 italic">Enjoy.</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-200 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
          Celebrating over 30 years of serving the Mobile community with fresh, delicious wraps, salads, and more.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#menu"
            className="bg-amber-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-amber-700 transition-all transform hover:scale-105 shadow-lg"
          >
            Explore Our Menu
          </a>
          <a
            href="#footer"
            className="bg-white text-gray-900 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg"
          >
            Find Us
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <a href="#about" className="text-white opacity-80 hover:opacity-100 transition-opacity">
          <ChevronDown size={36} />
        </a>
      </div>
    </section>
  );
};

export default Hero;
