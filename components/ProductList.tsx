import React, { useState } from 'react';
import { Plus, Star } from 'lucide-react';
import { Cake } from '../types';
import { CATEGORIES } from '../constants';

interface Props {
  cakes: Cake[];
  onAddToCart: (cake: Cake) => void;
  onViewDetails: (cake: Cake) => void;
  highlightedId?: string;
}

export const ProductList: React.FC<Props> = ({ cakes, onAddToCart, onViewDetails, highlightedId }) => {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredCakes = activeCategory === 'all' 
    ? cakes 
    : cakes.filter(c => c.category === activeCategory);

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto bg-white" id="collections">
      <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
        <div>
          <span className="text-gold-500 font-bold tracking-widest text-sm uppercase mb-2 block">Our Menu</span>
          <h2 className="font-serif text-4xl md:text-5xl text-mocha-900 mb-4">Curated Selections</h2>
          <p className="text-mocha-600 max-w-md">Explore our handcrafted masterpieces from our kitchen in Juja.</p>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all border ${
                activeCategory === cat.id
                  ? 'bg-mocha-900 text-white border-mocha-900 shadow-md'
                  : 'bg-white text-mocha-600 border-mocha-100 hover:border-gold-400 hover:text-gold-600'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {filteredCakes.map((cake) => (
          <div 
            key={cake.id}
            className={`group relative bg-white rounded-3xl overflow-hidden border border-mocha-100 transition-all duration-300 hover:shadow-2xl hover:shadow-mocha-900/10 hover:-translate-y-1 cursor-pointer ${highlightedId === cake.id ? 'ring-2 ring-gold-400 ring-offset-4 ring-offset-white' : ''}`}
            onClick={() => onViewDetails(cake)}
          >
            {/* Image */}
            <div className="h-72 overflow-hidden relative bg-mocha-50">
              <img 
                src={cake.image} 
                alt={cake.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
                <Star size={12} className="text-gold-500 fill-gold-500" />
                <span className="text-xs font-bold text-mocha-900">{cake.rating}</span>
              </div>
            </div>

            {/* Content */}
            <div className="p-8">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-serif text-xl text-mocha-900 group-hover:text-gold-600 transition-colors font-semibold">{cake.name}</h3>
                <span className="text-gold-600 font-bold font-sans">KES {cake.price.toLocaleString()}</span>
              </div>
              <p className="text-sm text-mocha-600 mb-6 line-clamp-2 leading-relaxed">{cake.description}</p>
              
              <div className="flex items-center justify-between border-t border-mocha-50 pt-4">
                <div className="flex -space-x-2">
                  {/* Ingredient bubbles */}
                  {cake.ingredients.slice(0, 3).map((ing, i) => (
                    <div key={i} className="w-8 h-8 rounded-full bg-mocha-50 border border-white flex items-center justify-center text-[10px] text-mocha-800 font-medium" title={ing}>
                      {ing[0]}
                    </div>
                  ))}
                </div>
                
                <button 
                  onClick={(e) => {
                    e.stopPropagation(); // Prevent opening details when clicking add
                    onAddToCart(cake);
                  }}
                  className="w-10 h-10 rounded-full bg-mocha-900 text-white flex items-center justify-center hover:bg-gold-500 transition-colors shadow-md"
                >
                  <Plus size={20} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};