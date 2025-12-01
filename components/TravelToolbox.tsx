import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calculator, Languages, Info, ArrowRightLeft, Copy, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CURRENCY_RATES, PHRASEBOOK, ETIQUETTE_TIPS } from '../constants';

interface TravelToolboxProps {
  isOpen?: boolean; // Made optional to prevent crash if not passed immediately, but logic in App.tsx handles it
  onClose?: () => void;
}

export const TravelToolbox: React.FC<TravelToolboxProps> = ({ isOpen = false, onClose }) => {
  const { currency, setCurrency, convertPrice } = useApp();
  const [activeTab, setActiveTab] = useState<'currency' | 'phrasebook' | 'etiquette'>('currency');
  
  // Currency State
  const [amount, setAmount] = useState<number>(1);
  const [sourceCurr, setSourceCurr] = useState('USD');
  const [targetCurr, setTargetCurr] = useState('IDR');

  // Phrasebook State
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const calculateConversion = () => {
    // Simple conversion based on IDR base rates in constants
    // If source is IDR
    if (sourceCurr === 'IDR') {
        const rate = CURRENCY_RATES[targetCurr as keyof typeof CURRENCY_RATES] || 1;
        return (amount * rate).toLocaleString(undefined, { maximumFractionDigits: 2 });
    }
    // If target is IDR
    if (targetCurr === 'IDR') {
        const rate = CURRENCY_RATES[sourceCurr as keyof typeof CURRENCY_RATES] || 1;
        return (amount / rate).toLocaleString(undefined, { maximumFractionDigits: 0 });
    }
    // Cross rate
    const rateToIdr = 1 / (CURRENCY_RATES[sourceCurr as keyof typeof CURRENCY_RATES] || 1);
    const rateFinal = rateToIdr * (CURRENCY_RATES[targetCurr as keyof typeof CURRENCY_RATES] || 1);
    return (amount * rateFinal).toLocaleString(undefined, { maximumFractionDigits: 2 });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 pointer-events-none"
        >
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm pointer-events-auto" onClick={onClose} />
            
            <motion.div 
                className="bg-[#0f172a] border border-white/10 w-full max-w-md max-h-[80vh] rounded-2xl shadow-2xl overflow-hidden pointer-events-auto flex flex-col"
            >
                {/* Header */}
                <div className="p-4 border-b border-white/10 flex justify-between items-center bg-white/5">
                    <h2 className="text-white font-serif font-bold text-lg">Travel Toolbox</h2>
                    <button onClick={onClose} className="p-1 hover:bg-white/10 rounded-full transition-colors text-white">
                        <X size={20} />
                    </button>
                </div>

                {/* Tabs */}
                <div className="flex border-b border-white/10">
                    {[
                        { id: 'currency', icon: Calculator, label: 'Converter' },
                        { id: 'phrasebook', icon: Languages, label: 'Phrases' },
                        { id: 'etiquette', icon: Info, label: 'Etiquette' },
                    ].map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id as any)}
                            className={`flex-1 py-3 text-sm font-bold flex items-center justify-center gap-2 transition-colors ${
                                activeTab === tab.id 
                                ? 'bg-neonCyan/10 text-neonCyan border-b-2 border-neonCyan' 
                                : 'text-gray-400 hover:text-white hover:bg-white/5'
                            }`}
                        >
                            <tab.icon size={16} /> {tab.label}
                        </button>
                    ))}
                </div>

                {/* Content */}
                <div className="p-6 overflow-y-auto custom-scrollbar">
                    
                    {/* CURRENCY CONVERTER */}
                    {activeTab === 'currency' && (
                        <div className="space-y-6">
                            <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                                <label className="text-xs text-gray-400 uppercase font-bold mb-2 block">Amount</label>
                                <input 
                                    type="number" 
                                    value={amount} 
                                    onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
                                    className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-3 text-2xl font-bold text-white focus:border-neonCyan focus:outline-none"
                                />
                            </div>

                            <div className="flex items-center gap-4">
                                <select 
                                    value={sourceCurr} 
                                    onChange={(e) => setSourceCurr(e.target.value)}
                                    className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-bold"
                                >
                                    {Object.keys(CURRENCY_RATES).map(c => <option key={c} value={c} className="text-black">{c}</option>)}
                                </select>
                                <ArrowRightLeft className="text-neonCyan" />
                                <select 
                                    value={targetCurr} 
                                    onChange={(e) => setTargetCurr(e.target.value)}
                                    className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-bold"
                                >
                                    {Object.keys(CURRENCY_RATES).map(c => <option key={c} value={c} className="text-black">{c}</option>)}
                                </select>
                            </div>

                            <div className="bg-neonCyan/10 p-6 rounded-xl border border-neonCyan/30 text-center">
                                <p className="text-xs text-neonCyan uppercase font-bold mb-1">Converted Amount</p>
                                <p className="text-3xl font-bold text-white">{calculateConversion()} <span className="text-sm text-gray-400">{targetCurr}</span></p>
                            </div>
                        </div>
                    )}

                    {/* PHRASEBOOK */}
                    {activeTab === 'phrasebook' && (
                        <div className="space-y-4">
                            {PHRASEBOOK.map((item, index) => (
                                <div key={index} className="bg-white/5 p-4 rounded-xl border border-white/10 flex justify-between items-center group hover:border-neonCyan/30 transition-colors">
                                    <div>
                                        <p className="text-white font-bold text-lg">{item.indonesian}</p>
                                        <p className="text-gray-400 text-xs italic">{item.pronunciation}</p>
                                        <p className="text-neonCyan text-sm font-medium mt-1">{item.english}</p>
                                    </div>
                                    <button 
                                        onClick={() => handleCopy(item.indonesian, index)}
                                        className="p-2 bg-white/5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
                                    >
                                        {copiedIndex === index ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* ETIQUETTE */}
                    {activeTab === 'etiquette' && (
                        <div className="space-y-4">
                             {ETIQUETTE_TIPS.map((tip, index) => (
                                 <div key={index} className="flex gap-4 bg-white/5 p-4 rounded-xl border border-white/10">
                                     <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${tip.type === 'do' ? 'bg-green-500/20 text-green-500' : 'bg-red-500/20 text-red-500'}`}>
                                         {tip.type === 'do' ? <Check size={20} /> : <X size={20} />}
                                     </div>
                                     <div>
                                         <h4 className={`font-bold ${tip.type === 'do' ? 'text-green-400' : 'text-red-400'}`}>
                                             {tip.type === 'do' ? 'Do' : "Don't"}
                                         </h4>
                                         <p className="text-gray-300 text-sm leading-relaxed">{tip.text}</p>
                                     </div>
                                 </div>
                             ))}
                        </div>
                    )}
                </div>
            </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};