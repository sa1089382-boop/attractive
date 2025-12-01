
import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Globe, DollarSign, Moon, Sun, Search, ChevronDown, ArrowRight, Anchor, Bed, Car } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';

// Enhanced Mock Data for Mega Menu
const DESTINATIONS_DATA: Record<string, { name: string; img: string; desc: string }[]> = {
  'Lombok': [
    { name: 'Kuta Mandalika', img: 'https://images.unsplash.com/photo-1573790387438-4da905039392?q=80&w=400&auto=format&fit=crop', desc: 'World-class circuit & beaches' },
    { name: 'Mount Rinjani', img: 'https://images.unsplash.com/photo-1545559368-450f7514be0c?q=80&w=400&auto=format&fit=crop', desc: 'Majestic volcanic treks' },
    { name: 'Pink Beach', img: 'https://images.unsplash.com/photo-1596401057633-5b8d23467332?q=80&w=400&auto=format&fit=crop', desc: 'Rare pink sands' },
    { name: 'Senggigi', img: 'https://images.unsplash.com/photo-1596423058304-6a0559f6804a?q=80&w=400&auto=format&fit=crop', desc: 'Sunset & nightlife' },
  ],
  'Gili Islands': [
    { name: 'Gili Trawangan', img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=400&auto=format&fit=crop', desc: 'Party & turtles' },
    { name: 'Gili Air', img: 'https://images.unsplash.com/photo-1570784332176-1efe6e3626d6?q=80&w=400&auto=format&fit=crop', desc: 'Chill vibes' },
    { name: 'Gili Meno', img: 'https://images.unsplash.com/photo-1621532846988-75d3c887d903?q=80&w=400&auto=format&fit=crop', desc: 'Honeymoon paradise' },
    { name: 'Secret Gilis', img: 'https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?q=80&w=400&auto=format&fit=crop', desc: 'Untouched nature' },
  ],
  'Bali': [
    { name: 'Ubud', img: 'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?q=80&w=400&auto=format&fit=crop', desc: 'Culture & jungle' },
    { name: 'Nusa Penida', img: 'https://images.unsplash.com/photo-1598324789736-4861f89564a0?q=80&w=400&auto=format&fit=crop', desc: 'Dramatic cliffs' },
    { name: 'Uluwatu', img: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=400&auto=format&fit=crop', desc: 'Temples & surf' },
    { name: 'Canggu', img: 'https://images.unsplash.com/photo-1621532846988-75d3c887d903?q=80&w=400&auto=format&fit=crop', desc: 'Digital nomad hub' },
  ],
  'Komodo': [
    { name: 'Komodo Island', img: 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=80&w=400&auto=format&fit=crop', desc: 'Dragon habitat' },
    { name: 'Padar Island', img: 'https://images.unsplash.com/photo-1596401057633-5b8d23467332?q=80&w=400&auto=format&fit=crop', desc: 'Iconic viewpoints' },
    { name: 'Pink Beach', img: 'https://images.unsplash.com/photo-1596401057633-5b8d23467332?q=80&w=400&auto=format&fit=crop', desc: 'Snorkeling heaven' },
  ]
};

const REGIONS = Object.keys(DESTINATIONS_DATA);

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [selectedRegion, setSelectedRegion] = useState('Lombok');
  const [activeSection, setActiveSection] = useState('hero');
  
  const { language, setLanguage, currency, setCurrency, theme, toggleTheme, searchQuery, setSearchQuery, activePage, navigateTo, t } = useApp();
  const navRef = useRef<HTMLDivElement>(null);

  // Scroll Listener for Navbar Style
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Intersection Observer for Active Section Highlighting (Only on Home Page)
  useEffect(() => {
    if (activePage !== 'home') {
      setActiveSection('');
      return;
    }

    const sections = ['hero', 'about', 'gallery', 'packages', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3, rootMargin: "-20% 0px -50% 0px" } 
    );

    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [activePage]);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigateTo('packages');
      setIsOpen(false);
      setIsSearchOpen(false);
      setActiveDropdown(null);
    }
  };

  const handleNavigation = (id: string, path: any) => {
    if (activePage === 'home') {
      const element = document.getElementById(id);
      if (element) {
        // Adjust for header height
        const headerOffset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        
        window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
        });
        
        setActiveSection(id);
        setIsOpen(false);
        setActiveDropdown(null);
        return;
      }
    }
    // If not on home, or element not found (e.g. strict page navigation)
    navigateTo(path);
    setIsOpen(false);
    setActiveDropdown(null);
  };

  const navItems = [
    { 
      name: t.whoWeAre, // About
      id: 'about', 
      hasDropdown: true, 
      action: () => handleNavigation('about', 'about')
    },
    { 
      name: 'Destinations', 
      id: 'gallery', 
      hasDropdown: true,
      action: () => handleNavigation('gallery', 'gallery')
    },
    { 
      name: t.services, // Services
      id: 'services', 
      hasDropdown: true, 
      action: undefined
    },
    { 
      name: 'Packages', 
      id: 'packages', 
      hasDropdown: false, 
      action: () => handleNavigation('packages', 'packages') 
    },
    { 
      name: t.contactUs, 
      id: 'contact', 
      hasDropdown: false, 
      action: () => handleNavigation('contact', 'contact') 
    },
  ];

  // Dynamic Background Logic
  const getNavClasses = () => {
    if (isOpen) {
        // Mobile menu open: Darker, blurred
        return 'bg-white/90 dark:bg-black/80 backdrop-blur-xl border-b border-white/5 shadow-2xl py-2';
    }
    if (scrolled || activeDropdown) {
        // Scrolled or active dropdown: Semi-transparent with subtle blur
        return 'bg-white/70 dark:bg-[#0f172a]/60 backdrop-blur-md border-b border-white/5 shadow-sm py-2';
    }
    // Default: Transparent
    return 'bg-transparent py-4 border-b border-transparent';
  };

  return (
    <motion.nav
      ref={navRef}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed w-full z-50 transition-all duration-300 font-sans ${getNavClasses()}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex items-center justify-between transition-all duration-300 ${scrolled || isOpen ? 'h-16' : 'h-20'}`}>
          
          {/* Logo */}
          <div 
            className="flex-shrink-0 cursor-pointer z-50 flex items-center gap-2 group" 
            onClick={() => handleNavigation('hero', 'home')}
          >
            <div className="relative">
                <div className="absolute inset-0 bg-neonCyan blur opacity-20 group-hover:opacity-50 transition-opacity rounded-full"></div>
                <img 
                src="https://drive.google.com/thumbnail?id=1k8dCmfR8jwEAHQ9iO2JP-JMPL24swUHJ&sz=s400" 
                alt="Lombok Attractive" 
                className={`w-auto object-contain relative z-10 bg-white rounded p-1 transition-all duration-300 ${scrolled || isOpen ? 'h-8' : 'h-10'}`}
                />
            </div>
            <span className={`hidden lg:block font-serif font-bold text-lg tracking-wide transition-colors ${scrolled || activeDropdown || isOpen ? 'text-deepBlue dark:text-white' : 'text-white'}`}>
                Lombok Attractive
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center justify-center space-x-4 xl:space-x-6">
            {navItems.map((item) => {
              const isActive = activePage === item.id || (activePage === 'home' && activeSection === item.id) || activeDropdown === item.id;
              
              return (
                <div 
                  key={item.id}
                  className="relative"
                  onMouseEnter={() => item.hasDropdown && setActiveDropdown(item.id)}
                  onMouseLeave={() => item.hasDropdown && setActiveDropdown(null)}
                >
                  <button
                    onClick={() => {
                        if (item.action) item.action();
                    }}
                    className={`flex items-center gap-1.5 text-sm font-medium uppercase tracking-wider px-3 py-2 rounded-md transition-all duration-300 relative group ${
                      isActive
                        ? 'text-neonCyan' 
                        : scrolled || activeDropdown
                          ? 'text-gray-700 dark:text-gray-200 hover:text-neonCyan' 
                          : 'text-white/90 hover:text-white shadow-sm'
                    }`}
                  >
                    {item.name}
                    {item.hasDropdown && (
                      <ChevronDown 
                        size={14} 
                        className={`transition-transform duration-300 ${activeDropdown === item.id ? 'rotate-180' : ''}`} 
                      />
                    )}
                    {isActive && (
                        <motion.div 
                            layoutId="navIndicator"
                            className="absolute bottom-0 left-0 right-0 h-0.5 bg-neonCyan shadow-[0_0_10px_rgba(0,242,255,0.8)]"
                            initial={{ width: 0 }}
                            animate={{ width: '100%' }}
                        />
                    )}
                  </button>

                  <AnimatePresence>
                    {activeDropdown === item.id && (
                      <motion.div
                        initial={{ opacity: 0, y: 15, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.98 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="absolute top-full left-1/2 -translate-x-1/2 pt-6 w-auto min-w-[200px]"
                      >
                        {item.id === 'gallery' ? (
                          // MEGA MENU: Destinations
                          <div className="bg-white/80 dark:bg-[#0f172a]/95 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] rounded-2xl overflow-hidden flex w-[900px] border border-gray-200 dark:border-white/10 ring-1 ring-white/20">
                            {/* Region Selection (Left) */}
                            <div className="w-1/4 bg-gray-50 dark:bg-black/40 border-r border-gray-200 dark:border-white/5 p-4 flex flex-col">
                               <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 px-3">
                                   Select Region
                               </h3>
                               <ul className="space-y-1 flex-1">
                                   {REGIONS.map((region) => (
                                       <li key={region}>
                                           <button
                                               onMouseEnter={() => setSelectedRegion(region)}
                                               className={`w-full flex items-center justify-between text-left px-4 py-3 rounded-xl transition-all duration-200 group ${
                                                   selectedRegion === region 
                                                   ? 'bg-gradient-to-r from-neonCyan/20 to-transparent text-deepBlue dark:text-white font-bold border-l-4 border-neonCyan' 
                                                   : 'text-gray-600 dark:text-gray-400 hover:bg-black/5 dark:hover:bg-white/5 hover:text-deepBlue dark:hover:text-white border-l-4 border-transparent'
                                               }`}
                                           >
                                               {region}
                                               {selectedRegion === region && <motion.span layoutId="regionArrow"><ArrowRight size={14} className="text-neonCyan" /></motion.span>}
                                           </button>
                                       </li>
                                   ))}
                               </ul>
                            </div>
                            
                            {/* Destinations Grid (Right) */}
                             <div className="w-3/4 p-8 relative overflow-hidden">
                               <div className="absolute top-0 right-0 w-64 h-64 bg-neonCyan/5 rounded-full blur-[80px] pointer-events-none" />
                               <div className="flex justify-between items-end mb-6 relative z-10">
                                  <div>
                                    <h4 className="text-2xl font-serif font-bold text-gray-800 dark:text-white flex items-center gap-2">
                                        Explore {selectedRegion}
                                    </h4>
                                    <p className="text-gray-500 text-sm mt-1">Discover popular spots and hidden gems</p>
                                  </div>
                                  <button onClick={() => { handleNavigation('gallery', 'gallery'); setActiveDropdown(null); }} className="text-xs font-bold uppercase tracking-wider text-neonCyan hover:text-white transition-colors flex items-center gap-1">View All <ArrowRight size={12} /></button>
                               </div>
                               <div className="grid grid-cols-2 gap-4 relative z-10">
                                  {DESTINATIONS_DATA[selectedRegion].map((dest, idx) => (
                                      <motion.div
                                          key={dest.name}
                                          initial={{ opacity: 0, y: 10 }}
                                          animate={{ opacity: 1, y: 0 }}
                                          transition={{ delay: idx * 0.05 }}
                                          onClick={() => { handleNavigation('packages', 'packages'); setActiveDropdown(null); }}
                                          className="group relative h-28 rounded-xl overflow-hidden cursor-pointer border border-gray-200 dark:border-white/10 shadow-sm hover:shadow-lg hover:shadow-neonCyan/10 transition-all"
                                      >
                                          <img src={dest.img} alt={dest.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
                                          <div className="absolute bottom-0 left-0 w-full p-4">
                                              <span className="block text-white font-bold text-base group-hover:text-neonCyan transition-colors leading-tight">{dest.name}</span>
                                          </div>
                                      </motion.div>
                                  ))}
                               </div>
                            </div>
                          </div>
                        ) : item.id === 'services' ? (
                            // SERVICES DROPDOWN
                            <div className="bg-white dark:bg-[#0f172a] shadow-xl rounded-xl p-2 border border-gray-200 dark:border-white/10 min-w-[260px]">
                                <button onClick={() => { navigateTo('fastboat'); setActiveDropdown(null); }} className="block w-full text-left px-4 py-3 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-white/5 rounded-lg transition-colors group">
                                    <span className="font-bold flex items-center gap-2 group-hover:text-neonCyan transition-colors"><Anchor size={16} /> {t.fastboat}</span>
                                    <span className="text-xs text-gray-500 pl-6">Bali to Gili / Lombok</span>
                                </button>
                                <button onClick={() => { navigateTo('accommodation'); setActiveDropdown(null); }} className="block w-full text-left px-4 py-3 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-white/5 rounded-lg transition-colors group">
                                    <span className="font-bold flex items-center gap-2 group-hover:text-neonCyan transition-colors"><Bed size={16} /> {t.accommodation}</span>
                                    <span className="text-xs text-gray-500 pl-6">Luxury Villas & Hotels</span>
                                </button>
                                <button onClick={() => { navigateTo('transport'); setActiveDropdown(null); }} className="block w-full text-left px-4 py-3 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-white/5 rounded-lg transition-colors group">
                                    <span className="font-bold flex items-center gap-2 group-hover:text-neonCyan transition-colors"><Car size={16} /> {t.transport}</span>
                                    <span className="text-xs text-gray-500 pl-6">Rentals & Transfers</span>
                                </button>
                            </div>
                        ) : (
                          // Simple Dropdown (About)
                          <div className="bg-white dark:bg-[#0f172a] shadow-xl rounded-xl p-2 border border-gray-200 dark:border-white/10 min-w-[220px]">
                              {item.id === 'about' && (
                                  <>
                                    <button onClick={() => { handleNavigation('about', 'about'); setActiveDropdown(null); }} className="block w-full text-left px-4 py-3 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-white/5 rounded-lg transition-colors group">
                                        <span className="font-bold block group-hover:text-neonCyan transition-colors">Our Story</span>
                                        <span className="text-xs text-gray-500">Learn about our heritage</span>
                                    </button>
                                    <button onClick={() => { handleNavigation('blog', 'blog'); setActiveDropdown(null); }} className="block w-full text-left px-4 py-3 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-white/5 rounded-lg transition-colors group">
                                        <span className="font-bold block group-hover:text-neonCyan transition-colors">Blog & News</span>
                                        <span className="text-xs text-gray-500">Travel tips and guides</span>
                                    </button>
                                  </>
                              )}
                          </div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right Controls (Search, Theme, Mobile Toggle) */}
          <div className="flex items-center gap-2 md:gap-4">
             {/* Search */}
             <div className={`flex items-center transition-all duration-300 ${isSearchOpen ? 'bg-white/10 rounded-full pr-2' : ''}`}>
                <button 
                    onClick={() => setIsSearchOpen(!isSearchOpen)}
                    className={`p-2 rounded-full transition-colors ${scrolled || activeDropdown || isSearchOpen || isOpen ? 'text-gray-600 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-white/10' : 'text-white hover:bg-white/10'}`}
                >
                    <AnimatePresence mode="wait" initial={false}>
                        {isSearchOpen ? <motion.div key="close" initial={{rotate:-90,opacity:0}} animate={{rotate:0,opacity:1}} exit={{rotate:90,opacity:0}}><X size={20}/></motion.div> : <motion.div key="search" initial={{rotate:90,opacity:0}} animate={{rotate:0,opacity:1}} exit={{rotate:-90,opacity:0}}><Search size={20}/></motion.div>}
                    </AnimatePresence>
                </button>
                <AnimatePresence>
                    {isSearchOpen && (
                        <motion.form 
                            initial={{width:0,opacity:0}} animate={{width:200,opacity:1}} exit={{width:0,opacity:0}}
                            onSubmit={handleSearch}
                            className="overflow-hidden"
                        >
                            <input autoFocus type="text" placeholder="Search..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full bg-transparent border-none focus:ring-0 text-sm px-2 text-deepBlue dark:text-white placeholder-gray-500 focus:outline-none"/>
                        </motion.form>
                    )}
                </AnimatePresence>
             </div>

             {/* Theme */}
             <button onClick={toggleTheme} className={`hidden md:flex p-2 rounded-full transition-colors ${scrolled || activeDropdown ? 'text-gray-600 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-white/10' : 'text-white hover:bg-white/10'}`}>
                {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
             </button>

             {/* Mobile Menu */}
             <div className="lg:hidden flex items-center">
                 <button onClick={() => setIsOpen(!isOpen)} className={`p-2 rounded-md ${scrolled || activeDropdown || isOpen ? 'text-gray-800 dark:text-white' : 'text-white'}`}>
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                 </button>
             </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
              initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: '100vh' }} exit={{ opacity: 0, height: 0 }}
              className="fixed inset-0 top-0 bg-white dark:bg-[#0f172a] z-40 flex flex-col pt-24 px-6 lg:hidden overflow-y-auto"
          >
             <div className="flex flex-col space-y-1 pb-10">
                {navItems.map((item) => (
                    <div key={item.name} className="border-b border-gray-100 dark:border-white/5">
                        <button 
                            onClick={() => {
                                if (item.hasDropdown) {
                                    setActiveDropdown(activeDropdown === item.id ? null : item.id);
                                } else {
                                    if(item.action) item.action();
                                }
                            }}
                            className={`w-full flex justify-between items-center py-4 text-lg font-bold ${activePage === item.id ? 'text-neonCyan' : 'text-gray-900 dark:text-white'}`}
                        >
                            <span className="flex items-center gap-2">{item.name}</span>
                            {item.hasDropdown && <ChevronDown size={16} className={`transition-transform ${activeDropdown === item.id ? 'rotate-180' : ''}`} />}
                        </button>
                        
                        <AnimatePresence>
                            {item.hasDropdown && activeDropdown === item.id && (
                                <motion.div initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} className="overflow-hidden">
                                    {item.id === 'services' ? (
                                        <div className="pb-4 pl-4 flex flex-col gap-3">
                                            <button onClick={() => { navigateTo('fastboat'); setIsOpen(false); }} className="text-left text-gray-600 dark:text-gray-400 hover:text-neonCyan flex items-center gap-2"><Anchor size={14}/> Fastboat</button>
                                            <button onClick={() => { navigateTo('accommodation'); setIsOpen(false); }} className="text-left text-gray-600 dark:text-gray-400 hover:text-neonCyan flex items-center gap-2"><Bed size={14}/> Accommodation</button>
                                            <button onClick={() => { navigateTo('transport'); setIsOpen(false); }} className="text-left text-gray-600 dark:text-gray-400 hover:text-neonCyan flex items-center gap-2"><Car size={14}/> Transport</button>
                                        </div>
                                    ) : item.id === 'gallery' ? (
                                        <div className="pb-4 pl-4 space-y-4">
                                            {/* Mobile Gallery Links */}
                                            <button onClick={() => { handleNavigation('gallery', 'gallery'); }} className="w-full py-2 bg-white/5 text-center text-sm font-bold text-white rounded-lg border border-white/10">View Full Gallery</button>
                                        </div>
                                    ) : (
                                        <div className="pb-4 pl-4 flex flex-col gap-3">
                                            <button onClick={() => { handleNavigation('about', 'about'); }} className="text-left text-gray-600 dark:text-gray-400 hover:text-neonCyan flex items-center gap-2"><ArrowRight size={14}/> Our Story</button>
                                            <button onClick={() => { handleNavigation('blog', 'blog'); }} className="text-left text-gray-600 dark:text-gray-400 hover:text-neonCyan flex items-center gap-2"><ArrowRight size={14}/> Blog</button>
                                        </div>
                                    )}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                ))}
             </div>
             
             {/* Mobile Footer */}
             <div className="mt-auto mb-8 space-y-6">
                 <div className="flex items-center justify-between bg-gray-100 dark:bg-white/5 p-4 rounded-xl">
                    <span className="text-sm font-medium text-gray-600 dark:text-gray-300">Appearance</span>
                    <button onClick={toggleTheme} className="p-2 bg-white dark:bg-black rounded-lg shadow-sm">{theme === 'dark' ? <Sun size={18} className="text-white" /> : <Moon size={18} />}</button>
                 </div>
                 <div className="flex gap-4">
                     <button onClick={() => setLanguage(language === 'en' ? 'id' : 'en')} className="flex-1 py-3 rounded-xl border border-gray-200 dark:border-white/10 text-sm font-bold flex items-center justify-center gap-2 dark:text-white"><Globe size={16} /> {language.toUpperCase()}</button>
                     <button onClick={() => setCurrency(currency === 'IDR' ? 'USD' : 'IDR')} className="flex-1 py-3 rounded-xl border border-gray-200 dark:border-white/10 text-sm font-bold flex items-center justify-center gap-2 dark:text-white"><DollarSign size={16} /> {currency}</button>
                 </div>
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};
