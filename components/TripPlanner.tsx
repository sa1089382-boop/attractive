
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  Map as MapIcon, 
  Calendar, 
  Wallet, 
  Compass, 
  Coffee, 
  Mountain, 
  Palmtree, 
  Check, 
  RefreshCw
} from 'lucide-react';
import { useApp } from '../context/AppContext';

// --- Types ---
type InterestType = 'Beach' | 'Culinary' | 'Adventure' | 'Culture' | 'Relaxation';
type BudgetType = 'Economy' | 'Standard' | 'Luxury';

interface PlannedDay {
  day: number;
  title: string;
  activities: { name: string; type: string }[];
  locations: string[];
}

interface TripResult {
  days: PlannedDay[];
  totalCostIdr: number;
  googleMapsUrl: string;
}

// --- Data & Logic ---

const INTERESTS: { id: InterestType; icon: any; label: string }[] = [
  { id: 'Beach', icon: Palmtree, label: 'Beach & Sea' },
  { id: 'Adventure', icon: Mountain, label: 'Adventure' },
  { id: 'Culture', icon: Compass, label: 'Culture' },
  { id: 'Culinary', icon: Coffee, label: 'Culinary' },
];

const BUDGETS: { id: BudgetType; label: string; range: string; multiplier: number }[] = [
  { id: 'Economy', label: 'Budget Friendly', range: 'Low Cost', multiplier: 600000 },
  { id: 'Standard', label: 'Comfort', range: 'Mid Range', multiplier: 1200000 },
  { id: 'Luxury', label: 'Premium', range: 'High End', multiplier: 3000000 },
];

