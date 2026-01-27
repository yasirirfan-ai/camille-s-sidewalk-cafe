
import React, { useState } from 'react';
import { Star, MessageCircle, Quote } from 'lucide-react';
import { MOCK_REVIEWS } from '../constants';

const Reviews: React.FC = () => {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);

  const ratingDescriptions: { [key: number]: string } = {
    1: 'Disappointing',
    2: 'Not the worst...',
    3: 'About what I expected',
    4: 'Better than most',
    5: 'First-class'
  };

  return (
    <section id="reviews" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 opacity-5 pointer-events-none">
        <Quote size={400} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">What Neighbors Say</h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              We've been part of the Mobile landscape for 30 years. Our customers' smiles 
              and feedback are what keep us going every single day.
            </p>

            <div className="space-y-6">
              {MOCK_REVIEWS.map((review) => (
                <div key={review.id} className="bg-amber-50 p-6 rounded-2xl border-l-4 border-amber-600">
                  <div className="flex text-amber-500 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} fill={i < review.rating ? 'currentColor' : 'none'} />
                    ))}
                  </div>
                  <p className="text-gray-700 italic mb-4">"{review.comment}"</p>
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-bold text-gray-900">— {review.author}</span>
                    <span className="text-gray-500">{review.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#fdfaf6] p-8 md:p-12 rounded-3xl shadow-xl border border-amber-100">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Write a Review</h3>
              <p className="text-gray-600">Be the first to share your recent experience!</p>
            </div>

            <div className="mb-8">
              <div className="flex justify-center gap-2 mb-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    className="transition-transform hover:scale-125 focus:outline-none"
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    onClick={() => setRating(star)}
                  >
                    <Star
                      size={40}
                      className={
                        (hoverRating || rating) >= star 
                        ? 'text-amber-500 fill-amber-500' 
                        : 'text-gray-300'
                      }
                    />
                  </button>
                ))}
              </div>
              <p className="text-center text-amber-700 font-medium h-6">
                {ratingDescriptions[hoverRating || rating] || 'Click to Rate'}
              </p>
            </div>

            <form className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Your Name</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
                  placeholder="Enter your name"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Comment</label>
                <textarea 
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
                  placeholder="Tell us about your visit..."
                ></textarea>
              </div>
              <button 
                type="button" 
                className="w-full bg-amber-800 text-white py-4 rounded-lg font-bold hover:bg-amber-900 transition-colors shadow-lg"
              >
                Submit Review
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
