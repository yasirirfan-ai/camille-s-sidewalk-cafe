
import React from 'react';
import { Award, Clock, Heart, Users } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-[#fdfaf6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80"
              alt="Camille's Sidewalk Cafe Exterior"
              className="rounded-2xl shadow-2xl z-10 relative"
            />
            <div className="absolute -bottom-8 -right-8 bg-amber-800 text-white p-8 rounded-2xl hidden md:block shadow-xl">
              <p className="text-4xl font-bold mb-1">30+</p>
              <p className="text-amber-200 uppercase tracking-widest text-sm">Years of History</p>
            </div>
          </div>

          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              A Mobile Tradition <br />
              <span className="text-amber-700">Since 1994</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              For over three decades, Camille's Sidewalk Cafe (and our catering family, Clark's Kitchen)
              has been a staple in Mobile, Alabama. We believe in fresh ingredients,
              vibrant flavors, and creating a space where neighbors can "Eat, Relax, and Enjoy."
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="flex gap-4">
                <div className="bg-amber-100 p-3 rounded-lg h-fit text-amber-700">
                  <Heart size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Made with Love</h3>
                  <p className="text-gray-600 text-sm">Every wrap and smoothie is prepared fresh to order.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-amber-100 p-3 rounded-lg h-fit text-amber-700">
                  <Users size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Community First</h3>
                  <p className="text-gray-600 text-sm">Proudly serving West Hill and the greater Mobile area.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-amber-100 p-3 rounded-lg h-fit text-amber-700">
                  <Award size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">30 Years</h3>
                  <p className="text-gray-600 text-sm">Decades of culinary expertise in every bite.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-amber-100 p-3 rounded-lg h-fit text-amber-700">
                  <Clock size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Catering</h3>
                  <p className="text-gray-600 text-sm">Visit Clark's Kitchen for your next big event.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
