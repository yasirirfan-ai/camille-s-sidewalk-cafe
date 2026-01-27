
import React from 'react';
import { Phone, MapPin, Globe, Clock, Facebook, Instagram, Twitter } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer" className="bg-gray-950 text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div>
            <div className="mb-6">
              <span className="text-3xl font-bold text-white block">Camille's</span>
              <span className="text-sm tracking-[0.2em] text-amber-500 uppercase">Sidewalk Cafe</span>
            </div>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Serving the West Hill neighborhood in Mobile since 1994. 
              Quality ingredients, friendly service, and a welcoming atmosphere.
            </p>
            <div className="flex gap-4">
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-amber-600 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-amber-600 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-amber-600 transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-amber-500">Find Us</h4>
            <ul className="space-y-4">
              <li className="flex gap-4 items-start text-gray-400 hover:text-white transition-colors cursor-pointer">
                <MapPin className="text-amber-500 shrink-0" size={20} />
                <span>{BUSINESS_INFO.address}</span>
              </li>
              <li className="flex gap-4 items-center text-gray-400 hover:text-white transition-colors cursor-pointer">
                <Phone className="text-amber-500 shrink-0" size={20} />
                <a href={`tel:${BUSINESS_INFO.phone.replace(/\D/g, '')}`}>{BUSINESS_INFO.phone}</a>
              </li>
              <li className="flex gap-4 items-center text-gray-400 hover:text-white transition-colors cursor-pointer">
                <Globe className="text-amber-500 shrink-0" size={20} />
                <a href={BUSINESS_INFO.website} target="_blank" rel="noopener noreferrer">clarkskitchencatering.com</a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-amber-500">Our Hours</h4>
            <ul className="space-y-3">
              {Object.entries(BUSINESS_INFO.hours).map(([day, time]) => (
                <li key={day} className="flex justify-between items-center text-gray-400 border-b border-white/10 pb-2">
                  <span className="font-medium">{day}</span>
                  <span className="text-sm">{time}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Places Near Mobile */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-amber-500">Service Area</h4>
            <div className="flex flex-wrap gap-2">
              {['Semmes', 'Eight Mile', 'Cottage Hill', 'Crichton', 'Tillmans Corner', 'Dawes', 'Plateau', 'Kushla', 'Pinto Island'].map((place) => (
                <span key={place} className="bg-white/5 px-3 py-1 rounded text-xs text-gray-400">
                  {place}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="w-full h-80 rounded-2xl overflow-hidden mb-12 shadow-2xl relative border border-white/10">
          <div className="absolute inset-0 bg-gray-900 flex items-center justify-center text-gray-500">
             {/* Note: This is a placeholder for a Google Map embed */}
             <div className="text-center p-8">
               <MapPin className="mx-auto mb-4 text-amber-700" size={48} />
               <p className="text-lg font-bold text-gray-300">Google Maps View</p>
               <p className="text-sm">5817 Old Shell Rd, Mobile, AL 36608</p>
               <a 
                 href="https://www.google.com/maps/dir//5817+Old+Shell+Rd,+Mobile,+AL+36608" 
                 target="_blank" 
                 className="mt-4 inline-block text-amber-500 hover:underline"
                >
                  Get Directions
                </a>
             </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm">
          <p>© {currentYear} Camille's Sidewalk Cafe. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
