
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronRight, Share2, PlayCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface Story {
  id: number;
  title: string;
  location: string;
  description: string;
  price: number;
  image: string;
  duration: number; // in seconds
}

const STORIES: Story[] = [
  {
    id: 1,
    title: "Gili Trawangan Snorkeling",
    location: "North Lombok",
    description: "Swim with turtles in crystal clear turquoise waters.",
    price: 1500000,
    image: "https://picsum.photos/id/1038/600/1200",
    duration: 5
  },
  {
    id: 2,
    title: "Mandalika Beach Tour",
    location: "Central Lombok",
    description: "Experience the world-class circuit and pristine coastline.",
    price: 900000,
    image: "https://picsum.photos/id/1015/600/1200",
    duration: 5
  },
  {
    id: 3,
    title: "Benang Kelambu Waterfall",
    location: "Mount Rinjani Foot",
    description: "Discover the magical curtain waterfalls hidden in the jungle.",
    price: 850000,
    image: "https://picsum.photos/id/1039/600/1200",
    duration: 5
  },
  {
    id: 4,
    title: "Pink Beach Day Trip",
    location: "East Lombok",
    description: "Relax on one of the few pink sand beaches in the world.",
    price: 1200000,
    image: "https://picsum.photos/id/106/600/1200",
    duration: 5
  }
];

interface StoryModeProps {
  isOpen: boolean;
  onClose: () => void;
}

export const StoryMode: React.FC<StoryModeProps> = ({ isOpen, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const { convertPrice } = useApp();
  
  // Earth Tone Palette
  const colors = {
    forest: '#2d4a3e', // Forest Green
    cream: '#fdfbf7',  // Cream
    tan: '#d2b48c',    // Tan
    darkOverlay: 'linear-gradient(to top, #1a2e25 0%, transparent 60%)'
  };

  const handleNext = useCallback(() => {
    if (currentIndex < STORIES.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      onClose();
      setTimeout(() => setCurrentIndex(0), 300); // Reset after closing
    }
  }, [currentIndex, onClose]);

  const handlePrev = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  }, [currentIndex]);

  // Auto-play logic
  useEffect(() => {
    if (!isOpen || isPaused) return;

    const currentStory = STORIES[currentIndex];
    const duration = currentStory.duration * 1000;
    
    const id = window.setTimeout(handleNext, duration);
    return () => window.clearTimeout(id);
  }, [currentIndex, isOpen, isPaused, handleNext]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handleNext, handlePrev, onClose]);

  if (!isOpen) return null;

  const currentStory = STORIES[currentIndex];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-0 md:p-4"
    >
      {/* Container for Desktop aspect ratio simulation, Fullscreen on mobile */}
      <div className="relative w-full h-full md:max-w-[420px] md:max-h-[850px] bg-gray-900 md:rounded-3xl overflow-hidden shadow-2xl border border-white/10">
        
        {/* Progress Bars */}
        <div className="absolute top-4 left-0 right-0 z-30 px-4 flex gap-1.5">
          {STORIES.map((story, index) => (
            <div key={story.id} className="h-1 flex-1 bg-white/30 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: index < currentIndex ? '100%' : '0%' }}
                animate={{ 
                  width: index === currentIndex && !isPaused 
                    ? '100%' 
                    : index < currentIndex ? '100%' : '0%' 
                }}
                transition={{ 
                  duration: index === currentIndex ? story.duration : 0, 
                  ease: "linear" 
                }}
                className="h-full bg-white"
              />
            </div>
          ))}
        </div>

        {/* Header / Controls */}
        <div className="absolute top-8 left-0 right-0 z-30 px-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <img 
              src="https://drive.google.com/thumbnail?id=1k8dCmfR8jwEAHQ9iO2JP-JMPL24swUHJ&sz=s400" 
              alt="Logo" 
              className="w-8 h-8 rounded-full border border-white/20 bg-white p-1 object-contain" 
            />
            <span className="text-white font-medium text-sm drop-shadow-md">Lombok Attractive</span>
            <span className="text-white/60 text-xs">• {currentIndex + 1} of {STORIES.length}</span>
          </div>
          <div className="flex items-center gap-4">
             <button className="text-white hover:text-gray-200 transition-colors">
                <Share2 size={20} />
             </button>
             <button 
                onClick={onClose} 
                className="text-white hover:text-gray-200 transition-colors"
              >
                <X size={28} />
              </button>
          </div>
        </div>

        {/* Main Content / Image */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStory.id}
            initial={{ opacity: 0.5, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.5 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 z-0"
            onMouseDown={() => setIsPaused(true)}
            onMouseUp={() => setIsPaused(false)}
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => setIsPaused(false)}
          >
            <img 
              src={currentStory.image} 
              alt={currentStory.title} 
              className="w-full h-full object-cover"
            />
            {/* Gradient Overlay - Earth Tone */}
            <div 
                className="absolute inset-0 pointer-events-none"
                style={{ background: colors.darkOverlay }}
            />
          </motion.div>
        </AnimatePresence>

        {/* Tap Navigation Zones */}
        <div className="absolute inset-0 z-10 flex">
          <div className="w-1/3 h-full" onClick={handlePrev} />
          <div className="w-2/3 h-full" onClick={handleNext} />
        </div>

        {/* Content Overlay */}
        <motion.div 
           key={`content-${currentIndex}`}
           initial={{ y: 20, opacity: 0 }}
           animate={{ y: 0, opacity: 1 }}
           transition={{ delay: 0.2, duration: 0.4 }}
           className="absolute bottom-0 left-0 right-0 z-20 p-6 pb-12 bg-gradient-to-t from-black/90 to-transparent"
        >
          <div className="flex items-center gap-2 mb-3">
             <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg" style={{ backgroundColor: colors.forest, color: colors.tan }}>
                {currentStory.location}
             </span>
          </div>

          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-3 leading-tight text-white drop-shadow-lg">
            {currentStory.title}
          </h2>
          
          <p className="text-gray-200 text-sm mb-6 line-clamp-2 leading-relaxed max-w-[90%] font-light">
            {currentStory.description}
          </p>

          <div className="flex items-center justify-between">
             <div className="flex flex-col">
                <span className="text-[10px] text-gray-300 uppercase tracking-wider">Start from</span>
                <span className="text-2xl font-bold" style={{ color: colors.tan }}>{convertPrice(currentStory.price)}</span>
             </div>
             
             <motion.button
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-6 py-3.5 rounded-full font-bold shadow-xl hover:brightness-110 transition-all"
                style={{ backgroundColor: colors.tan, color: colors.forest }}
                onClick={() => {
                    onClose();
                    // Small delay to allow modal close animation before scroll
                    setTimeout(() => {
                        const booking = document.getElementById('booking');
                        if (booking) booking.scrollIntoView({ behavior: 'smooth' });
                    }, 300);
                }}
             >
                Book Now <ChevronRight size={18} />
             </motion.button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};
