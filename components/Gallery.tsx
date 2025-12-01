
import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Instagram, ChevronLeft, ChevronRight, X, Maximize2, ZoomIn, Play, MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext';

const destinations = [
  { title: "Gili Trawangan", location: "North Lombok", img: "https://picsum.photos/id/1038/800/800" },
  { title: "Pink Beach", location: "East Lombok", img: "https://picsum.photos/id/106/800/800" },
  { title: "Senaru Waterfall", location: "North Lombok", img: "https://picsum.photos/id/1039/800/800" },
  { title: "Mandalika Circuit", location: "Central Lombok", img: "https://picsum.photos/id/1015/800/800" },
  { title: "Sasak Village", location: "Central Lombok", img: "https://picsum.photos/id/1025/800/800" },
  { title: "Mount Rinjani", location: "North Lombok", img: "https://picsum.photos/id/1018/800/600" },
  { title: "Kuta Beach", location: "South Lombok", img: "https://picsum.photos/id/1019/800/600" },
  { title: "Selong Belanak", location: "South Lombok", img: "https://picsum.photos/id/1021/800/600" },
  { title: "Gili Air", location: "North Lombok", img: "https://picsum.photos/id/1024/800/600" },
];

// --- Lazy Loading Component ---
const ProgressiveImage: React.FC<{ src: string; alt: string; className?: string; onClick?: () => void }> = ({ src, alt, className, onClick }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [shouldLoad, setShouldLoad] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setShouldLoad(true);
                observer.disconnect();
            }
        });
    }, { rootMargin: '200px' });

    if (containerRef.current) {
        observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Generate low-res thumbnail URL
  const tinySrc = useMemo(() => {
      // Handle Unsplash
      if (src.includes('unsplash.com')) {
          return src.replace(/w=\d+/, 'w=50').replace(/q=\d+/, 'q=30');
      }
      // Handle Picsum
      if (src.includes('picsum.photos')) {
          // Replace dimensions at the end of the URL (e.g., /800/800 -> /50/50)
          return src.replace(/\/\d+\/\d+$/, '/50/50');
      }
      return src; // Fallback
  }, [src]);

  return (
    <div 
      ref={containerRef} 
      onClick={onClick}
      className={`relative overflow-hidden w-full h-full bg-deepBlue/20 ${className}`}
    >
      {/* Low Res Placeholder */}
      <img
        src={tinySrc}
        alt={alt}
        className={`absolute inset-0 w-full h-full object-cover filter blur-xl scale-110 transition-opacity duration-700 ${isLoaded ? 'opacity-0' : 'opacity-100'}`}
        aria-hidden="true"
      />
      
      {/* High Res Image */}
      {shouldLoad && (
        <img
          src={src}
          alt={alt}
          onLoad={() => setIsLoaded(true)}
          className={`relative z-10 w-full h-full object-cover transition-all duration-700 ease-in-out group-hover:scale-110 ${
            isLoaded ? 'opacity-100 blur-0' : 'opacity-0 blur-lg'
          }`}
        />
      )}
      
      {/* Hover Overlay */}
      <div className="absolute inset-0 z-20 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
         <div className="bg-black/50 backdrop-blur-sm p-3 rounded-full text-white transform scale-0 group-hover:scale-100 transition-transform duration-300 shadow-[0_0_15px_rgba(0,242,255,0.5)] border border-neonCyan/30">
            <Maximize2 size={24} className="text-neonCyan" />
         </div>
      </div>
    </div>
  );
};

// --- Lightbox Component ---
const Lightbox: React.FC<{ 
    item: typeof destinations[0]; 
    isOpen: boolean; 
    onClose: () => void;
    onNext: () => void;
    onPrev: () => void;
}> = ({ item, isOpen, onClose, onNext, onPrev }) => {
    
    useEffect(() => {
        if (!isOpen) return;
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
            if (e.key === 'ArrowRight') onNext();
            if (e.key === 'ArrowLeft') onPrev();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, onClose, onNext, onPrev]);

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
            >
                <button onClick={onClose} className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors p-2 z-20 bg-white/10 rounded-full">
                    <X size={24} />
                </button>

                <button onClick={onPrev} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white p-4 bg-white/5 hover:bg-white/10 rounded-full transition-all z-20 group">
                    <ChevronLeft size={32} className="group-hover:-translate-x-1 transition-transform" />
                </button>

                <button onClick={onNext} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white p-4 bg-white/5 hover:bg-white/10 rounded-full transition-all z-20 group">
                    <ChevronRight size={32} className="group-hover:translate-x-1 transition-transform" />
                </button>

                <motion.div 
                    key={item.title}
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    className="relative max-w-6xl max-h-[85vh] w-full flex flex-col items-center"
                >
                    <div className="relative w-full h-full rounded-lg overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-white/10">
                        <img src={item.img} alt={item.title} className="w-full h-auto max-h-[80vh] object-contain mx-auto" />
                    </div>
                    <div className="mt-6 text-center">
                        <h3 className="text-2xl font-serif font-bold text-white">{item.title}</h3>
                        <p className="text-neonCyan text-sm uppercase tracking-widest mt-1 flex items-center justify-center gap-1">
                            <MapPin size={14} /> {item.location}
                        </p>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}