// Simple Rule-Based Generator
const generateItinerary = (days: number, budget: BudgetType, interests: InterestType[]): TripResult => {
  const plan: PlannedDay[] = [];
  const locationsForMap: string[] = [];

  // Helper to add day
  const addDay = (dayNum: number, area: string, title: string, acts: string[]) => {
    plan.push({
      day: dayNum,
      title: `${area}: ${title}`,
      activities: acts.map(a => ({ name: a, type: 'Activity' })),
      locations: acts // simplified logic, using activity name as location query
    });
    locationsForMap.push(...acts);
  };

  // Logic Flow
  let currentDay = 1;

  // Day 1: Always Arrival + Relax or nearby culture
  if (interests.includes('Beach')) {
    addDay(currentDay++, "South Lombok", "Arrival & Sunset", ["Lombok International Airport", "Kuta Beach Lombok", "Merese Hill"]);
  } else {
    addDay(currentDay++, "Central Lombok", "Arrival & Tradition", ["Lombok International Airport", "Sade Village", "Ende Village"]);
  }

  // Middle Days logic
  while (currentDay < days) {
    const interest = interests[(currentDay - 2) % interests.length] || interests[0];

    if (interest === 'Beach') {
      if (budget === 'Luxury') {
         addDay(currentDay++, "Gili Islands", "Private Yacht & Snorkeling", ["Gili Trawangan", "Turtle Point Gili Meno", "Gili Air"]);
      } else {
         addDay(currentDay++, "Pink Beach", "Hidden Gems", ["Tanjung Luar Harbor", "Pink Beach Lombok", "Pulau Pasir"]);
      }
    } else if (interest === 'Adventure') {
      if (days >= 3 && currentDay + 1 <= days) {
         addDay(currentDay++, "North Lombok", "Waterfalls", ["Sendang Gile Waterfall", "Tiu Kelep Waterfall"]);
      } else {
         addDay(currentDay++, "Benang Stokel", "Jungle Trek", ["Benang Stokel Waterfall", "Benang Kelambu Waterfall"]);
      }
    } else if (interest === 'Culture') {
      addDay(currentDay++, "Mataram City", "History & Heritage", ["Narmada Park", "Islamic Center NTB", "Lingsar Temple"]);
    } else if (interest === 'Culinary') {
      addDay(currentDay++, "Local Flavors", "Gastronomy Tour", ["Ayam Taliwang Restaurant", "Sate Rembiga", "Mataram Street Food"]);
    } else {
       // Fallback
       addDay(currentDay++, "West Lombok", "Coastline Drive", ["Senggigi Beach", "Malimbu Hill", "Ghost Villa Viewpoint"]);
    }
  }

  // Last Day: Souvenirs & Departure
  if (currentDay <= days) {
      addDay(currentDay, "Departure", "Souvenirs & Goodbye", ["Banyumulek Pottery Village", "Sukarara Weaving Village", "Lombok International Airport"]);
  }

  // Cost Calculation
  const estimatedCost = days * BUDGETS.find(b => b.id === budget)!.multiplier;

  // Google Maps URL
  // https://www.google.com/maps/dir/?api=1&origin=Start&destination=End&waypoints=W1|W2
  const origin = "Lombok International Airport";
  // Filter out origin/destination from waypoints to avoid duplicates in rough logic
  const waypoints = [...new Set(locationsForMap)].filter(l => l !== origin).slice(0, 9); // Limit waypoints
  const destination = "Lombok International Airport";
  
  const mapUrl = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(destination)}&waypoints=${waypoints.map(w => encodeURIComponent(w)).join('|')}`;

  return {
    days: plan,
    totalCostIdr: estimatedCost,
    googleMapsUrl: mapUrl
  };
};

export const TripPlanner: React.FC = () => {
  const { convertPrice } = useApp();
  
  // State
  const [step, setStep] = useState<'input' | 'generating' | 'result'>('input');
  const [duration, setDuration] = useState(3);
  const [budget, setBudget] = useState<BudgetType>('Standard');
  const [selectedInterests, setSelectedInterests] = useState<InterestType[]>([]);
  const [result, setResult] = useState<TripResult | null>(null);

  const toggleInterest = (id: InterestType) => {
    setSelectedInterests(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleGenerate = () => {
    if (selectedInterests.length === 0) {
        // Fallback default
        setSelectedInterests(['Beach', 'Culture']);
        return; 
    }
    setStep('generating');
    
    // Simulate AI delay
    setTimeout(() => {
        const plan = generateItinerary(duration, budget, selectedInterests);
        setResult(plan);
        setStep('result');
    }, 2500);
  };

  const reset = () => {
    setStep('input');
    setResult(null);
  };

  return (
    <section className="min-h-screen pt-28 pb-20 bg-deepBlue relative overflow-hidden">
        {/* Background FX */}
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_rgba(0,242,255,0.1),_transparent_50%)]" />
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black to-transparent" />

        <div className="max-w-4xl mx-auto px-4 relative z-10">
            
            {/* Header */}
            <div className="text-center mb-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-neonCyan text-xs font-bold uppercase tracking-wider mb-4">
                    <Sparkles size={14} /> AI Trip Planner
                </div>
                <h1 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4">
                    Design Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-neonCyan to-neonBlue">Perfect Trip</span>
                </h1>
                <p className="text-gray-400 max-w-lg mx-auto">
                    Tell us your preferences, and our AI will craft a personalized day-by-day itinerary, budget estimate, and route map instantly.
                </p>
            </div>

            <div className="relative min-h-[500px]">
                <AnimatePresence mode="wait">
                    
                    {/* STEP 1: INPUT */}
                    {step === 'input' && (
                        <motion.div
                            key="input"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="bg-[#0f172a]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-10 shadow-2xl"
                        >
                            {/* Duration */}
                            <div className="mb-8">
                                <label className="block text-white font-bold mb-4 flex items-center gap-2">
                                    <Calendar className="text-neonCyan" size={20} /> How many days?
                                </label>
                                <div className="flex items-center gap-4">
                                    <input 
                                        type="range" 
                                        min="1" 
                                        max="14" 
                                        value={duration} 
                                        onChange={(e) => setDuration(parseInt(e.target.value))}
                                        className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer accent-neonCyan"
                                    />
                                    <span className="text-2xl font-bold text-white w-16 text-right">{duration} Days</span>
                                </div>
                            </div>

                            {/* Budget */}
                            <div className="mb-8">
                                <label className="block text-white font-bold mb-4 flex items-center gap-2">
                                    <Wallet className="text-neonCyan" size={20} /> What is your budget style?
                                </label>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                    {BUDGETS.map((b) => (
                                        <motion.button
                                            key={b.id}
                                            whileHover={{ scale: 1.02, borderColor: 'rgba(0,242,255,0.5)' }}
                                            whileTap={{ scale: 0.98 }}
                                            onClick={() => setBudget(b.id)}
                                            className={`p-4 rounded-xl border transition-all text-left group ${
                                                budget === b.id 
                                                ? 'bg-neonCyan/10 border-neonCyan' 
                                                : 'bg-white/5 border-white/10 hover:bg-white/10'
                                            }`}
                                        >
                                            <div className="flex justify-between items-center mb-1">
                                                <span className={`font-bold ${budget === b.id ? 'text-neonCyan' : 'text-white'}`}>{b.id}</span>
                                                {budget === b.id && <Check size={16} className="text-neonCyan" />}
                                            </div>
                                            <p className="text-xs text-gray-400">{b.range}</p>
                                        </motion.button>
                                    ))}
                                </div>
                            </div>

                            {/* Interests */}
                            <div className="mb-10">
                                <label className="block text-white font-bold mb-4 flex items-center gap-2">
                                    <Compass className="text-neonCyan" size={20} /> What are you interested in?
                                </label>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                    {INTERESTS.map((int) => (
                                        <motion.button
                                            key={int.id}
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            onClick={() => toggleInterest(int.id)}
                                            className={`p-4 rounded-xl border flex flex-col items-center justify-center gap-3 transition-all ${
                                                selectedInterests.includes(int.id)
                                                ? 'bg-neonCyan text-deepBlue border-neonCyan shadow-[0_0_15px_rgba(0,242,255,0.4)]'
                                                : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10'
                                            }`}
                                        >
                                            <motion.div
                                                animate={selectedInterests.includes(int.id) ? { rotate: [0, -10, 10, 0] } : {}}
                                                transition={{ duration: 0.5 }}
                                            >
                                                <int.icon size={24} />
                                            </motion.div>
                                            <span className="font-medium text-sm">{int.label}</span>
                                        </motion.button>
                                    ))}
                                </div>
                                {selectedInterests.length === 0 && (
                                    <p className="text-red-400 text-xs mt-2">* Please select at least one interest</p>
                                )}
                            </div>

                            <motion.button 
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={handleGenerate}
                                disabled={selectedInterests.length === 0}
                                className="w-full py-4 bg-gradient-to-r from-neonCyan to-neonBlue text-deepBlue font-bold text-lg rounded-xl hover:shadow-[0_0_20px_rgba(0,242,255,0.4)] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            >
                                <Sparkles size={20} /> Generate Itinerary
                            </motion.button>
                        </motion.div>
                    )}

                    {/* STEP 2: LOADING (Minimalist Bar) */}
                    {step === 'generating' && (
                        <motion.div
                            key="generating"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="flex flex-col items-center justify-center min-h-[400px]"
                        >
                            <div className="relative mb-12 w-64 h-2 bg-white/10 rounded-full overflow-hidden">
                                <motion.div 
                                    className="absolute top-0 left-0 h-full bg-neonCyan shadow-[0_0_15px_rgba(0,242,255,0.8)]"
                                    initial={{ width: 0 }}
                                    animate={{ width: "100%" }}
                                    transition={{ duration: 2.5, ease: "easeInOut" }}
                                />
                            </div>
                            
                            <motion.h2 
                                animate={{ opacity: [0.5, 1, 0.5] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                                className="text-2xl font-bold text-white mb-2"
                            >
                                Curating Your Journey...
                            </motion.h2>
                            <p className="text-gray-400">Finding the best spots for {duration} days of {budget} travel.</p>
                        </motion.div>
                    )}

                    {/* STEP 3: RESULT */}
                    {step === 'result' && result && (
                        <motion.div
                            key="result"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="bg-[#0f172a] border border-white/10 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row"
                        >
                            {/* Left: Summary */}
                            <div className="w-full md:w-1/3 bg-white/5 p-6 md:p-8 border-b md:border-b-0 md:border-r border-white/10 flex flex-col">
                                <div className="mb-6">
                                    <h3 className="text-xl font-bold text-white mb-1">Your Trip Summary</h3>
                                    <p className="text-sm text-gray-400">{duration} Days • {budget} Style</p>
                                </div>

                                <div className="space-y-4 mb-8">
                                    <div className="bg-black/30 p-4 rounded-xl border border-white/5">
                                        <p className="text-xs text-gray-400 uppercase mb-1">Estimated Cost</p>
                                        <p className="text-2xl font-bold text-neonCyan">{convertPrice(result.totalCostIdr)}</p>
                                        <p className="text-[10px] text-gray-500">*Excluding flights</p>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {selectedInterests.map(i => (
                                            <span key={i} className="text-xs bg-white/10 px-2 py-1 rounded-full text-gray-300">{i}</span>
                                        ))}
                                    </div>
                                </div>

                                <div className="mt-auto space-y-3">
                                    <a 
                                        href={result.googleMapsUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="w-full py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-colors border border-white/10 group"
                                    >
                                        <MapIcon size={18} className="group-hover:text-neonCyan transition-colors" /> View on Map
                                    </a>
                                    <button 
                                        onClick={() => {
                                            // Pre-fill booking form logic could go here
                                            const bookingSection = document.getElementById('booking');
                                            if (bookingSection) bookingSection.scrollIntoView({ behavior: 'smooth' });
                                        }}
                                        className="w-full py-3 bg-neonCyan text-deepBlue rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-white transition-colors shadow-[0_0_15px_rgba(0,242,255,0.3)]"
                                    >
                                        Book This Trip
                                    </button>
                                    <button 
                                        onClick={reset}
                                        className="w-full py-2 text-sm text-gray-500 hover:text-white flex items-center justify-center gap-2 transition-colors"
                                    >
                                        <RefreshCw size={14} /> Start Over
                                    </button>
                                </div>
                            </div>

                            {/* Right: Itinerary Timeline */}
                            <div className="w-full md:w-2/3 p-6 md:p-8 max-h-[600px] overflow-y-auto custom-scrollbar">
                                <h3 className="text-xl font-bold text-white mb-6 sticky top-0 bg-[#0f172a] z-10 py-2">Daily Itinerary</h3>
                                <div className="space-y-8 relative pl-4">
                                    <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-white/10" />
                                    
                                    {result.days.map((day, idx) => (
                                        <motion.div 
                                            key={day.day}
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: idx * 0.1 }}
                                            className="relative pl-8"
                                        >
                                            <div className="absolute left-0 top-0 w-6 h-6 rounded-full bg-deepBlue border-2 border-neonCyan text-[10px] font-bold text-white flex items-center justify-center z-10">
                                                {day.day}
                                            </div>
                                            
                                            <motion.div 
                                                whileHover={{ x: 5 }}
                                                className="bg-white/5 p-5 rounded-xl border border-white/5 hover:border-neonCyan/30 transition-colors"
                                            >
                                                <h4 className="text-lg font-bold text-white mb-3">{day.title}</h4>
                                                <ul className="space-y-2">
                                                    {day.activities.map((act, i) => (
                                                        <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                                                            <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-neonCyan shrink-0" />
                                                            {act.name}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </motion.div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    )}

                </AnimatePresence>
            </div>
        </div>
    </section>
  );
};