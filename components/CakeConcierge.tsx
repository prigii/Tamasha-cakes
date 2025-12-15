import React, { useState } from 'react';
import { Sparkles, Send, Bot, X } from 'lucide-react';
import { getCakeRecommendation } from '../services/geminiService';
import { Cake } from '../types';

interface Props {
  cakes: Cake[];
  onSelectCake: (id: string) => void;
}

export const CakeConcierge: React.FC<Props> = ({ cakes, onSelectCake }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; text: string }[]>([
    { role: 'ai', text: 'Jambo! I am Tamasha, your personal cake concierge. Tell me about your occasion, budget, or favorite flavors!' }
  ]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    const userMsg = query;
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setQuery('');
    setLoading(true);

    const result = await getCakeRecommendation(userMsg, cakes);

    setMessages(prev => [...prev, { role: 'ai', text: result.recommendation }]);
    setLoading(false);

    if (result.cakeIds.length > 0) {
        onSelectCake(result.cakeIds[0]);
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 bg-mocha-900 text-white p-4 rounded-full shadow-lg shadow-mocha-900/30 hover:scale-110 transition-transform group hover:bg-gold-500"
      >
        <Sparkles className="animate-pulse" />
        <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-white text-mocha-900 px-3 py-1 rounded-lg text-sm font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-md">
          Ask AI Concierge
        </span>
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 w-80 md:w-96 glass-panel rounded-3xl overflow-hidden shadow-2xl flex flex-col border border-white/40">
      {/* Header */}
      <div className="bg-mocha-900 p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gold-500 flex items-center justify-center">
            <Bot size={18} className="text-white" />
          </div>
          <div>
            <h3 className="font-bold text-white text-sm">Tamasha AI</h3>
            <p className="text-xs text-gold-400">Online</p>
          </div>
        </div>
        <button onClick={() => setIsOpen(false)} className="text-mocha-200 hover:text-white">
          <X size={18} />
        </button>
      </div>

      {/* Messages */}
      <div className="h-80 overflow-y-auto p-4 space-y-4 bg-white/50">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] p-3 rounded-2xl text-sm shadow-sm ${
                msg.role === 'user'
                  ? 'bg-mocha-900 text-white rounded-tr-none'
                  : 'bg-white text-mocha-800 rounded-tl-none border border-mocha-100'
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white p-3 rounded-2xl rounded-tl-none flex gap-1 shadow-sm border border-mocha-100">
              <span className="w-2 h-2 bg-mocha-400 rounded-full animate-bounce"></span>
              <span className="w-2 h-2 bg-mocha-400 rounded-full animate-bounce delay-100"></span>
              <span className="w-2 h-2 bg-mocha-400 rounded-full animate-bounce delay-200"></span>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="p-3 bg-white border-t border-mocha-100">
        <div className="relative">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Suggest a cake for my mom..."
            className="w-full bg-mocha-50 border border-mocha-200 rounded-xl py-3 pl-4 pr-12 text-sm text-mocha-900 placeholder-mocha-400 focus:outline-none focus:ring-1 focus:ring-gold-500"
          />
          <button
            type="submit"
            disabled={loading}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-mocha-900 rounded-lg hover:bg-gold-500 transition-colors disabled:opacity-50"
          >
            <Send size={14} className="text-white" />
          </button>
        </div>
      </form>
    </div>
  );
};