// --- Video Modal Component ---
const VideoModal: React.FC<{ isOpen: boolean; onClose: () => void; videoId: string }> = ({ isOpen, onClose, videoId }) => {
    if (!isOpen) return null;
    return (
        <AnimatePresence>
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[110] bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
                onClick={onClose}
            >
                 <button onClick={onClose} className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors p-2 z-20 bg-white/10 rounded-full">
                    <X size={24} />
                </button>
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    className="w-full max-w-5xl aspect-video rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-black relative"
                    onClick={(e) => e.stopPropagation()}
                >
                    <iframe 
                        width="100%" 
                        height="100%" 
                        src={`https://www.youtube.com/embed/${videoId}?autoplay=1&controls=1&rel=0&modestbranding=1`} 
                        title="YouTube video player" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                        allowFullScreen
                        className="w-full h-full"
                    ></iframe>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}

interface GalleryProps {
    isFullPage?: boolean;
}

export const Gallery: React.FC<GalleryProps> = ({ isFullPage = false }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [videoId, setVideoId] = useState("ysz5S6PUM-U");
  const [itemsPerPage, setItemsPerPage] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);

  // Responsive Carousel Logic
  useEffect(() => {
    const handleResize = () => {
        if (window.innerWidth >= 1024) setItemsPerPage(3);
        else if (window.innerWidth >= 768) setItemsPerPage(2);
        else setItemsPerPage(1);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Clamp current index on resize
  useEffect(() => {
    const maxIndex = Math.max(0, destinations.length - itemsPerPage);
    if (currentIndex > maxIndex) {
        setCurrentIndex(maxIndex);
    }
  }, [itemsPerPage, currentIndex]);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => {
        const maxIndex = destinations.length - itemsPerPage;
        return prev < maxIndex ? prev + 1 : 0;
    });
  }, [itemsPerPage]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => {
        const maxIndex = destinations.length - itemsPerPage;
        return prev > 0 ? prev - 1 : maxIndex;
    });
  }, [itemsPerPage]);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  
  const nextLightbox = () => {
      if (lightboxIndex !== null) {
          setLightboxIndex((lightboxIndex + 1) % destinations.length);
      }
  }

  const prevLightbox = () => {
      if (lightboxIndex !== null) {
          setLightboxIndex((lightboxIndex - 1 + destinations.length) % destinations.length);
      }
  }

  return (
    <section id="gallery" className={`bg-[#0b1120] relative overflow-hidden ${isFullPage ? 'pt-28 pb-16 min-h-screen' : 'py-20 md:py-28'}`}>
       {/* Decorative Background */}
       <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none">
            <div className="absolute top-1/3 left-0 w-96 h-96 bg-neonBlue/10 rounded-full blur-[100px]" />
            <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-neonCyan/10 rounded-full blur-[100px]" />
       </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 md:mb-12">
            <div className="text-left">
                <span className="text-neonCyan text-xs md:text-sm uppercase tracking-widest font-bold flex items-center gap-2">
                    <ZoomIn size={14} /> Visual Journey
                </span>
                <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mt-3 mb-2">
                    {isFullPage ? 'Destination Gallery' : 'Capturing Paradise'}
                </h2>
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 mt-4">
                    <p className="text-gray-400 text-sm md:text-base max-w-lg">
                        Swipe through our curated collection of Lombok's most breathtaking landscapes and hidden gems.
                    </p>
                    
                    {/* Watch Film Button */}
                    <button 
                        onClick={() => {
                            setVideoId("ysz5S6PUM-U");
                            setIsVideoOpen(true);
                        }}
                        className="inline-flex items-center gap-2 px-6 py-2.5 bg-white/10 hover:bg-neonCyan hover:text-deepBlue text-white rounded-full transition-all border border-white/20 text-sm font-bold group w-fit shadow-[0_0_15px_rgba(255,255,255,0.05)] hover:shadow-[0_0_20px_rgba(0,242,255,0.4)] backdrop-blur-sm"
                    >
                        <div className="w-8 h-8 rounded-full bg-neonCyan text-deepBlue flex items-center justify-center group-hover:bg-deepBlue group-hover:text-neonCyan transition-colors shadow-lg">
                            <Play size={14} fill="currentColor" className="ml-0.5" />
                        </div>
                        Watch Film
                    </button>
                </div>
            </div>

            {/* Carousel Controls */}
            <div className="flex items-center gap-2 mt-6 md:mt-0">
                <button 
                    onClick={prevSlide}
                    className="p-3 rounded-full border border-white/10 bg-white/5 text-white hover:bg-neonCyan hover:text-deepBlue hover:border-neonCyan transition-all group"
                >
                    <ChevronLeft size={20} className="group-hover:-translate-x-0.5 transition-transform" />
                </button>
                
                {/* Scroll Indicator Dots */}
                <div className="flex gap-1 mx-2">
                     {/* Calculate number of "pages" of slides approx */}
                    {Array.from({ length: Math.max(1, destinations.length - itemsPerPage + 1) }).map((_, i) => (
                         // Only show a few dots if many items
                         Math.abs(currentIndex - i) < 3 && (
                            <div 
                                key={i} 
                                className={`h-1.5 rounded-full transition-all duration-300 ${
                                    currentIndex === i
                                        ? 'w-6 bg-neonCyan' 
                                        : 'w-1.5 bg-white/20'
                                }`}
                            />
                         )
                    ))}
                </div>
                
                <button 
                    onClick={nextSlide}
                    className="p-3 rounded-full border border-white/10 bg-white/5 text-white hover:bg-neonCyan hover:text-deepBlue hover:border-neonCyan transition-all group"
                >
                    <ChevronRight size={20} className="group-hover:translate-x-0.5 transition-transform" />
                </button>
            </div>
        </div>

        {/* Carousel Container */}
        <div className="relative overflow-hidden" ref={containerRef}>
            <motion.div 
                className="flex gap-4 md:gap-6"
                animate={{ x: `-${currentIndex * (100 / itemsPerPage)}%` }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
                {destinations.map((dest, index) => {
                    const widthClass = itemsPerPage === 1 ? 'min-w-full' : itemsPerPage === 2 ? 'min-w-[calc(50%-12px)]' : 'min-w-[calc(33.333%-16px)]';
                    
                    return (
                        <motion.div
                            key={index}
                            className={`relative aspect-[4/5] md:aspect-[3/4] rounded-2xl overflow-hidden group cursor-pointer border border-white/5 hover:border-neonCyan hover:shadow-[0_0_20px_rgba(0,242,255,0.6)] hover:scale-[1.02] transition-all duration-500 z-10 hover:z-20 ${widthClass}`}
                            onClick={() => openLightbox(index)}
                        >
                            <ProgressiveImage src={dest.img} alt={dest.title} />
                            
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80" />
                            
                            <div className="absolute bottom-0 left-0 p-6 w-full transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                                <span className="text-neonCyan text-[10px] uppercase font-bold tracking-widest mb-1 block">
                                    {dest.location}
                                </span>
                                <h3 className="text-xl md:text-2xl font-serif font-bold text-white group-hover:text-neonCyan transition-colors">
                                    {dest.title}
                                </h3>
                            </div>
                        </motion.div>
                    );
                })}
            </motion.div>
        </div>

        {isFullPage && (
            <div className="mt-16 md:mt-24 text-center bg-white/5 rounded-3xl p-8 md:p-12 border border-white/10 relative overflow-hidden">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-500/20 to-transparent rounded-bl-full pointer-events-none" />
                
                <Instagram className="mx-auto text-neonCyan mb-4 drop-shadow-[0_0_10px_rgba(0,242,255,0.5)]" size={40} />
                <h3 className="text-2xl md:text-3xl font-serif font-bold text-white mb-2">Follow Our Journey</h3>
                <p className="text-gray-400 mb-8 max-w-md mx-auto">Join our community on Instagram for daily doses of paradise and travel inspiration. @lombokattractive</p>
                
                <div className="grid grid-cols-3 md:grid-cols-6 gap-2 md:gap-4">
                    {[1,2,3,4,5,6].map(i => (
                        <a href="#" key={i} className="aspect-square bg-gray-800 rounded-xl overflow-hidden relative group block hover:ring-2 ring-neonCyan transition-all transform hover:-translate-y-1">
                            <img src={`https://picsum.photos/id/${150 + i}/300/300`} alt="IG" className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity" />
                            <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                                <Instagram size={20} className="text-white" />
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        )}
      </div>

      {/* Render Lightbox Portal */}
      <Lightbox 
        isOpen={lightboxIndex !== null} 
        item={destinations[lightboxIndex || 0]} 
        onClose={closeLightbox}
        onNext={nextLightbox}
        onPrev={prevLightbox}
      />
      
      {/* Video Modal */}
      <VideoModal 
        isOpen={isVideoOpen} 
        onClose={() => setIsVideoOpen(false)} 
        videoId={videoId}
      />
    </section>
  );
};
