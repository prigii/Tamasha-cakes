import React from 'react';
import { Send } from 'lucide-react';

export const Newsletter: React.FC = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
        {/* Decor */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-gold-100 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 opacity-50"></div>
      
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <h2 className="font-serif text-4xl md:text-5xl text-mocha-900 mb-6">Join the Tamasha Family</h2>
        <p className="text-mocha-600 mb-10 max-w-lg mx-auto">
          Sign up for our newsletter to receive exclusive offers, early access to new flavors, and baking tips from our chefs.
        </p>

        <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
          <input 
            type="email" 
            placeholder="Enter your email address" 
            className="flex-1 px-6 py-4 rounded-full bg-mocha-50 border border-mocha-100 text-mocha-900 placeholder-mocha-400 focus:outline-none focus:ring-2 focus:ring-gold-400"
          />
          <button className="px-8 py-4 bg-mocha-900 hover:bg-gold-500 text-white rounded-full font-bold transition-colors flex items-center justify-center gap-2 shadow-lg">
            Subscribe
            <Send size={18} />
          </button>
        </form>
        <p className="text-xs text-mocha-400 mt-4">We promise not to spam. Unsubscribe at any time.</p>
      </div>
    </section>
  );
};