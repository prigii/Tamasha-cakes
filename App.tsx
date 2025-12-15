import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductList } from './components/ProductList';
import { ProductDetails } from './components/ProductDetails';
import { OurStory } from './components/OurStory';
import { Newsletter } from './components/Newsletter';
import { Footer } from './components/Footer';
import { CartSidebar } from './components/CartSidebar';
import { Checkout } from './components/Checkout';
import { CakeConcierge } from './components/CakeConcierge';
import { CAKES } from './constants';
import { CartItem, Cake, ViewState } from './types';
import { CheckCircle } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>(ViewState.HOME);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [highlightedCakeId, setHighlightedCakeId] = useState<string | undefined>(undefined);
  const [selectedProduct, setSelectedProduct] = useState<Cake | null>(null);

  const addToCart = (cake: Cake) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === cake.id);
      if (existing) {
        return prev.map(item => 
          item.id === cake.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...cake, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : item;
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  // AI Recommendation handler
  const handleAiSelection = (id: string) => {
    setHighlightedCakeId(id);
    const element = document.getElementById('collections');
    if (element) element.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => setHighlightedCakeId(undefined), 5000);
  };

  const handleCheckoutSuccess = () => {
    setCart([]);
    setView(ViewState.SUCCESS);
  };

  return (
    <div className="min-h-screen bg-white text-mocha-900 font-sans selection:bg-gold-400 selection:text-white">
      
      {view !== ViewState.SUCCESS && (
        <Navbar 
          cart={cart} 
          onOpenCart={() => setIsCartOpen(true)}
          onHome={() => setView(ViewState.HOME)}
        />
      )}

      {view === ViewState.HOME && (
        <>
          <Hero />
          <OurStory />
          <ProductList 
            cakes={CAKES} 
            onAddToCart={addToCart} 
            onViewDetails={(cake) => setSelectedProduct(cake)}
            highlightedId={highlightedCakeId}
          />
          <Newsletter />
          <Footer />
          <CakeConcierge cakes={CAKES} onSelectCake={handleAiSelection} />
        </>
      )}

      {/* Product Details Modal */}
      {selectedProduct && (
        <ProductDetails 
          cake={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={addToCart}
        />
      )}

      {view === ViewState.CHECKOUT && (
        <Checkout 
          cart={cart}
          onBack={() => setView(ViewState.HOME)}
          onSuccess={handleCheckoutSuccess}
        />
      )}

      {view === ViewState.SUCCESS && (
        <div className="h-screen flex items-center justify-center p-6 text-center bg-mocha-50">
          <div className="max-w-md w-full bg-white p-12 rounded-3xl flex flex-col items-center shadow-xl border border-mocha-100">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6 text-green-600">
              <CheckCircle size={40} />
            </div>
            <h2 className="font-serif text-3xl mb-4 text-mocha-900">Order Confirmed!</h2>
            <p className="text-mocha-600 mb-8">
              Asante sana for choosing Tamasha Cakes. We've sent a confirmation to your email. Your cake is being prepared with love.
            </p>
            <button 
              onClick={() => setView(ViewState.HOME)}
              className="px-8 py-3 bg-mocha-900 text-white font-bold rounded-full hover:bg-gold-500 transition-colors"
            >
              Back to Home
            </button>
          </div>
        </div>
      )}

      <CartSidebar 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cart={cart}
        onUpdateQuantity={updateQuantity}
        onCheckout={() => {
          setIsCartOpen(false);
          setView(ViewState.CHECKOUT);
        }}
      />
    </div>
  );
};

export default App;