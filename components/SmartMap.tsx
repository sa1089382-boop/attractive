
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, X, Compass, Maximize, Rotate3D, Eye } from 'lucide-react';
import { MAP_LOCATIONS } from '../constants';
import { useApp } from '../context/AppContext';

export const SmartMap: React.FC = () => {
  const { navigateTo, t } = useApp();
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'map' | 'panorama'>('map');
  const [rotation, setRotation] = useState(0);

  // Constants for map perspective
  const MAP_TILT = 50; // degrees
  
  // Handlers
  const handlePinClick = (id: string) => {
    if (selectedLocation === id) {
      // Toggle off if clicking same
      setSelectedLocation(null);
    } else {
      setSelectedLocation(id);
    }
  };

  const handleOpenPanorama = () => {
    setViewMode('panorama');
  };

  const closePanorama = () => {
    setViewMode('map');
  };

  const activeLoc = MAP_LOCATIONS.find(l => l.id === selectedLocation);

  return (
    <section className="relative w-full h-screen bg-[#0b1120] overflow-hidden pt-20">
      
      {/* Background Grid & Stars */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,242,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,242,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] [transform:perspective(500px)_rotateX(60deg)] origin-top opacity-50" />
        <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-[#0b1120] to-transparent z-10" />
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-[#0b1120] to-transparent z-10" />
      </div>

      {/* Main Container */}
      <div className="relative z-20 w-full h-full flex flex-col items-center justify-center">
        
        {/* Header UI */}
        <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-24 left-0 right-0 text-center z-30 pointer-events-none"
        >
            <div className="inline-flex items-center gap-2 bg-black/40 backdrop-blur-md px-4 py-2 rounded-full border border-neonCyan/30 text-neonCyan mb-2">
                <Rotate3D size={16} className="animate-spin-slow" />
                <span className="text-xs font-bold uppercase tracking-widest">{t.smartMap || "Smart Map 3D"}</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-serif font-bold text-white drop-shadow-2xl">
                Explore Lombok <span className="text-transparent bg-clip-text bg-gradient-to-r from-neonCyan to-white">Interactively</span>
            </h1>
        </motion.div>

        {/* 3D Map Container */}
        <div className="relative w-full max-w-5xl aspect-square md:aspect-video flex items-center justify-center perspective-[1200px] overflow-visible">
            
            {/* The Map Plane */}
            <motion.div
                className="relative w-[800px] h-[600px] bg-[#1a2230] rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.5)] border-4 border-[#2a3b55] group"
                initial={{ rotateX: MAP_TILT, scale: 0.8, opacity: 0 }}
                animate={{ 
                    rotateX: viewMode === 'map' ? MAP_TILT : 0, 
                    scale: viewMode === 'map' ? 1 : 1.2, 
                    opacity: viewMode === 'map' ? 1 : 0,
                    rotateZ: rotation
                }}
                transition={{ duration: 1.2, type: 'spring' }}
                style={{ transformStyle: 'preserve-3d' }}
            >
                {/* Map Texture (Placeholder for Lombok Map) */}
                <div className="absolute inset-0 rounded-[20px] overflow-hidden opacity-80">
                     <img 
                        src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=2000" 
                        alt="Map Texture" 
                        className="w-full h-full object-cover filter contrast-125 saturate-50" 
                     />
                     <div className="absolute inset-0 bg-[#0f172a]/40 mix-blend-multiply" />
                     {/* Scanline Effect */}
                     <div className="absolute inset-0 bg-[linear-gradient(transparent_0%,rgba(0,242,255,0.05)_50%,transparent_100%)] bg-[size:100%_4px] animate-scan" />
                </div>

                {/* Pins */}
                {MAP_LOCATIONS.map((loc) => {
                    const isSelected = selectedLocation === loc.id;
                    return (
                        <motion.div
                            key={loc.id}
                            className="absolute cursor-pointer"
                            style={{ 
                                left: `${loc.x}%`, 
                                top: `${loc.y}%`,
                                transform: 'translate(-50%, -50%) translateZ(20px)', // Lift pin off map
                            }}
                            onClick={(e) => {
                                e.stopPropagation();
                                handlePinClick(loc.id);
                            }}
                        >
                            {/* Pin Stem/Marker - Counter rotated to face user */}
                            <motion.div 
                                className="relative flex flex-col items-center"
                                style={{ rotateX: -MAP_TILT }} // Counter-rotate to stand up
                                whileHover={{ scale: 1.2, y: -10 }}
                                animate={{ 
                                    scale: isSelected ? 1.4 : 1,
                                    y: isSelected ? -15 : 0
                                }}
                            >
                                <div className={`relative p-2 rounded-full border-2 transition-colors ${isSelected ? 'bg-neonCyan border-white' : 'bg-black/60 border-neonCyan hover:bg-neonCyan/20'}`}>
                                    <MapPin size={24} className={isSelected ? 'text-deepBlue' : 'text-neonCyan'} fill={isSelected ? 'currentColor' : 'none'} />
                                    
                                    {/* Ripple Effect */}
                                    <div className="absolute inset-0 rounded-full border border-neonCyan animate-ping opacity-75" />
                                </div>
                                
                                {/* Label */}
                                <div className={`mt-2 px-3 py-1 bg-black/80 backdrop-blur-sm rounded-lg border border-white/10 text-xs font-bold whitespace-nowrap transition-all ${isSelected ? 'text-neonCyan scale-110' : 'text-white opacity-0 group-hover:opacity-100'}`}>
                                    {loc.title}
                                </div>
                            </motion.div>

                            {/* Base Shadow on Map Surface */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-black/50 blur-md rounded-full -z-10" />
                        </motion.div>
                    );
                })}
            </motion.div>
        </div>

        {/* Info Card Overlay */}
        <AnimatePresence>
            {selectedLocation && activeLoc && viewMode === 'map' && (
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 50 }}
                    className="absolute bottom-8 right-4 md:right-8 md:bottom-auto md:top-1/3 w-[90vw] md:w-80 bg-[#0f172a]/90 backdrop-blur-xl border border-neonCyan/30 rounded-2xl p-5 shadow-[0_0_40px_rgba(0,0,0,0.5)] z-40"
                >
                    <button 
                        onClick={() => setSelectedLocation(null)}
                        className="absolute top-3 right-3 text-gray-400 hover:text-white"
                    >
                        <X size={18} />
                    </button>
                    
                    <div className="h-32 rounded-xl overflow-hidden mb-4 relative group cursor-pointer" onClick={handleOpenPanorama}>
                         <img src={activeLoc.img} alt={activeLoc.title} className="w-full h-full object-cover" />
                         <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                             <span className="text-white text-xs font-bold flex items-center gap-1"><Maximize size={14} /> 360 View</span>
                         </div>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-1">{activeLoc.title}</h3>
                    <p className="text-sm text-gray-400 mb-4 leading-relaxed">{activeLoc.desc}</p>
                    
                    <div className="grid grid-cols-2 gap-2">
                        <button 
                            onClick={handleOpenPanorama}
                            className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white py-2 rounded-lg text-sm font-bold transition-colors border border-white/10"
                        >
                            <Compass size={16} className="text-neonCyan" /> 360° View
                        </button>
                        <button 
                            onClick={() => {
                                // Find package related or general package page
                                navigateTo('packages');
                            }}
                            className="flex items-center justify-center gap-2 bg-neonCyan hover:bg-white text-deepBlue py-2 rounded-lg text-sm font-bold transition-colors shadow-[0_0_15px_rgba(0,242,255,0.3)]"
                        >
                            <Eye size={16} /> Visit
                        </button>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>

        {/* Panorama Viewer Modal */}
        <AnimatePresence>
            {viewMode === 'panorama' && activeLoc && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 z-50 bg-black flex items-center justify-center overflow-hidden"
                >
                    {/* Simulated 360 Image Container */}
                    <motion.div 
                        className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing"
                        drag="x"
                        dragConstraints={{ left: -1000, right: 0 }}
                    >
                        <img 
                            src={activeLoc.panorama} 
                            alt="Panorama" 
                            className="h-full w-auto max-w-none object-cover min-w-[200vw]"
                            draggable={false}
                        />
                    </motion.div>

                    {/* Overlay UI */}
                    <div className="absolute top-0 left-0 w-full p-6 flex justify-between items-start bg-gradient-to-b from-black/80 to-transparent pointer-events-none">
                        <div>
                            <span className="text-neonCyan font-bold uppercase tracking-widest text-xs flex items-center gap-2 mb-1">
                                <Rotate3D size={14} /> 360° Panorama
                            </span>
                            <h2 className="text-3xl font-serif font-bold text-white">{activeLoc.title}</h2>
                        </div>
                        <button 
                            onClick={closePanorama}
                            className="pointer-events-auto p-3 bg-white/10 hover:bg-white/20 rounded-full text-white backdrop-blur-md border border-white/10 transition-colors"
                        >
                            <X size={24} />
                        </button>
                    </div>

                    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 pointer-events-none">
                         <div className="flex items-center gap-2 bg-black/60 px-4 py-2 rounded-full backdrop-blur-sm border border-white/10 text-gray-300 text-sm">
                             <div className="w-1.5 h-1.5 bg-neonCyan rounded-full animate-pulse" />
                             Drag to look around
                         </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>

      </div>
    </section>
  );
};