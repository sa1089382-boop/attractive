import React, { useState, useEffect, useCallback } from 'react';
import { TESTIMONIALS } from '../constants';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextSlide = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  }, []);

  const prevSlide = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
      scale: 0.9,
      filter: "blur(10px)"
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
      filter: "blur(0px)"
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 100 : -100,
      opacity: 0,
      scale: 0.9,
      filter: "blur(10px)"
    })
  };

  const current = TESTIMONIALS[currentIndex];

  return (
    <section className="py-24 relative bg-gradient-to-b from-[#001525] to-deepBlue overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
         <div className="absolute top-1/4 left-0 w-64 h-64 bg-neonBlue rounded-full blur-[128px]" />
         <div className="absolute bottom-1/4 right-0 w-64 h-64 bg-neonCyan rounded-full blur-[128px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h2 className="text-center text-4xl md:text-5xl font-serif font-bold text-white mb-16">
          Traveler <span className="text-neonCyan">Stories</span>
        </h2>

        <div className="relative max-w-4xl mx-auto">
          {/* Navigation Arrows */}
          <button 
            onClick={prevSlide}
            className="absolute left-0 md:-left-16 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white/5 border border-white/10 hover:bg-neonCyan hover:text-deepBlue transition-all backdrop-blur-sm hidden sm:flex items-center justify-center group shadow-lg"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6 md:w-8 md:h-8 group-hover:scale-110 transition-transform" />
          </button>
          
          <button 
            onClick={nextSlide}
            className="absolute right-0 md:-right-16 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white/5 border border-white/10 hover:bg-neonCyan hover:text-deepBlue transition-all backdrop-blur-sm hidden sm:flex items-center justify-center group shadow-lg"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6 md:w-8 md:h-8 group-hover:scale-110 transition-transform" />
          </button>

          {/* Slider Container */}
          <div className="min-h-[420px] flex items-center justify-center relative">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.3 }
                }}
                className="w-full max-w-3xl"
              >
                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12 text-center shadow-[0_8px_32px_rgba(0,0,0,0.3)] relative group hover:border-neonCyan/30 transition-colors duration-500">
                   <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-14 h-14 bg-deepBlue rounded-full flex items-center justify-center border border-white/10 shadow-[0_0_15px_rgba(0,242,255,0.2)]">
                      <Quote className="text-neonCyan w-6 h-6 fill-neonCyan" />
                   </div>

                   <div className="mt-8 mb-8">
                      <div className="flex justify-center gap-1 mb-6">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            size={20} 
                            className={`${i < current.rating ? 'text-yellow-400 fill-yellow-400 drop-shadow-[0_0_2px_rgba(250,204,21,0.5)]' : 'text-gray-600'}`} 
                          />
                        ))}
                      </div>
                      
                      <p className="text-lg md:text-2xl font-serif text-gray-100 leading-relaxed italic tracking-wide">
                        "{current.quote}"
                      </p>
                   </div>

                   <div className="flex flex-col md:flex-row items-center justify-center gap-4 border-t border-white/10 pt-6">
                      <img 
                        src={current.image} 
                        alt={current.name} 
                        className="w-16 h-16 rounded-full object-cover border-2 border-neonCyan shadow-lg shadow-neonCyan/20"
                      />
                      <div className="text-center md:text-left">
                        <h4 className="text-xl font-bold text-white">{current.name}</h4>
                        <p className="text-neonCyan text-xs font-bold uppercase tracking-widest">Verified Traveler</p>
                      </div>
                   </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dots Navigation */}
          <div className="flex justify-center gap-3 mt-8">
            {TESTIMONIALS.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setDirection(index > currentIndex ? 1 : -1);
                  setCurrentIndex(index);
                }}
                className={`h-2 rounded-full transition-all duration-500 ${
                  index === currentIndex ? 'w-8 bg-neonCyan shadow-[0_0_10px_rgba(0,242,255,0.8)]' : 'w-2 bg-white/20 hover:bg-white/40'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};