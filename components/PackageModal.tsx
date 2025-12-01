import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Calendar as CalendarIcon, Clock, Info, Video, DollarSign, Download, Check, Map } from 'lucide-react';
import { TourPackage } from '../types';
import { useApp } from '../context/AppContext';

interface PackageModalProps {
  pkg: TourPackage | null;
  onClose: () => void;
}

export const PackageModal: React.FC<PackageModalProps> = ({ pkg, onClose }) => {
  const { convertPrice, t } = useApp();
  const [activeTab, setActiveTab] = useState<'overview' | 'itinerary' | 'calendar' | 'virtual'>('overview');
  const [guests, setGuests] = useState(2);
  const [selectedDate, setSelectedDate] = useState<string>('');

  if (!pkg) return null;

  const calculateTotal = () => {
    let base = pkg.basePriceIdr * guests;
    if (selectedDate) {
      const date = new Date(selectedDate);
      const day = date.getDay();
      if (day === 0 || day === 6) {
        base = base * 1.1; 
      }
    }
    return base;
  };

  const totalPrice = calculateTotal();

  const renderCalendar = () => {
    const days = Array.from({ length: 30 }, (_, i) => i + 1);
    return (
      <div className="grid grid-cols-7 gap-1 md:gap-2 mt-4">
        {['S','M','T','W','T','F','S'].map(d => <div key={d} className="text-center text-gray-500 text-[10px] md:text-xs font-bold">{d}</div>)}
        {days.map(day => {
          const isFull = [5, 12, 20, 25].includes(day);
          const isPromo = [8, 15].includes(day);
          const dateStr = `2025-03-${day.toString().padStart(2, '0')}`;
          const isSelected = selectedDate === dateStr;

          return (
            <button
              key={day}
              disabled={isFull}
              onClick={() => setSelectedDate(dateStr)}
              className={`
                relative h-8 md:h-10 rounded-lg text-xs md:text-sm font-medium flex items-center justify-center transition-all
                ${isFull ? 'bg-white/5 text-gray-600 cursor-not-allowed' : 'hover:bg-white/20 text-white bg-white/10'}
                ${isSelected ? 'ring-2 ring-neonCyan bg-neonCyan/20' : ''}
                ${isPromo && !isFull ? 'border border-green-500/50' : ''}
              `}
            >
              {day}
              {isPromo && !isFull && <span className="absolute -top-1 -right-1 w-1.5 h-1.5 md:w-2 md:h-2 bg-green-500 rounded-full" />}
              {isFull && <div className="absolute inset-0 flex items-center justify-center">
                 <div className="w-full h-[1px] bg-gray-600 rotate-45 absolute"></div>
              </div>}
            </button>
          );
        })}
      </div>
    );
  };

  const handleDownloadInvoice = () => {
    alert(`Downloading Invoice for ${pkg.title}...\nTotal: ${convertPrice(totalPrice)}`);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[60] flex items-center justify-center md:p-4">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        />
        
        {/* Modal Container: Fullscreen on Mobile with Top Safe Area, Centered Box on Desktop */}
        <motion.div 
          initial={{ opacity: 0, y: '100%' }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative bg-[#0f172a] border border-white/10 w-full h-full md:h-auto md:max-w-5xl md:max-h-[90vh] md:rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row z-50 safe-p-top md:pt-0"
        >
          <button 
            onClick={onClose}
            className="absolute top-safe-offset md:top-4 right-4 z-20 p-2 bg-black/50 rounded-full text-white hover:bg-neonCyan hover:text-deepBlue transition-colors mt-safe md:mt-0"
            style={{ marginTop: 'env(safe-area-inset-top)' }}
          >
            <X size={20} />
          </button>

          {/* Left Column: Image & Quick Info (Top on Mobile) */}
          <div className="w-full md:w-1/3 relative h-56 md:h-auto shrink-0">
             <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover" />
             <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-transparent md:bg-gradient-to-r" />
             <div className="absolute bottom-0 left-0 p-6 w-full">
                <span className="text-neonCyan text-xs uppercase tracking-wider font-bold">{pkg.category}</span>
                <h2 className="text-2xl md:text-3xl font-serif font-bold text-white mb-2 leading-tight shadow-black drop-shadow-lg">{pkg.title}</h2>
                <div className="flex flex-wrap gap-2">
                    {pkg.highlights.slice(0,3).map((h,i) => (
                        <span key={i} className="text-[10px] bg-black/40 backdrop-blur border border-white/10 px-2 py-1 rounded-full text-gray-200">{h}</span>
                    ))}
                </div>
             </div>
          </div>

          {/* Right Column: Details & Interactive Elements */}
          <div className="w-full md:w-2/3 flex flex-col h-full overflow-hidden bg-[#0f172a]">
             {/* Tabs */}
             <div className="flex border-b border-white/10 overflow-x-auto no-scrollbar shrink-0">
                {[
                  { id: 'overview', icon: Info, label: 'Overview' },
                  { id: 'itinerary', icon: Map, label: 'Itinerary' },
                  { id: 'calendar', icon: CalendarIcon, label: 'Book' },
                  { id: 'virtual', icon: Video, label: '360°' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center gap-2 px-4 md:px-6 py-3 md:py-4 text-sm font-medium whitespace-nowrap transition-colors flex-1 justify-center md:justify-start ${activeTab === tab.id ? 'text-neonCyan border-b-2 border-neonCyan bg-white/5' : 'text-gray-400 hover:text-white'}`}
                  >
                    <tab.icon size={16} /> {tab.label}
                  </button>
                ))}
             </div>

             {/* Content Area */}
             <div className="flex-1 overflow-y-auto p-6 custom-scrollbar pb-28 md:pb-6">
                {activeTab === 'overview' && (
                  <div className="space-y-6">
                    <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                      Experience the best of Lombok with our premium <strong>{pkg.title}</strong> package. 
                      Designed for {pkg.category.toLowerCase()} seekers, this tour ensures comfort, style, and unforgettable memories.
                    </p>
                    <div className="grid grid-cols-2 gap-4">
                       <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                          <Clock className="text-neonCyan mb-2" size={20} />
                          <p className="text-xs text-gray-400 uppercase">Duration</p>
                          <p className="text-white font-semibold">{pkg.duration}</p>
                       </div>
                       <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                          <DollarSign className="text-neonCyan mb-2" size={20} />
                          <p className="text-xs text-gray-400 uppercase">Starting Price</p>
                          <p className="text-white font-semibold">{convertPrice(pkg.basePriceIdr)} / pax</p>
                       </div>
                    </div>
                  </div>
                )}

                {activeTab === 'itinerary' && (
                  <div className="space-y-6 relative">
                    <div className="absolute left-3.5 top-2 bottom-2 w-0.5 bg-white/10"></div>
                    {pkg.itinerary?.map((day, idx) => (
                      <div key={idx} className="relative pl-10">
                         <div className="absolute left-0 top-1 w-8 h-8 rounded-full bg-deepBlue border border-neonCyan flex items-center justify-center text-xs font-bold text-neonCyan z-10">
                           {day.day}
                         </div>
                         <h4 className="text-white font-bold text-base md:text-lg">{day.title}</h4>
                         <p className="text-gray-400 text-sm mt-1">{day.description}</p>
                      </div>
                    )) || <p className="text-gray-400 italic">Detailed itinerary available upon request.</p>}
                  </div>
                )}

                {activeTab === 'calendar' && (
                   <div>
                      <h3 className="text-white font-bold mb-2">Select Travel Date</h3>
                      <p className="text-sm text-gray-400 mb-4">Green dots indicate promo rates.</p>
                      {renderCalendar()}
                   </div>
                )}

                {activeTab === 'virtual' && (
                  <div className="h-64 md:h-full min-h-[300px] rounded-xl overflow-hidden border border-white/10 bg-black relative group">
                     {pkg.virtualTourUrl ? (
                        <iframe 
                          src={pkg.virtualTourUrl}
                          width="100%" 
                          height="100%" 
                          style={{ border: 0 }} 
                          allowFullScreen 
                          loading="lazy"
                          title="Virtual Tour"
                          className="absolute inset-0 w-full h-full"
                        />
                     ) : (
                        <div className="absolute inset-0 flex items-center justify-center flex-col text-gray-500">
                           <Video size={48} className="mb-2 opacity-50" />
                           <p>Virtual Tour not available.</p>
                        </div>
                     )}
                  </div>
                )}
             </div>

             {/* Sticky Footer on Mobile (Safe Area Aware) */}
             <div className="absolute bottom-0 left-0 right-0 md:relative p-4 md:p-6 border-t border-white/10 bg-[#0f172a] md:bg-white/5 z-30 safe-bottom">
                <div className="flex flex-row items-center justify-between gap-2 md:gap-4">
                   <div className="flex items-center gap-3">
                      <div className="hidden xs:block">
                         <div className="flex items-center bg-black/40 rounded-lg border border-white/10 h-10">
                            <button onClick={() => setGuests(Math.max(1, guests - 1))} className="px-2 py-1 text-white hover:bg-white/10 h-full">-</button>
                            <span className="text-white font-bold px-1 text-center text-sm">{guests}</span>
                            <button onClick={() => setGuests(guests + 1)} className="px-2 py-1 text-white hover:bg-white/10 h-full">+</button>
                         </div>
                      </div>
                      <div>
                         <p className="block text-[10px] text-gray-400 uppercase">Total</p>
                         <p className="text-lg md:text-xl font-bold text-neonCyan">{convertPrice(totalPrice)}</p>
                      </div>
                   </div>

                   <div className="flex gap-2">
                      <button 
                        onClick={handleDownloadInvoice}
                        className="p-2 md:p-3 rounded-xl border border-white/10 text-gray-300 hover:text-white hover:border-white/30 transition-colors"
                        title="Download Estimate"
                      >
                         <Download size={20} />
                      </button>
                      <a 
                        href={`https://wa.me/6281234567890?text=Hi, I want to book ${pkg.title} for ${guests} people on ${selectedDate || 'a flexible date'}. Total estimate: ${convertPrice(totalPrice)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="px-4 md:px-6 py-2 md:py-3 bg-neonCyan text-deepBlue font-bold rounded-xl hover:bg-white transition-colors flex items-center gap-2 shadow-[0_0_15px_rgba(0,242,255,0.3)] text-sm md:text-base whitespace-nowrap"
                      >
                         Book <span className="hidden sm:inline">Now</span> <Check size={18} />
                      </a>
                   </div>
                </div>
             </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};