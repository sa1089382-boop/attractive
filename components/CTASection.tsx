
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export const CTASection: React.FC = () => {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background with blur */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/id/1022/1920/800" 
          alt="Start Your Adventure" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6">
            Your Adventure Starts Here
          </h2>
          <p className="text-xl text-gray-200 mb-10 font-light">
            Let us craft a journey that exceeds your imagination.
          </p>
          <a 
            href="#booking" 
            className="inline-flex items-center gap-2 px-10 py-4 bg-[#d2b48c] text-[#1a1814] font-bold rounded-full hover:bg-white hover:scale-105 transition-all shadow-lg shadow-[#d2b48c]/20"
          >
            Book Your Journey <ArrowRight size={20} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};
