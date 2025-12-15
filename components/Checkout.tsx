import React, { useState } from 'react';
import { ArrowLeft, CreditCard, CheckCircle, Smartphone } from 'lucide-react';
import { CartItem, OrderDetails } from '../types';

interface Props {
  cart: CartItem[];
  onBack: () => void;
  onSuccess: () => void;
}

export const Checkout: React.FC<Props> = ({ cart, onBack, onSuccess }) => {
  const [formData, setFormData] = useState<OrderDetails>({
    name: '',
    phone: '',
    address: '',
    instructions: '',
    deliveryDate: ''
  });
  const [paymentMethod, setPaymentMethod] = useState<'mpesa' | 'card'>('mpesa');
  const [isProcessing, setIsProcessing] = useState(false);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate Formspree submission and Payment processing
    setTimeout(() => {
      setIsProcessing(false);
      onSuccess();
    }, 2000);
  };

  return (
    <div className="min-h-screen pt-24 px-6 pb-12 bg-white">
      <div className="max-w-4xl mx-auto">
        <button onClick={onBack} className="flex items-center gap-2 text-mocha-500 hover:text-mocha-900 mb-8 transition-colors">
          <ArrowLeft size={18} />
          Back to Shop
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Order Form */}
          <div>
            <h2 className="font-serif text-3xl text-mocha-900 mb-6">Delivery Details</h2>
            <form id="checkout-form" onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm text-mocha-600 mb-2 font-medium">Full Name</label>
                <input 
                  required
                  type="text" 
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-mocha-50 border border-mocha-200 rounded-xl px-4 py-3 text-mocha-900 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 focus:outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-sm text-mocha-600 mb-2 font-medium">Phone Number (M-Pesa)</label>
                <input 
                  required
                  type="tel" 
                  placeholder="07..."
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                  className="w-full bg-mocha-50 border border-mocha-200 rounded-xl px-4 py-3 text-mocha-900 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 focus:outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-sm text-mocha-600 mb-2 font-medium">Delivery Address</label>
                <textarea 
                  required
                  rows={3}
                  value={formData.address}
                  onChange={e => setFormData({...formData, address: e.target.value})}
                  className="w-full bg-mocha-50 border border-mocha-200 rounded-xl px-4 py-3 text-mocha-900 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 focus:outline-none transition-all"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                   <label className="block text-sm text-mocha-600 mb-2 font-medium">Date</label>
                   <input 
                    required
                    type="date"
                    value={formData.deliveryDate}
                    onChange={e => setFormData({...formData, deliveryDate: e.target.value})}
                    className="w-full bg-mocha-50 border border-mocha-200 rounded-xl px-4 py-3 text-mocha-900 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 focus:outline-none transition-all"
                   />
                </div>
              </div>

              {/* Payment Selector */}
              <div className="pt-6">
                <h3 className="font-serif text-xl text-mocha-900 mb-4">Payment Method</h3>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('mpesa')}
                    className={`p-4 rounded-xl border flex flex-col items-center gap-2 transition-all shadow-sm ${paymentMethod === 'mpesa' ? 'bg-green-50 border-green-500 text-mocha-900' : 'bg-mocha-50 border-mocha-100 text-mocha-400 hover:border-mocha-300'}`}
                  >
                    <Smartphone size={24} className={paymentMethod === 'mpesa' ? 'text-green-600' : 'text-gray-400'} />
                    <span className="font-medium">M-Pesa</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`p-4 rounded-xl border flex flex-col items-center gap-2 transition-all shadow-sm ${paymentMethod === 'card' ? 'bg-gold-50 border-gold-500 text-mocha-900' : 'bg-mocha-50 border-mocha-100 text-mocha-400 hover:border-mocha-300'}`}
                  >
                    <CreditCard size={24} className={paymentMethod === 'card' ? 'text-gold-500' : 'text-gray-400'} />
                    <span className="font-medium">Card</span>
                  </button>
                </div>
              </div>

              <button 
                type="submit" 
                disabled={isProcessing}
                className="w-full py-4 bg-gold-500 hover:bg-gold-600 text-white font-bold rounded-xl transition-all mt-8 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transform active:scale-95"
              >
                {isProcessing ? (
                  <span className="animate-pulse">Processing...</span>
                ) : (
                  `Pay KES ${total.toLocaleString()}`
                )}
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="bg-mocha-50 rounded-3xl p-8 h-fit border border-mocha-100 sticky top-24">
            <h3 className="font-serif text-xl text-mocha-900 mb-6">Order Summary</h3>
            <div className="space-y-4 mb-6">
              {cart.map(item => (
                <div key={item.id} className="flex justify-between items-start text-sm">
                  <div className="text-mocha-600">
                    <span className="text-mocha-900 font-medium">{item.name}</span> <span className="text-mocha-400">x{item.quantity}</span>
                  </div>
                  <div className="text-mocha-900 font-mono">
                    KES {(item.price * item.quantity).toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t border-mocha-200 pt-4 flex justify-between items-center">
              <span className="text-lg text-mocha-900">Total</span>
              <span className="text-2xl font-serif text-gold-600">KES {total.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};