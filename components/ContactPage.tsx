import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Users, Briefcase, Building2, MapPin, Mail, Clock, ArrowRight, Globe } from 'lucide-react';
import { useApp } from '../context/AppContext';

type ContactSection = 'emergency' | 'contact' | 'meet' | 'career' | 'offices';

export const ContactPage: React.FC = () => {
  const [activeSection, setActiveSection] = useState<ContactSection>('contact');
  const contentRef = useRef<HTMLDivElement>(null);
  const { t } = useApp();

  // Auto-scroll to content on mobile when section changes
  useEffect(() => {
    if (window.innerWidth < 1024 && contentRef.current) {
      // Add a small offset for the sticky header
      const yOffset = -100; 
      const element = contentRef.current;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  }, [activeSection]);

  const menuItems = [
    { id: 'contact', label: 'Contact Us', icon: Phone },
    { id: 'meet', label: 'Meet Us', icon: Users },
    { id: 'career', label: 'Career', icon: Briefcase },
    { id: 'offices', label: 'Offices', icon: Building2 },
  ];

  const renderContent = () => {
    switch (activeSection) {
      case 'emergency':
        return (
          <div className="space-y-6">
            <h3 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-2 h-6 md:h-8 bg-red-500 rounded-full"></span>
              Emergency Contacts
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-red-500/10 border border-red-500/20 p-5 rounded-xl">
                <p className="text-red-400 text-xs md:text-sm font-bold uppercase mb-1">24/7 Hotline</p>
                <p className="text-xl md:text-2xl text-white font-mono">+62 812 3456 0000</p>
                <p className="text-gray-400 text-xs mt-2">For urgent issues during tour.</p>
              </div>
              <div className="bg-white/5 border border-white/10 p-5 rounded-xl">
                <p className="text-gray-400 text-xs md:text-sm font-bold uppercase mb-1">Medical</p>
                <p className="text-lg md:text-xl text-white">118 / 119</p>
                <p className="text-gray-500 text-xs mt-1">Ambulance</p>
              </div>
              <div className="bg-white/5 border border-white/10 p-5 rounded-xl">
                <p className="text-gray-400 text-xs md:text-sm font-bold uppercase mb-1">Police</p>
                <p className="text-lg md:text-xl text-white">110</p>
                <p className="text-gray-500 text-xs mt-1">Local Station</p>
              </div>
              <div className="bg-white/5 border border-white/10 p-5 rounded-xl">
                <p className="text-gray-400 text-xs md:text-sm font-bold uppercase mb-1">Search & Rescue</p>
                <p className="text-lg md:text-xl text-white">115</p>
                <p className="text-gray-500 text-xs mt-1">BASARNAS</p>
              </div>
            </div>
          </div>
        );
      case 'contact':
        return (
          <div className="space-y-6 md:space-y-8">
             <h3 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-2 h-6 md:h-8 bg-neonCyan rounded-full"></span>
              Get in Touch
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                <div className="bg-white/5 p-5 md:p-6 rounded-xl border border-white/10 hover:border-neonCyan/50 transition-all">
                    <Phone className="text-neonCyan mb-4" size={28} />
                    <h4 className="text-lg font-bold text-white mb-1">Phone & WhatsApp</h4>
                    <p className="text-gray-400 text-sm mb-3">Mon-Sun, 8am - 10pm</p>
                    <a href="https://wa.me/6281234567890" className="text-white hover:text-neonCyan font-medium flex items-center gap-2 text-sm md:text-base">
                        +62 812 3456 7890 <ArrowRight size={16} />
                    </a>
                </div>
                <div className="bg-white/5 p-5 md:p-6 rounded-xl border border-white/10 hover:border-neonCyan/50 transition-all">
                    <Mail className="text-neonCyan mb-4" size={28} />
                    <h4 className="text-lg font-bold text-white mb-1">Email Support</h4>
                    <p className="text-gray-400 text-sm mb-3">Replies within 24 hours</p>
                    <a href="mailto:lombokattractive@gmail.com" className="text-white hover:text-neonCyan font-medium flex items-center gap-2 text-sm md:text-base break-all">
                        lombokattractive@gmail.com <ArrowRight size={16} />
                    </a>
                </div>
            </div>
            <div className="bg-white/5 p-6 md:p-8 rounded-xl border border-white/10">
                <h4 className="text-lg font-bold text-white mb-4">FAQ</h4>
                <div className="space-y-4">
                    <details className="group">
                        <summary className="flex justify-between items-center font-medium cursor-pointer list-none text-gray-300 hover:text-white text-sm md:text-base">
                            <span>How do I cancel a booking?</span>
                            <span className="transition group-open:rotate-180"><ArrowRight size={16} className="rotate-90" /></span>
                        </summary>
                        <p className="text-gray-400 mt-3 text-sm group-open:animate-fadeIn">
                            You can cancel up to 24 hours before your trip for a full refund. Contact our WhatsApp support for assistance.
                        </p>
                    </details>
                    <div className="h-[1px] bg-white/10"></div>
                    <details className="group">
                        <summary className="flex justify-between items-center font-medium cursor-pointer list-none text-gray-300 hover:text-white text-sm md:text-base">
                            <span>Do you provide airport transfer?</span>
                            <span className="transition group-open:rotate-180"><ArrowRight size={16} className="rotate-90" /></span>
                        </summary>
                        <p className="text-gray-400 mt-3 text-sm group-open:animate-fadeIn">
                            Yes, we provide private airport transfers to all locations in Lombok (Mataram, Senggigi, Kuta, Senaru, etc).
                        </p>
                    </details>
                </div>
            </div>
          </div>
        );
      case 'meet':
        return (
          <div className="space-y-6">
            <h3 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-2 h-6 md:h-8 bg-purple-500 rounded-full"></span>
              Meet The Team
            </h3>
            <div className="bg-white/5 rounded-xl overflow-hidden border border-white/10">
                <img src="https://picsum.photos/id/101/1200/400" alt="Team" className="w-full h-32 md:h-48 object-cover opacity-80" />
                <div className="p-6 md:p-8">
                    <p className="text-gray-300 leading-relaxed mb-6 text-sm md:text-base">
                        We are a team of passionate locals who love our island. From our experienced drivers to our certified guides, everyone at Lombok Attractive is dedicated to making your holiday perfect.
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {[1,2,3,4].map(i => (
                            <div key={i} className="text-center">
                                <img src={`https://picsum.photos/id/${60+i}/150/150`} className="w-16 h-16 md:w-20 md:h-20 rounded-full mx-auto mb-2 border-2 border-white/10" alt="Team Member" />
                                <p className="text-white font-bold text-sm">Member Name</p>
                                <p className="text-gray-500 text-xs">Travel Specialist</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
          </div>
        );
      case 'career':
        return (
          <div className="space-y-6">
             <h3 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-2 h-6 md:h-8 bg-yellow-500 rounded-full"></span>
              Career Opportunities
            </h3>
            <div className="bg-gradient-to-r from-yellow-500/10 to-transparent p-6 md:p-8 rounded-xl border border-yellow-500/20">
                <h4 className="text-lg md:text-xl font-bold text-white mb-2">Join Our Team</h4>
                <p className="text-gray-300 mb-6 text-sm">
                    We are always looking for talented individuals to join our growing family. 
                </p>
                <div className="space-y-4">
                    <div className="bg-black/20 p-4 rounded-lg flex justify-between items-center">
                        <div>
                            <p className="text-white font-bold text-sm md:text-base">Tour Guide (Mandarin)</p>
                            <p className="text-gray-500 text-xs">Full Time • Lombok</p>
                        </div>
                        <button className="px-3 py-1.5 md:px-4 md:py-2 bg-white/10 hover:bg-white/20 text-white text-xs md:text-sm rounded-lg transition-colors">Apply</button>
                    </div>
                    <div className="bg-black/20 p-4 rounded-lg flex justify-between items-center">
                        <div>
                            <p className="text-white font-bold text-sm md:text-base">Content Creator</p>
                            <p className="text-gray-500 text-xs">Freelance • Remote</p>
                        </div>
                        <button className="px-3 py-1.5 md:px-4 md:py-2 bg-white/10 hover:bg-white/20 text-white text-xs md:text-sm rounded-lg transition-colors">Apply</button>
                    </div>
                </div>
            </div>
          </div>
        );
      case 'offices':
        return (
          <div className="space-y-6">
            <h3 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-2 h-6 md:h-8 bg-blue-500 rounded-full"></span>
              Our Offices
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                <div className="bg-white/5 p-5 md:p-6 rounded-xl border border-white/10">
                    <Building2 className="text-blue-400 mb-4" size={28} />
                    <h4 className="text-lg font-bold text-white mb-2">Head Office - Senggigi</h4>
                    <div className="space-y-2 text-sm text-gray-400">
                        <p className="flex items-center gap-2"><MapPin size={14} /> Jl. Raya Senggigi No. 12</p>
                        <p className="flex items-center gap-2"><Clock size={14} /> Mon-Fri: 09:00 - 17:00</p>
                        <p className="flex items-center gap-2"><Phone size={14} /> +62 370 693xxx</p>
                    </div>
                </div>
                <div className="bg-white/5 p-5 md:p-6 rounded-xl border border-white/10">
                    <Building2 className="text-blue-400 mb-4" size={28} />
                    <h4 className="text-lg font-bold text-white mb-2">Branch - Kuta</h4>
                    <div className="space-y-2 text-sm text-gray-400">
                        <p className="flex items-center gap-2"><MapPin size={14} /> Jl. Pariwisata Kuta</p>
                        <p className="flex items-center gap-2"><Clock size={14} /> Mon-Sun: 08:00 - 20:00</p>
                        <p className="flex items-center gap-2"><Phone size={14} /> +62 819 07xxxx</p>
                    </div>
                </div>
            </div>
             <div className="w-full h-48 md:h-64 bg-gray-800 rounded-xl overflow-hidden border border-white/10 relative flex items-center justify-center">
                <MapPin size={48} className="text-gray-600" />
                <span className="text-gray-500 mt-2 absolute bottom-4">Map Integration Placeholder</span>
             </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section className="pt-24 pb-24 min-h-screen bg-deepBlue relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-[#003049] to-[#0f172a] z-0"></div>
      <div className="absolute right-0 top-1/4 w-96 h-96 bg-neonCyan/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-10 md:mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-6xl font-serif font-bold text-white mb-4"
          >
            Contact Us
          </motion.h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm md:text-base">
            We are here to help you plan the perfect trip. Reach out to us through any of the channels below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 mb-8">
            {/* Left Column: Visual Cards - Mobile optimized height */}
            <div className="lg:col-span-7 space-y-4 md:space-y-6">
                {/* Emergency Card */}
                <motion.div 
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setActiveSection('emergency')}
                    className={`relative h-36 md:h-64 rounded-2xl overflow-hidden cursor-pointer group border-2 transition-colors ${activeSection === 'emergency' ? 'border-red-500' : 'border-transparent'}`}
                >
                    <img 
                        src="https://picsum.photos/id/1029/800/600" 
                        alt="Emergency Contact" 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 p-4 md:p-8">
                        <h3 className="text-lg md:text-3xl font-bold text-white mb-1 md:mb-2 leading-tight group-hover:text-red-400 transition-colors">
                            Emergency Contact<br className="hidden md:block"/> Information
                        </h3>
                        <div className="h-1 w-8 md:w-12 bg-red-500 rounded-full mt-1 md:mt-2 group-hover:w-16 md:group-hover:w-24 transition-all"></div>
                    </div>
                </motion.div>

                {/* Holidays Card */}
                <motion.div 
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setActiveSection('contact')}
                    className={`relative h-36 md:h-64 rounded-2xl overflow-hidden cursor-pointer group border-2 transition-colors ${activeSection === 'contact' ? 'border-neonCyan' : 'border-transparent'}`}
                >
                    <img 
                        src="https://picsum.photos/id/1039/800/600" 
                        alt="Contact Us During Holidays" 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 p-4 md:p-8">
                        <h3 className="text-lg md:text-3xl font-bold text-white mb-1 md:mb-2 leading-tight group-hover:text-neonCyan transition-colors">
                            Contact Us During<br className="hidden md:block"/> Your Holidays
                        </h3>
                        <div className="h-1 w-8 md:w-12 bg-neonCyan rounded-full mt-1 md:mt-2 group-hover:w-16 md:group-hover:w-24 transition-all"></div>
                    </div>
                </motion.div>
            </div>

            {/* Right Column: Navigation Buttons */}
            <div className="lg:col-span-5 flex flex-col gap-2 md:gap-4 justify-center">
                {menuItems.map((item, index) => (
                    <motion.button
                        key={item.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        onClick={() => setActiveSection(item.id as ContactSection)}
                        className={`w-full text-left p-3 md:p-6 rounded-xl flex items-center gap-3 md:gap-6 transition-all border ${
                            activeSection === item.id 
                            ? 'bg-white/10 border-neonCyan/50 shadow-[0_0_15px_rgba(0,242,255,0.1)]' 
                            : 'bg-[#1a2230] border-white/5 hover:bg-[#232d3f] hover:border-white/20'
                        }`}
                    >
                        <div className={`p-2 md:p-3 rounded-full ${activeSection === item.id ? 'bg-neonCyan text-deepBlue' : 'bg-black/30 text-gray-400'}`}>
                            <item.icon size={18} className="md:w-6 md:h-6" />
                        </div>
                        <div className="flex-1">
                            <span className={`block text-sm md:text-lg font-bold ${activeSection === item.id ? 'text-white' : 'text-gray-300'}`}>
                                {item.label}
                            </span>
                        </div>
                        {activeSection === item.id && (
                            <ArrowRight className="ml-auto text-neonCyan animate-pulse w-4 h-4 md:w-5 md:h-5" />
                        )}
                    </motion.button>
                ))}
            </div>
        </div>

        {/* Content Details Section - Anchored for mobile scroll */}
        <div ref={contentRef} className="scroll-mt-32 md:scroll-mt-28">
            <motion.div 
                key={activeSection}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="bg-[#0f172a] border border-white/10 rounded-2xl md:rounded-3xl p-4 md:p-12 shadow-2xl relative overflow-hidden"
            >
                {/* Decorative Background */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-[80px] pointer-events-none"></div>
                
                {renderContent()}
            </motion.div>
        </div>

      </div>
    </section>
  );
};