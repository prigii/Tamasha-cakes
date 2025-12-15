import React from 'react';
import { ArrowRight, Star } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <div className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-mocha-50">
      
      {/* Background with Gradient Overlay */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center"></div>
        {/* Lighter, warmer gradient for the new theme */}
        <div className="absolute inset-0 bg-gradient-to-r from-mocha-900/80 via-mocha-900/40 to-transparent"></div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center pt-20">
        
        <div className="text-left">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-8 backdrop-blur-md shadow-sm">
            <Star size={14} className="text-gold-400 fill-gold-400" />
            <span className="text-gold-100 text-xs font-bold tracking-widest uppercase">Voted Best in Juja 2025</span>
          </div>
          
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-white mb-6 leading-tight drop-shadow-sm">
            Taste the <br />
            <span className="text-gold-400">Sweet Life</span>
          </h1>
          
          <p className="text-mocha-50 text-lg md:text-xl max-w-lg mb-10 font-light leading-relaxed">
            From the heart of Juja to your table. Handcrafted luxury cakes that blend Kenyan heritage with world-class pastry artistry.
          </p>

          <div className="flex flex-col sm:flex-row items-start gap-4">
            <button onClick={() => document.getElementById('collections')?.scrollIntoView({behavior: 'smooth'})} className="px-8 py-4 bg-gold-400 hover:bg-gold-500 text-white rounded-full font-semibold transition-all shadow-lg shadow-gold-400/30 transform hover:scale-105 flex items-center gap-2">
              Order Your Cake
              <ArrowRight size={18} />
            </button>
            <button className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm rounded-full font-medium transition-all border border-white/20">
              Wedding Consultations
            </button>
          </div>
        </div>

        {/* Hero Floating Card */}
        <div className="hidden md:block relative h-[500px]">
           {/* Decorative elements could go here, or just let the background image shine */}
        </div>
      </div>

      {/* Floating Info */}
      <div className="absolute bottom-10 right-10 md:right-20 hidden md:block animate-fade-in-up">
        <div className="glass-panel-dark p-6 rounded-2xl flex items-center gap-4 max-w-xs shadow-2xl border-none">
          <div className="text-gold-400">
             <Star size={32} fill="currentColor" />
          </div>
          <div>
            <p className="text-white font-serif italic text-lg">"The Black Forest is simply divine. Best in the city!"</p>
            <p className="text-gold-400 text-xs mt-2 uppercase tracking-wide">— Sarah K., Juja City Mall</p>
          </div>
        </div>
      </div>
    </div>
  );
};