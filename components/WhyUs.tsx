
import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Smile, Car, Map, CheckCircle } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Modern & Reliable',
    description: 'Seamless booking and reliable on-ground support.'
  },
  {
    icon: Smile,
    title: 'Friendly Staff',
    description: 'Professional local experts dedicated to your service.'
  },
  {
    icon: Car,
    title: 'Clean Vehicles',
    description: 'Comfortable, air-conditioned, and well-maintained transport.'
  },
  {
    icon: Map,
    title: 'Tailor-Made',
    description: 'Custom itineraries designed for your preferences.'
  },
    {
    icon: CheckCircle,
    title: 'No Hidden Costs',
    description: 'Transparent pricing for peace of mind.'
  }
];

export const WhyUs: React.FC = () => {
  return (
    <section className="py-24 bg-deepBlue relative overflow-hidden">
      <div className="absolute right-0 bottom-0 w-1/2 h-full bg-gradient-to-l from-neonCyan/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-6">Why Choose Us</h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg font-light">
            We combine modern convenience with traditional hospitality.
          </p>
        </div>

        <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="flex flex-col items-center text-center p-6 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 hover:bg-white/10 hover:border-neonCyan/50 transition-all group"
            >
              <div className="w-16 h-16 mb-4 rounded-full bg-deepBlue flex items-center justify-center text-neonCyan group-hover:scale-110 transition-transform shadow-lg shadow-neonCyan/10">
                <feature.icon size={28} />
              </div>
              <h3 className="text-lg font-bold text-white mb-2 group-hover:text-neonCyan transition-colors">{feature.title}</h3>
              <p className="text-gray-400 text-xs leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
