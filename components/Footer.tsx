import React from 'react';
import { Instagram, Facebook, Twitter, MapPin, Phone, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-mocha-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div>
             <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-full bg-gold-500 flex items-center justify-center">
                <span className="font-serif font-bold text-white text-xl">T</span>
              </div>
              <span className="font-serif text-2xl font-semibold text-white">
                Tamasha<span className="text-gold-500">.</span>
              </span>
            </div>
            <p className="text-mocha-200 text-sm leading-relaxed mb-6">
              Specializing in custom cakes for birthdays, weddings, and graduations. Fresh, delicious, and always on time.
            </p>
            <div className="flex gap-4">
              <a href="https://instagram.com/tamasha_bakespot_confectioners" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold-500 transition-colors">
                <Instagram size={18} />
              </a>
              <a href="https://facebook.com/tamashacakes" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold-500 transition-colors">
                <Facebook size={18} />
              </a>
            </div>
            <p className="text-xs text-mocha-400 mt-4">@tamasha_bakespot_confectioners</p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-serif text-xl mb-6">Occasions</h4>
            <ul className="space-y-4 text-mocha-200 text-sm">
              <li><a href="#" className="hover:text-gold-400 transition-colors">Custom Birthday Cakes</a></li>
              <li><a href="#" className="hover:text-gold-400 transition-colors">Wedding Cakes</a></li>
              <li><a href="#" className="hover:text-gold-400 transition-colors">Baby Showers</a></li>
              <li><a href="#" className="hover:text-gold-400 transition-colors">Graduations</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
             <h4 className="font-serif text-xl mb-6">Contact Us</h4>
             <ul className="space-y-4 text-mocha-200 text-sm">
               <li className="flex items-start gap-3">
                 <MapPin size={18} className="text-gold-500 shrink-0 mt-0.5" />
                 <span>Juja Highpoint, <br/>Near Gachororo Secondary</span>
               </li>
               <li className="flex items-center gap-3">
                 <Phone size={18} className="text-gold-500 shrink-0" />
                 <span>+254 701 479826</span>
               </li>
               <li className="flex items-center gap-3">
                 <Mail size={18} className="text-gold-500 shrink-0" />
                 <span>orders@tamashacakes.co.ke</span>
               </li>
             </ul>
          </div>

          {/* Hours */}
           <div>
             <h4 className="font-serif text-xl mb-6">Opening Hours</h4>
             <ul className="space-y-4 text-mocha-200 text-sm">
               <li className="flex justify-between">
                 <span>Mon - Sat</span>
                 <span className="text-white font-medium">8:00 AM - 6:00 PM</span>
               </li>
               <li className="flex justify-between">
                 <span>Sunday</span>
                 <span className="text-white font-medium">Closed</span>
               </li>
             </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-mocha-400">
          <p>&copy; 2026 Tamasha Cakes Kenya. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};