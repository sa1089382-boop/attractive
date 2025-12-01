
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Anchor, Calendar, Clock, MapPin, Search, Ship, Star, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FASTBOATS } from '../constants';

export const Fastboat: React.FC = () => {
  const { convertPrice, setBookingPackageId } = useApp();
  const [route, setRoute] = useState('All');
  const [date, setDate] = useState('');

  const filteredBoats = FASTBOATS.filter(boat => {
    return route === 'All' || boat.route.includes(route);
  });

  const handleBook = (id: string) => {
    setBookingPackageId(id);
    const bookingSection = document.getElementById('booking');
    if (bookingSection) {
        bookingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="pt-28 pb-20 min-h-screen bg-[#0f172a] relative overflow-hidden">
        {/* Background Overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(0,100,255,0.1),_transparent_60%)]" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Header */}
            <div className="text-center mb-12">
                <span className="text-neonCyan text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 mb-2">
                    <Anchor size={16} /> Island Hopping
                </span>
                <h1 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4">Fastboat Tickets</h1>
                <p className="text-gray-400 max-w-2xl mx-auto">
                    The fastest and most comfortable way to travel between Bali, Lombok, and Gili Islands.
                </p>
            </div>

            {/* Search Widget */}
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl mb-12 shadow-2xl">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="relative">
                        <label className="text-xs text-gray-400 uppercase font-bold mb-1 block ml-1">Route</label>
                        <div className="relative">
                            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-neonCyan" size={18} />
                            <select 
                                value={route}
                                onChange={(e) => setRoute(e.target.value)}
                                className="w-full bg-black/30 border border-white/20 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:border-neonCyan appearance-none"
                            >
                                <option value="All">All Routes</option>
                                <option value="Padangbai">Bali (Padangbai) to Gili</option>
                                <option value="Serangan">Bali (Serangan) to Gili</option>
                                <option value="Bangsal">Bali to Lombok (Bangsal)</option>
                            </select>
                        </div>
                    </div>
                    <div className="relative">
                        <label className="text-xs text-gray-400 uppercase font-bold mb-1 block ml-1">Date</label>
                        <div className="relative">
                            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-neonCyan" size={18} />
                            <input 
                                type="date" 
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                                className="w-full bg-black/30 border border-white/20 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:border-neonCyan [color-scheme:dark]"
                            />
                        </div>
                    </div>
                    <div className="flex items-end">
                        <button className="w-full bg-neonCyan text-deepBlue font-bold py-3 rounded-xl hover:bg-white transition-colors flex items-center justify-center gap-2">
                            <Search size={18} /> Search Availability
                        </button>
                    </div>
                </div>
            </div>

            {/* Results Grid */}
            <div className="grid grid-cols-1 gap-6">
                {filteredBoats.map((boat, index) => (
                    <motion.div 
                        key={boat.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-deepBlue/50 border border-white/10 rounded-2xl overflow-hidden hover:border-neonCyan/30 transition-all group flex flex-col md:flex-row"
                    >
                        {/* Image */}
                        <div className="w-full md:w-1/3 h-48 md:h-auto relative overflow-hidden">
                            <img src={boat.image} alt={boat.operator} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                            <div className="absolute top-3 left-3 bg-white/90 text-deepBlue text-xs font-bold px-2 py-1 rounded flex items-center gap-1">
                                <Star size={12} className="fill-yellow-500 text-yellow-500" /> {boat.rating}
                            </div>
                        </div>

                        {/* Content */}
                        <div className="p-6 md:p-8 flex-1 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                            <div className="flex-1">
                                <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                                    <Ship size={20} className="text-neonCyan" /> {boat.operator}
                                </h3>
                                <p className="text-gray-300 mb-4">{boat.route}</p>
                                
                                <div className="flex items-center gap-6 text-sm text-gray-400">
                                    <div className="flex flex-col">
                                        <span className="text-xs font-bold uppercase mb-1">Departure</span>
                                        <span className="text-white font-bold text-lg">{boat.departureTime}</span>
                                    </div>
                                    <ArrowRight className="text-neonCyan" size={20} />
                                    <div className="flex flex-col">
                                        <span className="text-xs font-bold uppercase mb-1">Arrival</span>
                                        <span className="text-white font-bold text-lg">{boat.arrivalTime}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="w-full md:w-auto flex flex-col items-start md:items-end gap-3 border-t md:border-t-0 md:border-l border-white/10 pt-4 md:pt-0 md:pl-8">
                                <div className="text-left md:text-right">
                                    <p className="text-xs text-gray-400 uppercase">Price per person</p>
                                    <p className="text-2xl font-bold text-neonCyan">{convertPrice(boat.priceIdr)}</p>
                                </div>
                                <div className="text-xs text-gray-500 flex items-center gap-1">
                                    <Clock size={12} /> Daily Schedule
                                </div>
                                <button 
                                    onClick={() => handleBook(boat.id)}
                                    className="w-full md:w-auto px-8 py-3 bg-white/10 hover:bg-neonCyan hover:text-deepBlue text-white font-bold rounded-xl border border-white/20 transition-all"
                                >
                                    Book Now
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
