
import React, { useState } from 'react';
import { MENU_ITEMS } from '../constants';
import { MenuItem } from '../types';

const Menu: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  
  const categories = ['All', 'Wraps', 'Sandwiches', 'Salads', 'Smoothies', 'Breakfast'];
  
  const filteredItems = activeCategory === 'All' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Fresh Menu</h2>
          <div className="w-24 h-1 bg-amber-600 mx-auto mb-8"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            From our signature wraps to refreshing smoothies, we have something for every craving. 
            Prepared fresh in Mobile every single day.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                activeCategory === cat 
                ? 'bg-amber-700 text-white shadow-lg' 
                : 'bg-amber-50 text-amber-800 hover:bg-amber-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div key={item.id} className="group bg-[#fdfaf6] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-amber-100">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-amber-800 font-bold shadow-md">
                  {item.price}
                </div>
                <div className="absolute bottom-4 left-4">
                  <span className="bg-amber-600 text-white text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                    {item.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.name}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {item.description}
                </p>
                <button className="text-amber-700 font-semibold text-sm hover:text-amber-800 flex items-center gap-1 transition-colors">
                  Add to order +
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <p className="text-gray-500 mb-4">* Prices and availability subject to change</p>
          <a 
            href="http://www.clarkskitchencatering.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-block border-2 border-amber-700 text-amber-700 px-8 py-3 rounded-full font-bold hover:bg-amber-700 hover:text-white transition-all"
          >
            Download Full PDF Menu
          </a>
        </div>
      </div>
    </section>
  );
};

export default Menu;
