import React from 'react';

export const OurStory: React.FC = () => {
  return (
    <section id="story" className="py-24 bg-mocha-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1556910103-1c02745a30bf?q=80&w=1000&auto=format&fit=crop" 
                alt="Tamasha Baker" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 bg-white p-8 rounded-3xl shadow-xl max-w-xs hidden md:block">
              <p className="font-serif text-2xl text-mocha-900 italic">"Fresh, delicious, and made with love."</p>
            </div>
          </div>
          
          <div>
            <span className="text-gold-500 font-bold tracking-widest text-sm uppercase mb-2 block">About Us</span>
            <h2 className="font-serif text-4xl md:text-5xl text-mocha-900 mb-8">Juja's Finest Confectioners</h2>
            
            <div className="space-y-6 text-mocha-600 text-lg leading-relaxed font-light">
              <p>
                <strong>Tamasha Cakes</strong> is a premier bakery located in <strong>Juja, Central, Kenya</strong>, specializing in custom cakes for every occasion. From birthdays and baby showers to weddings and graduations, we turn your vision into edible art.
              </p>
              <p>
                Known for our <strong>fresh and delicious</strong> creations, our cakes are celebrated for being incredibly soft and spongy. We take pride in our customer service and timely delivery, ensuring your celebration goes exactly as planned.
              </p>
              <p>
                Our customers especially love our signature <strong>Red Velvet</strong> and rich Chocolate cakes. Whether you need a football-themed masterpiece or a delicate princess cake, Tamasha Cakes delivers quality you can taste.
              </p>
            </div>

            <div className="mt-10 p-6 bg-white rounded-2xl border border-mocha-100 shadow-sm">
              <h4 className="font-serif text-xl text-mocha-900 mb-2">Visit Us</h4>
              <p className="text-mocha-600">Juja Highpoint, near Gachororo Secondary</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};