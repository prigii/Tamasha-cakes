import React from 'react';
import { X, Star, ShoppingBag, Plus } from 'lucide-react';
import { Cake } from '../types';

interface Props {
  cake: Cake;
  onClose: () => void;
  onAddToCart: (cake: Cake) => void;
}

export const ProductDetails: React.FC<Props> = ({ cake, onClose, onAddToCart }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-mocha-900/80 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative w-full max-w-4xl bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh] md:max-h-[800px] animate-fade-in-up">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white hover:text-mocha-900 transition-colors md:text-mocha-900 md:bg-white md:shadow-md"
        >
          <X size={20} />
        </button>

        {/* Image Section */}
        <div className="w-full md:w-1/2 h-64 md:h-auto relative">
          <img 
            src={cake.image} 
            alt={cake.name} 
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-4 left-4 flex gap-2">
            {cake.ingredients.map((ing, i) => (
              <span key={i} className="px-3 py-1 bg-black/50 backdrop-blur-md text-white text-xs rounded-full border border-white/20">
                {ing}
              </span>
            ))}
          </div>
        </div>

        {/* Details Section */}
        <div className="w-full md:w-1/2 p-8 overflow-y-auto bg-white">
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 bg-gold-100 text-gold-600 text-xs font-bold uppercase tracking-wider rounded-full">
                {cake.category}
              </span>
              <div className="flex items-center text-gold-500">
                <Star size={14} fill="currentColor" />
                <span className="text-sm font-bold ml-1 text-mocha-900">{cake.rating}</span>
                <span className="text-xs text-mocha-400 ml-1">({cake.reviews.length} reviews)</span>
              </div>
            </div>
            
            <h2 className="font-serif text-3xl text-mocha-900 mb-2">{cake.name}</h2>
            <p className="text-2xl font-serif text-gold-600">KES {cake.price.toLocaleString()}</p>
          </div>

          <p className="text-mocha-600 leading-relaxed mb-8">
            {cake.description}
          </p>

          <button 
            onClick={() => {
              onAddToCart(cake);
              onClose();
            }}
            className="w-full py-4 bg-mocha-900 hover:bg-gold-500 text-white font-bold rounded-xl transition-colors flex items-center justify-center gap-2 shadow-lg mb-10"
          >
            <ShoppingBag size={20} />
            Add to Cart
          </button>

          {/* Reviews Section */}
          <div className="border-t border-mocha-100 pt-8">
            <h3 className="font-serif text-xl text-mocha-900 mb-6">Customer Reviews</h3>
            
            {cake.reviews.length > 0 ? (
              <div className="space-y-6">
                {cake.reviews.map((review) => (
                  <div key={review.id} className="bg-mocha-50 p-4 rounded-2xl">
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-bold text-mocha-900 text-sm">{review.user}</span>
                      <span className="text-xs text-mocha-400">{review.date}</span>
                    </div>
                    <div className="flex text-gold-500 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={12} fill={i < review.rating ? "currentColor" : "none"} className={i >= review.rating ? "text-mocha-200" : ""} />
                      ))}
                    </div>
                    <p className="text-sm text-mocha-600 italic">"{review.comment}"</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-mocha-400 text-sm italic">No reviews yet. Be the first to taste!</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};