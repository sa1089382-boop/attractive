
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Car, Bike, Plane, CheckCircle, Users, Fuel, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { TRANSPORTS } from '../constants';

export const Transport: React.FC = () => {
  const { convertPrice, setBookingPackageId } = useApp();
  const [activeTab, setActiveTab] = useState<'Car' | 'Bike' | 'Transfer'>('Car');

  const filteredItems = TRANSPORTS.filter(item => item.type === activeTab);

  const handleBook = (id: string) => {
    setBookingPackageId(id);
    const bookingSection = document.getElementById('booking');
    if (bookingSection) {
        bookingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const tabs = [
    { id: 'Car', icon: Car, label: 'Car Rental' },
    { id: 'Bike', icon: Bike, label: 'Bike Rental' },
    { id: 'Transfer', icon: Plane, label: 'Airport Transfer' },
  ];

  return (
    <section className="pt-28 pb-20 min-h-screen bg-deepBlue relative overflow-hidden">
         {/* Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px]" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-12">
                <h1 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4">Transport Solutions</h1>
                <p className="text-gray-400 max-w-xl mx-auto mb-8">
                    Choose from our fleet of well-maintained vehicles for your comfortable journey around Lombok.
                </p>

                {/* Tabs */}
                <div className="inline-flex bg-white/5 p-1.5 rounded-2xl border border-white/10">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id as any)}
                            className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-all ${
                                activeTab === tab.id 
                                ? 'bg-neonCyan text-deepBlue font-bold shadow-lg' 
                                : 'text-gray-400 hover:text-white hover:bg-white/5'
                            }`}
                        >
                            <tab.icon size={18} />
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="space-y-6">
                {filteredItems.map((item, index) => (
                    <motion.div 
                        key={item.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-[#0f172a] border border-white/10 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-8 hover:border-neonCyan/30 transition-all group"
                    >
                        <div className="w-full md:w-1/3 h-56 rounded-xl overflow-hidden relative">
                             <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        </div>

                        <div className="flex-1 flex flex-col justify-center">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <span className="text-xs font-bold text-neonCyan uppercase tracking-widest mb-1 block">{item.type}</span>
                                    <h3 className="text-2xl font-bold text-white">{item.name}</h3>
                                </div>
                                <div className="text-right">
                                    <p className="text-2xl font-bold text-white">{convertPrice(item.priceIdr)}</p>
                                    <p className="text-xs text-gray-500 uppercase">Per {item.priceUnit}</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3 mb-6">
                                {item.features.map((feature, i) => (
                                    <div key={i} className="flex items-center gap-2 text-sm text-gray-300">
                                        <CheckCircle size={14} className="text-neonCyan" /> {feature}
                                    </div>
                                ))}
                                {item.capacity && (
                                    <div className="flex items-center gap-2 text-sm text-gray-300">
                                        <Users size={14} className="text-neonCyan" /> Capacity: {item.capacity} Pax
                                    </div>
                                )}
                            </div>

                            <button 
                                onClick={() => handleBook(item.id)}
                                className="w-full md:w-fit px-8 py-3 bg-white/10 hover:bg-neonCyan hover:text-deepBlue text-white font-bold rounded-xl border border-white/20 transition-all flex items-center justify-center gap-2"
                            >
                                Reserve Now <ArrowRight size={18} />
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    </section>
  );
};
