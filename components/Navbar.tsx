import React, { useState, useEffect } from 'react';
import { ShoppingBag, Search, Menu, X } from 'lucide-react';
import { CartItem } from '../types';

interface NavbarProps {
  cart: CartItem[];
  onOpenCart: () => void;
  onHome: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ cart, onOpenCart, onHome }) => {
  const itemCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({behavior: 'smooth'});
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'py-2' : 'py-6'}`}>
        <div className={`mx-auto w-[95%] max-w-6xl rounded-full transition-all duration-300 ${scrolled ? 'glass-panel shadow-lg bg-white/90' : 'bg-transparent'}`}>
          <div className="px-6 py-3 flex items-center justify-between">
            
            {/* Logo */}
            <div className="flex items-center gap-2 cursor-pointer" onClick={onHome}>
              <div className="w-8 h-8 rounded-full bg-gold-400 flex items-center justify-center shadow-md">
                <span className="font-serif font-bold text-white text-lg">T</span>
              </div>
              <span className={`font-serif text-xl tracking-wide font-semibold ${scrolled ? 'text-mocha-900' : 'text-white md:text-mocha-900'}`}>
                Tamasha<span className="text-gold-400">.</span>
              </span>
            </div>

            {/* Desktop Links */}
            <div className={`hidden md:flex items-center gap-8 text-sm font-medium ${scrolled ? 'text-mocha-800' : 'text-mocha-900'}`}>
              <button onClick={onHome} className="hover:text-gold-500 transition-colors">Collections</button>
              <button onClick={() => scrollToSection('story')} className="hover:text-gold-500 transition-colors">Our Story</button>
              <button onClick={() => scrollToSection('contact')} className="hover:text-gold-500 transition-colors">Contact</button>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4">
              <button className={`p-2 hover:bg-gold-400/10 rounded-full transition-colors hidden sm:block ${scrolled ? 'text-mocha-900' : 'text-white md:text-mocha-900'}`}>
                <Search size={20} />
              </button>
              
              <button 
                onClick={onOpenCart}
                className={`relative p-2 hover:bg-gold-400/10 rounded-full transition-colors group ${scrolled ? 'text-mocha-900' : 'text-white md:text-mocha-900'}`}
              >
                <ShoppingBag size={20} className="group-hover:text-gold-500" />
                {itemCount > 0 && (
                  <span className="absolute top-0 right-0 w-4 h-4 bg-gold-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full shadow-sm">
                    {itemCount}
                  </span>
                )}
              </button>

              <button 
                onClick={() => setMobileMenuOpen(true)}
                className={`md:hidden p-2 hover:bg-gold-400/10 rounded-full transition-colors ${scrolled ? 'text-mocha-900' : 'text-white md:text-mocha-900'}`}
              >
                <Menu size={20} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[60] bg-mocha-900/95 backdrop-blur-md flex flex-col items-center justify-center animate-fade-in">
          <button 
            onClick={() => setMobileMenuOpen(false)}
            className="absolute top-8 right-8 text-white hover:text-gold-400"
          >
            <X size={32} />
          </button>
          
          <div className="flex flex-col items-center gap-8 text-2xl font-serif text-white">
            <button onClick={() => { onHome(); setMobileMenuOpen(false); }} className="hover:text-gold-400 transition-colors">Collections</button>
            <button onClick={() => scrollToSection('story')} className="hover:text-gold-400 transition-colors">Our Story</button>
            <button onClick={() => scrollToSection('contact')} className="hover:text-gold-400 transition-colors">Contact</button>
          </div>
        </div>
      )}
    </>
  );
};