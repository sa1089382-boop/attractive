
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Bot, ArrowUp, Plus, Compass, Map, Briefcase } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface FloatingActionsProps {
  onToggleChat: () => void;
  onOpenToolbox: () => void;
}

export const FloatingActions: React.FC<FloatingActionsProps> = ({ onToggleChat, onOpenToolbox }) => {
  const { navigateTo } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const actions = [
    { 
      icon: MessageCircle, 
      label: 'WhatsApp', 
      color: 'bg-[#25D366]', 
      onClick: () => window.open('https://wa.me/6281234567890', '_blank') 
    },
    { 
      icon: Bot, 
      label: 'AI Assistant', 
      color: 'bg-neonBlue', 
      onClick: () => {
        onToggleChat();
        setIsOpen(false);
      }
    },
    {
        icon: Briefcase,
        label: 'Travel Toolbox',
        color: 'bg-orange-500',
        onClick: () => {
            onOpenToolbox();
            setIsOpen(false);
        }
    },
    {
      icon: Compass,
      label: 'AI Trip Planner',
      color: 'bg-purple-600',
      onClick: () => {
        navigateTo('planner');
        setIsOpen(false);
      }
    },
    {
      icon: Map,
      label: 'Smart Map 3D',
      color: 'bg-pink-600',
      onClick: () => {
        navigateTo('map');
        setIsOpen(false);
      }
    }
  ];

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-4 pointer-events-none">
      <AnimatePresence>
        {isOpen && (
          <div className="flex flex-col gap-3 items-end mb-2 pointer-events-auto">
            {actions.map((action, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.8 }}
                transition={{ delay: index * 0.05 }}
                className="flex items-center gap-3 group"
              >
                <span className="bg-black/80 text-white text-xs px-2 py-1 rounded backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  {action.label}
                </span>
                <button
                  onClick={action.onClick}
                  className={`p-3 rounded-full text-white shadow-lg hover:scale-110 transition-transform ${action.color}`}
                >
                  <action.icon size={20} />
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>

      <div className="flex items-center gap-3 pointer-events-auto">
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.5, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.5, y: 20 }}
              onClick={scrollToTop}
              className="p-3 bg-deepBlue/80 backdrop-blur-md border border-white/20 text-white rounded-full shadow-[0_0_15px_rgba(0,0,0,0.3)] hover:bg-neonCyan hover:text-deepBlue hover:border-neonCyan transition-all group"
              aria-label="Scroll to top"
            >
              <ArrowUp size={24} className="group-hover:-translate-y-1 transition-transform" />
            </motion.button>
          )}
        </AnimatePresence>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`p-4 rounded-full shadow-[0_0_20px_rgba(0,242,255,0.4)] text-deepBlue transition-all duration-300 hover:scale-105 z-50 flex items-center justify-center ${isOpen ? 'bg-white rotate-45' : 'bg-neonCyan'}`}
        >
          <Plus size={24} strokeWidth={3} />
        </button>
      </div>
    </div>
  );
};