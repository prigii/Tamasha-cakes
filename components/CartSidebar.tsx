import React from 'react';
import { X, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react';
import { CartItem } from '../types';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onCheckout: () => void;
}

export const CartSidebar: React.FC<Props> = ({ isOpen, onClose, cart, onUpdateQuantity, onCheckout }) => {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-mocha-900/60 backdrop-blur-sm z-50 transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed top-0 right-0 h-full w-full sm:w-[400px] bg-white shadow-2xl z-50 transform transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-6 border-b border-mocha-100 flex items-center justify-between bg-mocha-50">
            <h2 className="font-serif text-2xl text-mocha-900">Your Selection</h2>
            <button onClick={onClose} className="p-2 hover:bg-mocha-200 rounded-full text-mocha-500 hover:text-mocha-900 transition-colors">
              <X size={20} />
            </button>
          </div>

          {/* Items */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {cart.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center text-mocha-400 space-y-4">
                <ShoppingBag size={48} className="opacity-20" />
                <p>Your cart is empty.</p>
                <button onClick={onClose} className="text-gold-500 font-bold hover:underline">Start Shopping</button>
              </div>
            ) : (
              cart.map(item => (
                <div key={item.id} className="flex gap-4">
                  <div className="w-20 h-20 rounded-xl overflow-hidden bg-mocha-50 flex-shrink-0 border border-mocha-100">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-mocha-900 font-medium mb-1 line-clamp-1">{item.name}</h3>
                    <p className="text-gold-600 font-bold text-sm mb-3">KES {item.price.toLocaleString()}</p>
                    <div className="flex items-center gap-3">
                      <button 
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="w-6 h-6 rounded-full border border-mocha-200 flex items-center justify-center text-mocha-500 hover:border-gold-500 hover:text-gold-500 transition-colors"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="text-mocha-900 text-sm w-4 text-center font-medium">{item.quantity}</span>
                      <button 
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="w-6 h-6 rounded-full border border-mocha-200 flex items-center justify-center text-mocha-500 hover:border-gold-500 hover:text-gold-500 transition-colors"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {cart.length > 0 && (
            <div className="p-6 border-t border-mocha-100 bg-mocha-50">
              <div className="flex justify-between items-center mb-6">
                <span className="text-mocha-600">Subtotal</span>
                <span className="text-2xl font-serif text-mocha-900">KES {total.toLocaleString()}</span>
              </div>
              <button 
                onClick={onCheckout}
                className="w-full py-4 bg-mocha-900 hover:bg-gold-500 text-white font-bold rounded-xl transition-colors flex items-center justify-center gap-2 shadow-lg"
              >
                Proceed to Checkout
                <ArrowRight size={18} />
              </button>
              <p className="text-center text-xs text-mocha-400 mt-4">Shipping & taxes calculated at checkout</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};