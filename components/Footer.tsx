
import React from 'react';
import { Instagram, Mail, Phone, Facebook, Twitter } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-[#0b1120] text-gray-300 pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* About */}
          <div>
             <h3 className="font-serif font-bold text-xl text-white mb-6">Lombok Attractive</h3>
             <p className="text-sm leading-relaxed mb-6 text-gray-400">
               Premium tour and travel services providing unforgettable journeys across Lombok. 
               Discover the island with style and comfort.
             </p>
             <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-neonCyan hover:text-deepBlue transition-all">
                    <Instagram size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-neonCyan hover:text-deepBlue transition-all">
                    <Facebook size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-neonCyan hover:text-deepBlue transition-all">
                    <Twitter size={18} />
                </a>
             </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif font-bold text-lg text-white mb-6">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              <li><a href="#about" className="hover:text-neonCyan transition-colors">About Us</a></li>
              <li><a href="#packages" className="hover:text-neonCyan transition-colors">Our Packages</a></li>
              <li><a href="#gallery" className="hover:text-neonCyan transition-colors">Destinations</a></li>
              <li><a href="#booking" className="hover:text-neonCyan transition-colors">Book Now</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-serif font-bold text-lg text-white mb-6">Contact Info</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <Phone size={18} className="text-neonCyan mt-1" />
                <div>
                    <span className="block text-white">WhatsApp</span>
                    <span>+62 812 3456 7890</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={18} className="text-neonCyan mt-1" />
                <div>
                    <span className="block text-white">Email</span>
                    <span>lombokattractive@gmail.com</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Address */}
          <div>
            <h3 className="font-serif font-bold text-lg text-white mb-6">Office</h3>
            <p className="text-sm leading-relaxed text-gray-400">
              Jalan Pariwisata No. 12,<br />
              Aik Bukaq, Lombok Tengah,<br />
              NTB, Indonesia 83355
            </p>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500">
            © 2025 Lombok Attractive Tour & Travel. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
