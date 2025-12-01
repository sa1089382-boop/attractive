import React from 'react';
import { motion } from 'framer-motion';
import { UserCheck, Car, CalendarCheck, Headphones, Award, Users, Globe } from 'lucide-react';
import { useApp } from '../context/AppContext';

const highlights = [
  { icon: UserCheck, title: "Local Guide", desc: "Certified guides who know every hidden gem." },
  { icon: Car, title: "Luxury Car", desc: "Premium fleet for your comfort and safety." },
  { icon: CalendarCheck, title: "Easy Book", desc: "Easy rescheduling and transparent policies." },
  { icon: Headphones, title: "24/7 Help", desc: "Always here for you, anytime, anywhere." },
];

interface AboutProps {
  isFullPage?: boolean;
}

export const About: React.FC<AboutProps> = ({ isFullPage = false }) => {
  return (
    <section id="about" className={`relative overflow-hidden ${isFullPage ? 'pt-28 pb-16 min-h-screen' : 'py-16 md:py-24'} bg-deepBlue`}>
      {/* Decorative glow */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-neonCyan/10 rounded-full blur-[100px] -translate-y-1/2"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto mb-12 md:mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-neonCyan uppercase tracking-widest font-bold mb-4 text-sm md:text-base"
          >
            {isFullPage ? 'Our Story' : 'About Us'}
          </motion.h2>
          <motion.h3 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.1 }}
             className="text-3xl md:text-5xl font-serif font-bold text-white mb-6 md:mb-8"
          >
            Who We Are
          </motion.h3>
          <motion.p 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.2 }}
             className="text-gray-300 text-base md:text-lg leading-relaxed font-light"
          >
            Lombok Attractive Tour & Travel is a premium travel agency specializing in curated Lombok experiences. 
            We provide private tours, honeymoon packages, airport transfers, group trips, and custom itineraries 
            with a focus on comfort, style, and unforgettable memories.
          </motion.p>
          
          {isFullPage && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-8 space-y-6 text-gray-400 text-sm md:text-base"
            >
              <p>
                Established in 2015, we started with a simple mission: to show the world the untouched beauty of Lombok beyond just the popular spots. 
                Today, we are proud to be one of the leading agencies in the region, trusted by thousands of travelers from across the globe.
              </p>
              <p>
                Our philosophy is simple: <strong>"Guests come as strangers, and leave as family."</strong> We believe in sustainable tourism that benefits 
                both our visitors and the local communities we work with.
              </p>
            </motion.div>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 md:gap-8">
          {highlights.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-4 md:p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 text-center hover:border-neonCyan/50 hover:shadow-[0_0_20px_rgba(0,242,255,0.2)] transition-all group"
            >
              <div className="w-12 h-12 md:w-16 md:h-16 mx-auto bg-deepBlue rounded-full flex items-center justify-center mb-3 md:mb-4 group-hover:scale-110 transition-transform border border-neonCyan/30">
                <item.icon className="text-neonCyan" size={24} />
              </div>
              <h4 className="text-white text-sm md:text-base font-semibold group-hover:text-neonCyan transition-colors mb-2">{item.title}</h4>
              {isFullPage && <p className="text-xs text-gray-400 hidden md:block">{item.desc}</p>}
            </motion.div>
          ))}
        </div>

        {isFullPage && (
          <div className="mt-16 md:mt-24">
             <div className="grid md:grid-cols-3 gap-6 md:gap-8">
                <div className="bg-[#0f172a] p-6 md:p-8 rounded-2xl border border-white/5">
                   <Award className="text-neonCyan mb-4" size={32} />
                   <h3 className="text-white font-bold text-lg md:text-xl mb-3">Premium Quality</h3>
                   <p className="text-gray-400 text-xs md:text-sm">We strictly maintain high standards for all our vehicles, accommodation partners, and services.</p>
                </div>
                <div className="bg-[#0f172a] p-6 md:p-8 rounded-2xl border border-white/5">
                   <Users className="text-neonCyan mb-4" size={32} />
                   <h3 className="text-white font-bold text-lg md:text-xl mb-3">Local Community</h3>
                   <p className="text-gray-400 text-xs md:text-sm">We employ 100% local staff, ensuring authentic experiences while supporting the local economy.</p>
                </div>
                <div className="bg-[#0f172a] p-6 md:p-8 rounded-2xl border border-white/5">
                   <Globe className="text-neonCyan mb-4" size={32} />
                   <h3 className="text-white font-bold text-lg md:text-xl mb-3">Sustainability</h3>
                   <p className="text-gray-400 text-xs md:text-sm">We are committed to eco-friendly practices, minimizing plastic use during our tours.</p>
                </div>
             </div>
          </div>
        )}
      </div>
    </section>
  );
};