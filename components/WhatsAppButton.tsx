import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

export const WhatsAppButton: React.FC = () => {
  return (
    <motion.a
      href="https://wa.me/6281234567890" // Replace with actual number
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1 }}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#25D366] text-white px-4 py-3 rounded-full shadow-[0_0_20px_rgba(37,211,102,0.4)] hover:bg-[#20bd5a] transition-all hover:scale-105 group"
      aria-label="Chat on WhatsApp with Lombok Attractive Tour & Travel"
    >
      <MessageCircle size={24} className="animate-bounce" />
      <span className="font-bold hidden sm:block">Chat with Us</span>
    </motion.a>
  );
};