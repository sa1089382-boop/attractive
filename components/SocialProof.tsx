

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, X } from 'lucide-react';
import { RECENT_BOOKINGS } from '../constants';

export const SocialProof: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [currentBooking, setCurrentBooking] = useState(RECENT_BOOKINGS[0]);

  useEffect(() => {
    // Initial delay
    const initialTimer = setTimeout(() => {
        showNotification();
    }, 5000);

    return () => clearTimeout(initialTimer);
  }, []);

  const showNotification = () => {
    // Select random booking
    const randomBooking = RECENT_BOOKINGS[Math.floor(Math.random() * RECENT_BOOKINGS.length)];
    setCurrentBooking(randomBooking);
    setVisible(true);

    // Hide after 5 seconds
    setTimeout(() => {
        setVisible(false);
        // Schedule next one in 15-30 seconds
        const nextTime = Math.random() * (30000 - 15000) + 15000;
        setTimeout(showNotification, nextTime);
    }, 5000);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, x: -50, y: 20 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          exit={{ opacity: 0, x: -50, scale: 0.9 }}
          className="fixed bottom-24 left-4 z-40 hidden md:flex items-center gap-4 bg-deepBlue/90 backdrop-blur-md border border-neonCyan/30 p-4 rounded-xl shadow-[0_0_20px_rgba(0,242,255,0.15)] max-w-sm"
        >
          <button 
            onClick={() => setVisible(false)}
            className="absolute top-2 right-2 text-gray-400 hover:text-white transition-colors"
          >
            <X size={14} />
          </button>
          
          <div className="w-12 h-12 rounded-full bg-neonCyan/20 flex items-center justify-center shrink-0 border border-neonCyan/20">
             <ShoppingBag size={20} className="text-neonCyan" />
          </div>
          
          <div>
             <p className="text-white text-sm font-bold">{currentBooking.name}</p>
             <p className="text-gray-400 text-xs mt-0.5">Just booked <span className="text-neonCyan font-medium">{currentBooking.package}</span></p>
             <p className="text-[10px] text-gray-500 mt-1 flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span> 
                Verified Booking • Just now
             </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
