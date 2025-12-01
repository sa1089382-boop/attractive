

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, Eye, Filter, SlidersHorizontal, ArrowRight, CheckCircle } from 'lucide-react';
import { PACKAGES } from '../constants';
import { useApp } from '../context/AppContext';
import { PackageModal } from './PackageModal';
import { TourPackage } from '../types';

interface PackagesProps {
  isFullPage?: boolean;
}

export const Packages: React.FC<PackagesProps> = ({ isFullPage = false }) => {
  const { convertPrice, searchQuery, navigateTo, setBookingPackageId } = useApp();
  const [selectedPkg, setSelectedPkg] = useState<TourPackage | null>(null);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(['All']);

  // Filter Logic
  const categories = ['All', ...Array.from(new Set(PACKAGES.map(p => p.category)))];
  
  const toggleCategory = (category: string) => {
    if (category === 'All') {
      setSelectedCategories(['All']);
      return;
    }

    setSelectedCategories(prev => {
      // If 'All' is selected, clear it and start with the new category
      if (prev.includes('All')) {
        return [category];
      }

      // If category is already selected, remove it
      if (prev.includes(category)) {
        const newSelection = prev.filter(c => c !== category);
        // If no categories remain, select 'All'
        return newSelection.length === 0 ? ['All'] : newSelection;
      }

      // Add category
      return [...prev, category];
    });
  };
  
  const filteredPackages = PACKAGES.filter(pkg => {
    const matchesCategory = selectedCategories.includes('All') || selectedCategories.includes(pkg.category);
    const matchesSearch = pkg.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          pkg.highlights.some(h => h.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  // Limit for home page
  const displayPackages = isFullPage ? filteredPackages : PACKAGES.slice(0, 3);

  const handleBookNow = (pkgId: string) => {
    setBookingPackageId(pkgId);
    // Smooth scroll to booking section
    const bookingSection = document.getElementById('booking');
    if (bookingSection) {
        // Offset for header
        const yOffset = -80; 
        const y = bookingSection.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
    } else {
        // If not on a page with booking form, navigate home then scroll (simplified)
        navigateTo('home');
        setTimeout(() => {
             const bookingSection = document.getElementById('booking');
             if(bookingSection) bookingSection.scrollIntoView({ behavior: 'smooth' });
        }, 500);
    }
  };

  return (
    <section id="packages" className={`relative bg-[#0f172a] ${isFullPage ? 'pt-32 pb-24 min-h-screen' : 'py-24'}`}>
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#00f2ff_1px,transparent_1px)] [background-size:20px_20px]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <header className="text-center mb-12">
          <span className="text-neonCyan text-sm uppercase tracking-widest font-bold">{isFullPage ? 'Explore All' : 'Best Offers'}</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mt-2">
            {isFullPage ? 'All Tour Packages' : 'Featured Tour Packages'}
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto font-light">
            {isFullPage 
              ? "Find the perfect itinerary for your style, from adventurous treks to relaxing beach escapes." 
              : "Choose from our exclusive selection of premium Lombok experiences."}
          </p>
        </header>

        {isFullPage && (
          <div className="mb-12 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 no-scrollbar">
              <Filter size={18} className="text-neonCyan shrink-0" />
              {categories.map(cat => {
                const isActive = selectedCategories.includes(cat);
                return (
                  <button
                    key={cat}
                    onClick={() => toggleCategory(cat)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                      isActive 
                        ? 'bg-neonCyan text-deepBlue font-bold shadow-[0_0_10px_rgba(0,242,255,0.4)]' 
                        : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
            <div className="text-gray-400 text-sm">
              Showing {filteredPackages.length} results
            </div>
          </div>
        )}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayPackages.map((pkg, index) => (
            <motion.article
              key={pkg.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group bg-deepBlue rounded-2xl overflow-hidden hover:shadow-[0_0_30px_rgba(0,242,255,0.15)] transition-all duration-300 flex flex-col border border-white/5 hover:border-neonCyan/30 relative"
              itemScope
              itemType="https://schema.org/Product"
            >
              <div className="relative h-64 overflow-hidden cursor-pointer" onClick={() => setSelectedPkg(pkg)}>
                <img 
                  src={pkg.image} 
                  alt={`Tour Package: ${pkg.title} - Lombok Attractive`} 
                  itemProp="image"
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur text-white px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                  <Clock size={12} className="text-neonCyan" /> {pkg.duration}
                </div>
                <div className="absolute inset-0 bg-deepBlue/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="bg-neonCyan/90 backdrop-blur text-deepBlue font-bold px-6 py-2 rounded-full text-sm flex items-center gap-2 transform scale-90 group-hover:scale-100 transition-transform">
                        <Eye size={16} /> View Details
                    </span>
                </div>
              </div>
              
              <div className="p-6 flex flex-col flex-1">
                <div className="mb-3">
                     <span className="text-[10px] font-bold uppercase tracking-wider text-neonCyan border border-neonCyan/30 px-2 py-1 rounded">
                        {pkg.category}
                     </span>
                </div>
                <h3 itemProp="name" className="text-xl font-bold text-white mb-2 group-hover:text-neonCyan transition-colors font-serif line-clamp-1 cursor-pointer" onClick={() => setSelectedPkg(pkg)}>
                    {pkg.title}
                </h3>
                <p itemProp="description" className="text-gray-400 text-sm mb-4 line-clamp-2">
                  {pkg.highlights.join(' • ')}
                </p>
                
                <div className="mt-auto pt-4 border-t border-white/5 flex flex-col gap-4" itemProp="offers" itemScope itemType="https://schema.org/Offer">
                  <meta itemProp="priceCurrency" content="IDR" />
                  <meta itemProp="availability" content="https://schema.org/InStock" />
                  <div className="flex items-center justify-between">
                     <div className="flex flex-col">
                        <span className="text-[10px] text-gray-500 uppercase tracking-wider">Starting from</span>
                        <span itemProp="price" className="text-lg font-bold text-white">{convertPrice(pkg.basePriceIdr)}</span>
                     </div>
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="grid grid-cols-2 gap-3">
                    <button 
                        onClick={() => setSelectedPkg(pkg)}
                        className="py-2.5 rounded-xl border border-white/10 text-white font-medium hover:bg-white/5 transition-colors text-sm"
                    >
                        View Details
                    </button>
                    <button 
                        onClick={() => handleBookNow(pkg.id)}
                        className="relative py-2.5 rounded-xl bg-neonCyan text-deepBlue font-bold hover:bg-white transition-all shadow-[0_0_15px_rgba(0,242,255,0.2)] hover:shadow-[0_0_20px_rgba(0,242,255,0.5)] text-sm flex items-center justify-center gap-2 group/btn overflow-hidden"
                    >
                        {/* Shine Effect */}
                        <div className="absolute inset-0 -translate-x-full group-hover/btn:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/40 to-transparent z-10" />
                        
                        <span className="relative z-20 flex items-center gap-1">
                            Book Now <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                        </span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {!isFullPage && (
          <div className="mt-12 text-center">
            <button 
              onClick={() => navigateTo('packages')}
              className="px-8 py-3 border border-neonCyan text-neonCyan hover:bg-neonCyan hover:text-deepBlue font-bold rounded-full transition-all uppercase tracking-wider text-sm"
            >
              View All Packages
            </button>
          </div>
        )}

        <PackageModal pkg={selectedPkg} onClose={() => setSelectedPkg(null)} />
      </div>
    </section>
  );
};
