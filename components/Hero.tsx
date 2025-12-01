
import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, PlayCircle, ChevronDown } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface HeroProps {
  onOpenStory?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenStory }) => {
  const { navigateTo } = useApp();
  const { scrollY } = useScroll();
  
  // Parallax effects
  const y = useTransform(scrollY, [0, 1000], [0, 400]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);
  const textY = useTransform(scrollY, [0, 500], [0, 100]);

  return (
    <section id="hero" className="relative h-screen min-h-[100dvh] w-full flex items-center justify-center overflow-hidden bg-deepBlue">
      {/* Background Image - Parallax & Optimized */}
      <motion.div 
        style={{ y, opacity }}
        className="absolute inset-0 z-0"
      >
        <picture>
           <img
            src="https://images.unsplash.com/photo-1573790387438-4da905039392?q=80&w=2070&auto=format&fit=crop"
            alt="Lombok Landscape"
            className="w-full h-full object-cover object-center scale-105 animate-[slowZoom_20s_infinite_alternate] select-none"
            loading="eager"
          />
        </picture>
        
        {/* Gradients for text readability - Stronger at bottom for mobile */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-deepBlue/95 sm:to-deepBlue/80" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neonCyan/5 via-transparent to-transparent opacity-60" />
      </motion.div>

      {/* Content Container - Safe Area Aware */}
      <motion.div 
        style={{ y: textY }}
        className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 h-full flex flex-col justify-center items-center text-center pt-20 pb-10 sm:py-0 safe-p-top"
      >
        
        <motion.div
          initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="max-w-4xl w-full flex flex-col items-center"
        >
           {/* Mobile-first Badge */}
           <div className="inline-flex items-center gap-2 mb-4 sm:mb-6 px-3 py-1.5 sm:px-4 rounded-full border border-neonCyan/30 bg-deepBlue/40 backdrop-blur-md shadow-[0_0_15px_rgba(0,242,255,0.1)] hover:shadow-[0_0_25px_rgba(0,242,255,0.3)] transition-shadow">
             <span className="w-1.5 h-1.5 rounded-full bg-neonCyan animate-pulse"></span>
             <span className="text-neonCyan text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em]">
               Lombok Attractive
             </span>
           </div>

           {/* Responsive Headline - Fluid Typography */}
           <h1 className="text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-bold text-white mb-4 sm:mb-6 leading-[1.1] sm:leading-tight tracking-tight drop-shadow-2xl px-1">
             Explore <span className="block sm:inline text-transparent bg-clip-text bg-gradient-to-b from-white to-white/70">Nature & Culture</span>
           </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
          className="text-gray-200 text-sm xs:text-base sm:text-lg md:text-xl max-w-sm xs:max-w-xl sm:max-w-2xl mx-auto mb-8 sm:mb-10 font-light leading-relaxed px-4 drop-shadow-md"
        >
          Curated premium tours, private drivers, and unforgettable experiences in the heart of Indonesia.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20, filter: 'blur(5px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1.0, delay: 0.6, ease: "easeOut" }}
          className="flex flex-col w-full max-w-xs xs:max-w-sm sm:max-w-none sm:flex-row items-center justify-center gap-3 sm:gap-4 px-2 sm:px-0"
        >
          {/* Primary CTA - Full width on mobile for easy thumb reach */}
          <button 
            onClick={() => navigateTo('packages')}
            className="group relative w-full sm:w-auto px-6 py-4 sm:py-4 bg-neonCyan text-deepBlue font-bold rounded-xl sm:rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(0,242,255,0.4)] hover:shadow-[0_0_30px_rgba(0,242,255,0.6)] touch-manipulation min-h-[48px]"
          >
            <div className="absolute inset-0 bg-white/40 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            <span className="relative flex items-center justify-center gap-2 text-sm sm:text-base">
              Explore Packages <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:translate-x-1" />
            </span>
          </button>
          
          {/* Secondary Actions - Grid on mobile to save vertical space, Row on Desktop */}
          <div className={`grid ${onOpenStory ? 'grid-cols-2' : 'grid-cols-1'} gap-3 w-full sm:w-auto sm:flex sm:gap-4`}>
            <button 
                onClick={() => navigateTo('contact')} 
                className="w-full sm:w-auto px-4 py-4 sm:py-4 bg-white/10 backdrop-blur-sm border border-white/20 text-white font-bold rounded-xl sm:rounded-full hover:bg-white/20 hover:border-neonCyan hover:text-neonCyan transition-all active:scale-95 text-sm sm:text-base touch-manipulation min-h-[48px]"
            >
                Contact
            </button>

            {onOpenStory && (
                <button 
                onClick={onOpenStory}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-4 sm:py-4 rounded-xl sm:rounded-full bg-deepBlue/60 backdrop-blur-md border border-neonCyan/30 hover:bg-neonCyan/10 transition-all active:scale-95 group text-sm sm:text-base touch-manipulation min-h-[48px]"
                >
                <div className="relative flex-shrink-0">
                    <div className="absolute inset-0 bg-neonCyan rounded-full animate-ping opacity-30 group-hover:opacity-60"></div>
                    <PlayCircle size={16} className="text-neonCyan relative z-10 fill-neonCyan/20 sm:w-[18px] sm:h-[18px]" />
                </div>
                <span className="text-white font-medium uppercase tracking-wider group-hover:text-neonCyan transition-colors">Story</span>
                </button>
            )}
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator - Hidden on very small screens to save space */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ delay: 1.5, duration: 2, repeat: Infinity }}
        className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-20 text-white/40 flex flex-col items-center gap-2 pointer-events-none"
      >
        <span className="text-[10px] uppercase tracking-widest font-light hidden xs:block">Scroll</span>
        <ChevronDown size={20} className="animate-bounce" />
      </motion.div>

      <style>{`
        @keyframes slowZoom {
          0% { transform: scale(1); }
          100% { transform: scale(1.1); }
        }
      `}</style>
    </section>
  );
};
