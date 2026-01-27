
import React from 'react';
import { ExternalLink, Utensils } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const CateringBanner: React.FC = () => {
  return (
    <div className="bg-amber-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 bg-white/5 p-8 rounded-2xl border border-white/10 backdrop-blur-sm">
          <div className="flex items-center gap-6 text-white text-center md:text-left">
            <div className="bg-amber-500 p-4 rounded-full text-white shrink-0 hidden sm:block">
              <Utensils size={32} />
            </div>
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-2">Planning an Event?</h3>
              <p className="text-amber-100/80 text-lg">
                Our sister company, <span className="font-bold text-white">Clark's Kitchen Catering</span>, 
                has been Mobile's top choice for 30 years.
              </p>
            </div>
          </div>
          <a 
            href={BUSINESS_INFO.website}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-white text-amber-900 px-8 py-4 rounded-full font-bold hover:bg-amber-100 transition-all shadow-xl shrink-0"
          >
            Visit Catering Website
            <ExternalLink size={18} />
          </a>
        </div>
      </div>
    </div>
  );
};

export default CateringBanner;
