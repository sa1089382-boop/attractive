
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Bed, Star, MapPin, Wifi, Coffee, Check, Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ACCOMMODATIONS } from '../constants';

export const Accommodation: React.FC = () => {
  const { convertPrice, setBookingPackageId } = useApp();
  const [filterType, setFilterType] = useState('All');

  const filteredItems = ACCOMMODATIONS.filter(item => filterType === 'All' || item.type === filterType);

  const handleBook = (id: string) => {
    setBookingPackageId(id);
    const bookingSection = document.getElementById('booking');
    if (bookingSection) {
        bookingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="pt-28 pb-20 min-h-screen bg-[#0b1120] relative overflow-hidden">
        {/* Decorative BG */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#0f172a] to-transparent pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                <div>
                    <span className="text-neonCyan text-xs font-bold uppercase tracking-widest flex items-center gap-2 mb-2">
                        <Bed size={16} /> Luxury Stays
                    </span>
                    <h1 className="text-3xl md:text-5xl font-serif font-bold text-white">Hotels & Villas</h1>
                    <p className="text-gray-400 mt-2 max-w-lg">Hand-picked accommodations for your perfect Lombok getaway.</p>
                </div>

                {/* Filter Tabs */}
                <div className="flex bg-white/5 p-1 rounded-xl border border-white/10">
                    {['All', 'Hotel', 'Villa', 'Resort'].map(type => (
                        <button
                            key={type}
                            onClick={() => setFilterType(type)}
                            className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                                filterType === type 
                                ? 'bg-neonCyan text-deepBlue shadow-[0_0_10px_rgba(0,242,255,0.4)]' 
                                : 'text-gray-400 hover:text-white'
                            }`}
                        >
                            {type}
                        </button>
                    ))}
                </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredItems.map((item, index) => (
                    <motion.div 
                        key={item.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-[#0f172a] rounded-2xl overflow-hidden border border-white/10 hover:border-neonCyan/30 group shadow-lg"
                    >
                        <div className="h-64 relative overflow-hidden">
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                            <div className="absolute top-4 right-4 bg-black/60 backdrop-blur px-2 py-1 rounded-lg text-white text-xs font-bold flex items-center gap-1">
                                <Star size={12} className="text-yellow-400 fill-yellow-400" /> {item.rating}
                            </div>
                            <div className="absolute bottom-4 left-4">
                                <span className="bg-neonCyan text-deepBlue text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">{item.type}</span>
                            </div>
                        </div>

                        <div className="p-6">
                            <h3 className="text-xl font-bold text-white mb-1 group-hover:text-neonCyan transition-colors">{item.name}</h3>
                            <p className="text-gray-400 text-sm flex items-center gap-1 mb-4">
                                <MapPin size={14} /> {item.location}
                            </p>

                            <div className="flex flex-wrap gap-2 mb-6">
                                {item.amenities.slice(0, 3).map(am => (
                                    <span key={am} className="text-xs text-gray-300 bg-white/5 px-2 py-1 rounded border border-white/5 flex items-center gap-1">
                                        <Check size={10} className="text-neonCyan" /> {am}
                                    </span>
                                ))}
                            </div>

                            <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                                <div>
                                    <p className="text-xs text-gray-500 uppercase">Starts from</p>
                                    <p className="text-lg font-bold text-white">{convertPrice(item.pricePerNightIdr)} <span className="text-xs font-normal text-gray-400">/night</span></p>
                                </div>
                                <button 
                                    onClick={() => handleBook(item.id)}
                                    className="px-6 py-2 bg-white/10 hover:bg-neonCyan hover:text-deepBlue text-white font-bold rounded-lg transition-all border border-white/10"
                                >
                                    Book
                                </button>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    </section>
  );
};
