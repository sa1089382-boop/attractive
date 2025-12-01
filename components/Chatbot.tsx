
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X, Send, Sparkles, MessageCircle, ChevronRight, Image as ImageIcon, MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PACKAGES } from '../constants';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  type?: 'text' | 'card' | 'options';
  packageId?: string; // If type is card
  options?: string[]; // If type is options
}

const SUGGESTIONS = [
  "Popular Tours 🌴",
  "Honeymoon Packages 💍",
  "Trekking Rinjani 🏔️",
  "Check Prices 💰",
  "Contact Support 📞"
];

export const Chatbot: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const { t, convertPrice, setBookingPackageId, navigateTo } = useApp();
  const [messages, setMessages] = useState<Message[]>([
    { 
      id: 1, 
      text: "Hello! I am your AI Travel Assistant. 👋\nI can help you find the perfect trip or answer your questions.", 
      sender: 'bot',
      type: 'text'
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages, isTyping, isOpen]);

  const handleBookingFromChat = (pkgId: string) => {
    setBookingPackageId(pkgId);
    onClose();
    // Navigate to booking
    const bookingSection = document.getElementById('booking');
    if (bookingSection) {
        bookingSection.scrollIntoView({ behavior: 'smooth' });
    } else {
        navigateTo('home');
        setTimeout(() => {
             const booking = document.getElementById('booking');
             if(booking) booking.scrollIntoView({ behavior: 'smooth' });
        }, 500);
    }
  };

  const processResponse = (userMsg: string) => {
    setIsTyping(true);
    const lower = userMsg.toLowerCase();
    
    setTimeout(() => {
      let botResponse: Message = { id: Date.now() + 1, text: "", sender: 'bot', type: 'text' };

      // LOGIC: Keyword Matching
      if (lower.includes('price') || lower.includes('cost') || lower.includes('much')) {
        botResponse.text = "Our packages range from budget-friendly day trips to luxury experiences. Here is a popular option:";
        botResponse.type = 'card';
        botResponse.packageId = 'local-life'; // Example suggestion
      } 
      else if (lower.includes('honeymoon') || lower.includes('couple') || lower.includes('romantic')) {
        botResponse.text = "Congratulations! 💍 We have an amazing 3D2N Honeymoon package tailored for romance.";
        botResponse.type = 'card';
        botResponse.packageId = 'honeymoon';
      }
      else if (lower.includes('rinjani') || lower.includes('trek') || lower.includes('hike') || lower.includes('mountain')) {
        botResponse.text = "Mount Rinjani is a bucket-list adventure! 🏔️ Check out our all-inclusive trekking package.";
        botResponse.type = 'card';
        botResponse.packageId = 'rinjani';
      }
      else if (lower.includes('gili') || lower.includes('snork') || lower.includes('swim') || lower.includes('beach')) {
        botResponse.text = "Gili Trawangan is perfect for swimming with turtles! 🐢 Includes private glass-bottom boat.";
        botResponse.type = 'card';
        botResponse.packageId = 'gili-trawangan';
      }
      else if (lower.includes('mandalika') || lower.includes('race') || lower.includes('moto') || lower.includes('kuta')) {
        botResponse.text = "Explore the Kuta Mandalika region, home to the MotoGP circuit and beautiful beaches.";
        botResponse.type = 'card';
        botResponse.packageId = 'south-lombok';
      }
      else if (lower.includes('popular') || lower.includes('best') || lower.includes('recommend')) {
         botResponse.text = "Here are our top-rated experiences loved by travelers:";
         botResponse.type = 'card';
         botResponse.packageId = 'gili-trawangan';
      }
      else if (lower.includes('contact') || lower.includes('whatsapp') || lower.includes('human')) {
        botResponse.text = "You can chat directly with our human agents on WhatsApp for complex queries.";
        // We can handle this link in the UI
      }
      else if (lower.includes('hello') || lower.includes('hi')) {
        botResponse.text = "Hi there! Ready to explore Lombok? Try asking about 'Honeymoon' or 'Gili Islands'.";
      }
      else {
        botResponse.text = "I'm not sure about that specific detail, but I can help you book a trip! Try selecting a topic below.";
      }

      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1200);
  };

  const handleSend = (text: string) => {
    if (!text.trim()) return;
    
    setMessages(prev => [...prev, { id: Date.now(), text: text, sender: 'user' }]);
    setInput('');
    processResponse(text);
  };

  const onFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSend(input);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          className="fixed bottom-24 right-4 w-[90vw] sm:w-[400px] h-[600px] max-h-[80vh] bg-[#0f172a]/95 backdrop-blur-xl border border-neonCyan/30 rounded-2xl shadow-[0_0_50px_rgba(0,242,255,0.15)] z-50 flex flex-col overflow-hidden font-sans"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-deepBlue to-[#0b1120] p-4 flex justify-between items-center border-b border-white/10 relative overflow-hidden">
            <div className="absolute inset-0 bg-neonCyan/5 opacity-50"></div>
            <div className="flex items-center gap-3 relative z-10">
              <div className="bg-white/10 p-2 rounded-full relative ring-1 ring-white/20">
                <Bot className="text-neonCyan" size={20} />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-[#0f172a]"></span>
              </div>
              <div>
                <h3 className="text-white font-bold text-sm flex items-center gap-1">
                    Lombok AI <Sparkles size={10} className="text-yellow-400" />
                </h3>
                <span className="text-[10px] text-gray-400">Usually replies instantly</span>
              </div>
            </div>
            <button 
                onClick={onClose} 
                className="text-gray-400 hover:text-white transition-colors relative z-10 p-1 hover:bg-white/10 rounded-full"
            >
              <X size={20} />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                {/* Text Bubble */}
                <div
                  className={`max-w-[85%] p-3.5 rounded-2xl text-sm leading-relaxed shadow-sm ${
                    msg.sender === 'user'
                      ? 'bg-gradient-to-br from-neonBlue to-blue-600 text-white rounded-br-none'
                      : 'bg-white/10 border border-white/10 text-gray-100 rounded-bl-none'
                  }`}
                >
                  {msg.text}
                </div>

                {/* Rich Media Card */}
                {msg.type === 'card' && msg.packageId && (() => {
                    const pkg = PACKAGES.find(p => p.id === msg.packageId);
                    if (!pkg) return null;
                    return (
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="mt-2 w-[85%] bg-white dark:bg-black/40 border border-gray-200 dark:border-white/10 rounded-xl overflow-hidden shadow-lg"
                        >
                            <div className="h-28 relative">
                                <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                                <div className="absolute bottom-2 left-3">
                                    <p className="text-xs text-neonCyan font-bold uppercase">{pkg.category}</p>
                                    <p className="text-white font-bold text-sm leading-tight shadow-black drop-shadow-md">{pkg.title}</p>
                                </div>
                            </div>
                            <div className="p-3">
                                <p className="text-gray-600 dark:text-gray-300 text-xs mb-3 line-clamp-2">{pkg.highlights.join(', ')}</p>
                                <div className="flex items-center justify-between">
                                    <span className="text-deepBlue dark:text-white font-bold text-sm">{convertPrice(pkg.basePriceIdr)}</span>
                                    <button 
                                        onClick={() => handleBookingFromChat(pkg.id)}
                                        className="bg-neonCyan text-deepBlue text-xs font-bold px-3 py-1.5 rounded-lg hover:bg-white transition-colors flex items-center gap-1"
                                    >
                                        Book <ChevronRight size={12} />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    );
                })()}

                <span className="text-[10px] text-gray-500 mt-1 px-1">
                    {msg.sender === 'user' ? 'You' : 'AI Assistant'}
                </span>
              </motion.div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white/10 border border-white/10 p-4 rounded-2xl rounded-bl-none flex gap-1 items-center h-10">
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></span>
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestions (Horizontal Scroll) */}
          <div className="px-4 pb-2">
            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
                {SUGGESTIONS.map((sug, i) => (
                    <button
                        key={i}
                        onClick={() => handleSend(sug)}
                        className="whitespace-nowrap bg-white/5 hover:bg-neonCyan/20 border border-white/10 hover:border-neonCyan/50 text-gray-300 hover:text-white text-xs px-3 py-1.5 rounded-full transition-all"
                    >
                        {sug}
                    </button>
                ))}
            </div>
          </div>

          {/* Input Area */}
          <form onSubmit={onFormSubmit} className="p-4 border-t border-white/10 bg-[#0b1120]">
            <div className="relative flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your question..."
                className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-neonCyan/50 focus:ring-1 focus:ring-neonCyan/20 transition-all placeholder-gray-500"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="p-3 bg-neonCyan text-deepBlue rounded-xl hover:bg-white transition-all shadow-lg shadow-neonCyan/20 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send size={18} />
              </button>
            </div>
            <div className="mt-2 flex justify-center">
               <a 
                href="https://wa.me/6281234567890" 
                target="_blank"
                rel="noreferrer"
                className="text-[10px] text-gray-500 hover:text-neonCyan flex items-center gap-1 transition-colors"
               >
                 <MessageCircle size={10}/> Chat on WhatsApp
               </a>
            </div>
          </form>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
