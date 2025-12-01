
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PACKAGES, FASTBOATS, ACCOMMODATIONS, TRANSPORTS } from '../constants';
import { 
  Send, CheckCircle, Loader2, Calendar as CalendarIcon, 
  CreditCard, QrCode, ChevronRight, ChevronLeft, User, 
  MapPin, Clock, Users, ShieldCheck 
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BookingFormData, BookingSlot, InvoiceData, PaymentMethod } from '../types';
import { Invoice } from './Invoice';

export const BookingForm: React.FC = () => {
  const { bookingPackageId, setBookingPackageId, convertPrice, user } = useApp();
  const formRef = useRef<HTMLDivElement>(null);
  
  // Wizard State
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [isLoading, setIsLoading] = useState(false);
  const [invoiceData, setInvoiceData] = useState<InvoiceData | null>(null);

  // Form Data
  const [formData, setFormData] = useState<BookingFormData>({
    fullName: user.name || '',
    whatsapp: '',
    email: '',
    packageId: '',
    date: '',
    slotTime: '',
    guests: 2,
    requests: ''
  });

  // Slots State
  const [availableSlots, setAvailableSlots] = useState<BookingSlot[]>([]);
  
  // Payment State
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('credit_card');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCVC, setCardCVC] = useState('');

  // Scroll to form top when step changes
  useEffect(() => {
    if (formRef.current && step > 1) {
        formRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [step]);

  useEffect(() => {
    if (bookingPackageId) {
      setFormData(prev => ({ ...prev, packageId: bookingPackageId }));
    }
  }, [bookingPackageId]);

  // Simulate fetching slots when date changes
  useEffect(() => {
    if (formData.date) {
        // Mock logic: Generate random slots for the selected date
        const mockSlots = [
            { time: '08:00 AM', available: Math.floor(Math.random() * 5) + 1 },
            { time: '10:00 AM', available: Math.floor(Math.random() * 8) },
            { time: '01:00 PM', available: Math.floor(Math.random() * 4) + 2 }
        ].filter(s => s.available > 0);
        
        setAvailableSlots(mockSlots);
        setFormData(prev => ({ ...prev, slotTime: '' })); // Reset slot selection
    }
  }, [formData.date]);

  // Determine what is being booked (Package, Fastboat, Hotel, or Transport)
  const selectedPackage = PACKAGES.find(p => p.id === formData.packageId);
  const selectedFastboat = FASTBOATS.find(f => f.id === formData.packageId);
  const selectedAccommodation = ACCOMMODATIONS.find(a => a.id === formData.packageId);
  const selectedTransport = TRANSPORTS.find(t => t.id === formData.packageId);

  // Helper to get booking details
  const getBookingDetails = () => {
    if (selectedPackage) {
        return { 
            title: selectedPackage.title, 
            price: selectedPackage.basePriceIdr, 
            image: selectedPackage.image,
            desc: `${selectedPackage.duration} • ${selectedPackage.category}`,
            typeLabel: 'Tour Package'
        };
    }
    if (selectedFastboat) {
        return {
            title: `${selectedFastboat.operator}: ${selectedFastboat.route}`,
            price: selectedFastboat.priceIdr,
            image: selectedFastboat.image,
            desc: `Fastboat • ${selectedFastboat.departureTime}`,
            typeLabel: 'Fastboat Ticket'
        }
    }
    if (selectedAccommodation) {
        return {
            title: selectedAccommodation.name,
            price: selectedAccommodation.pricePerNightIdr,
            image: selectedAccommodation.image,
            desc: `${selectedAccommodation.type} • ${selectedAccommodation.location}`,
            typeLabel: 'Accommodation'
        }
    }
    if (selectedTransport) {
        return {
            title: selectedTransport.name,
            price: selectedTransport.priceIdr,
            image: selectedTransport.image,
            desc: `${selectedTransport.type} Rental`,
            typeLabel: 'Transport'
        }
    }
    return null;
  };

  const bookingItem = getBookingDetails();
  const totalPrice = bookingItem ? bookingItem.price * formData.guests : 0;

  const handleNext = () => {
    if (step === 1) {
        if (!formData.fullName || !formData.whatsapp || !formData.email || !formData.packageId) {
            alert("Please fill in all details");
            return;
        }
    }
    if (step === 2) {
        if (!formData.date || !formData.slotTime) {
            alert("Please select a date and time slot");
            return;
        }
    }
    setStep(prev => (prev + 1) as any);
  };

  const handleBack = () => setStep(prev => (prev - 1) as any);

  const handlePayment = async () => {
    setIsLoading(true);
    
    // Simulate API Call
    await new Promise(resolve => setTimeout(resolve, 2500));
    
    // Determine Service Type and Specific Details for Voucher
    let serviceType: InvoiceData['serviceType'] = 'tour';
    let details: InvoiceData['details'] = {};

    if (selectedFastboat) {
        serviceType = 'fastboat';
        details = {
            operator: selectedFastboat.operator,
            route: selectedFastboat.route,
            departureTime: selectedFastboat.departureTime
        };
    } else if (selectedAccommodation) {
        serviceType = 'accommodation';
        details = {
            type: selectedAccommodation.type,
            location: selectedAccommodation.location
        };
    } else if (selectedTransport) {
        serviceType = 'transport';
        details = {
            type: selectedTransport.type,
            duration: selectedTransport.priceUnit === 'day' ? '12 Hours' : 'One Trip'
        };
    } else if (selectedPackage) {
        serviceType = 'tour';
        details = {
            duration: selectedPackage.duration,
            type: selectedPackage.category
        };
    }

    const newInvoice: InvoiceData = {
        id: `INV-${Date.now().toString().slice(-6)}`,
        date: formData.date,
        issueDate: new Date().toISOString(),
        customerName: formData.fullName,
        customerEmail: formData.email,
        packageName: bookingItem?.title || 'Custom Service',
        guests: formData.guests,
        pricePerPax: bookingItem?.price || 0,
        totalAmount: totalPrice,
        paymentMethod: paymentMethod,
        status: 'PAID',
        serviceType: serviceType,
        details: details
    };

    setInvoiceData(newInvoice);
    setIsLoading(false);
    setStep(4);
  };

  // --- Calendar Helper ---
  const renderCalendar = () => {
      const today = new Date();
      const days = Array.from({ length: 35 }, (_, i) => {
          const d = new Date(today);
          d.setDate(today.getDate() + i);
          return d;
      });

      return (
          <div className="grid grid-cols-7 gap-2 mt-4">
              {['Su','Mo','Tu','We','Th','Fr','Sa'].map(d => (
                  <div key={d} className="text-center text-gray-500 text-xs font-bold mb-2">{d}</div>
              ))}
              {days.map((d, idx) => {
                  const dateStr = d.toISOString().split('T')[0];
                  const isSelected = formData.date === dateStr;
                  const isRandomFull = idx === 5 || idx === 12; // Mock full dates
                  
                  return (
                      <button
                          key={idx}
                          disabled={isRandomFull}
                          onClick={() => setFormData({...formData, date: dateStr})}
                          className={`
                            relative h-10 rounded-lg text-xs font-medium flex items-center justify-center transition-all
                            ${isSelected ? 'bg-neonCyan text-deepBlue font-bold shadow-[0_0_10px_rgba(0,242,255,0.5)]' : 'bg-white/5 text-white hover:bg-white/10'}
                            ${isRandomFull ? 'opacity-30 cursor-not-allowed' : ''}
                          `}
                      >
                          {d.getDate()}
                          {!isRandomFull && !isSelected && <span className="absolute bottom-1 w-1 h-1 bg-green-500 rounded-full"></span>}
                      </button>
                  )
              })}
          </div>
      );
  };

  // Generic Item Dropdown logic
  const renderItemSelection = () => {
      // Collect all possible items
      const allItems = [
          ...PACKAGES.map(p => ({ id: p.id, label: `Tour: ${p.title}` })),
          ...FASTBOATS.map(f => ({ id: f.id, label: `Fastboat: ${f.operator} (${f.route})` })),
          ...ACCOMMODATIONS.map(a => ({ id: a.id, label: `Stay: ${a.name}` })),
          ...TRANSPORTS.map(t => ({ id: t.id, label: `Transport: ${t.name}` }))
      ];

      return (
        <select 
            value={formData.packageId} 
            onChange={e => setFormData({...formData, packageId: e.target.value})}
            className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-neonCyan focus:outline-none appearance-none"
        >
            <option value="">Select Service...</option>
            {allItems.map(item => (
                <option key={item.id} value={item.id} className="text-black">{item.label}</option>
            ))}
        </select>
      );
  };

  return (
    <section id="booking" ref={formRef} className="py-20 md:py-28 relative overflow-hidden min-h-screen flex items-center">
      <div className="absolute inset-0 bg-[#0b1120]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(0,242,255,0.05),transparent_70%)]"></div>

      <div className="max-w-5xl mx-auto px-4 relative z-10 w-full">
        
        {/* Progress Bar */}
        <div className="mb-8 max-w-2xl mx-auto">
            <div className="flex justify-between items-center relative">
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-white/10 rounded-full -z-10"></div>
                <div className={`absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-neonCyan rounded-full -z-10 transition-all duration-500`} style={{ width: `${((step - 1) / 3) * 100}%` }}></div>
                
                {[1, 2, 3, 4].map((s) => (
                    <div key={s} className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${step >= s ? 'bg-neonCyan text-deepBlue shadow-[0_0_15px_rgba(0,242,255,0.5)]' : 'bg-[#0f172a] border border-white/20 text-gray-500'}`}>
                        {s < step ? <CheckCircle size={16} /> : s}
                    </div>
                ))}
            </div>
            <div className="flex justify-between mt-2 text-[10px] uppercase tracking-widest text-gray-400 font-medium px-1">
                <span>Details</span>
                <span>Schedule</span>
                <span>Payment</span>
                <span>Voucher</span>
            </div>
        </div>

        <motion.div 
          layout
          className="bg-[#0f172a]/90 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl overflow-hidden min-h-[500px]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 h-full min-h-[500px]">
            
            {/* Left Panel: Summary (Visible on Desktop) */}
            <div className={`lg:col-span-4 bg-white/5 p-8 border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col ${step === 4 ? 'hidden lg:flex' : ''}`}>
                <h3 className="text-xl font-serif font-bold text-white mb-6">Booking Summary</h3>
                
                {bookingItem ? (
                    <div className="mb-6">
                        <div className="aspect-video rounded-xl overflow-hidden mb-3">
                            <img src={bookingItem.image} alt={bookingItem.title} className="w-full h-full object-cover" />
                        </div>
                        <div className="mb-2">
                             <span className="text-[10px] font-bold bg-neonCyan text-deepBlue px-2 py-0.5 rounded uppercase">{bookingItem.typeLabel}</span>
                        </div>
                        <h4 className="text-white font-bold text-lg">{bookingItem.title}</h4>
                        <p className="text-neonCyan text-sm font-medium">{bookingItem.desc}</p>
                    </div>
                ) : (
                    <div className="mb-6 p-4 bg-white/5 rounded-xl text-center text-gray-400 text-sm border border-dashed border-white/20">
                        No Item Selected
                    </div>
                )}

                <div className="space-y-3 text-sm text-gray-300 flex-1">
                    <div className="flex justify-between">
                        <span>Guests / Units</span>
                        <span className="text-white font-bold">{formData.guests}</span>
                    </div>
                    {formData.date && (
                        <div className="flex justify-between">
                            <span>Date</span>
                            <span className="text-white font-bold">{formData.date}</span>
                        </div>
                    )}
                    {formData.slotTime && (
                        <div className="flex justify-between">
                            <span>Time Slot</span>
                            <span className="text-white font-bold">{formData.slotTime}</span>
                        </div>
                    )}
                    <div className="h-[1px] bg-white/10 my-2"></div>
                    <div className="flex justify-between items-center text-lg">
                        <span className="text-gray-400">Total</span>
                        <span className="text-neonCyan font-bold">{convertPrice(totalPrice)}</span>
                    </div>
                </div>
            </div>

            {/* Right Panel: Wizard Steps */}
            <div className="lg:col-span-8 p-6 md:p-10 flex flex-col">
               <AnimatePresence mode="wait">
                  
                  {/* STEP 1: DETAILS */}
                  {step === 1 && (
                     <motion.div 
                        key="step1"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="flex-1 flex flex-col"
                     >
                        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                            <User className="text-neonCyan" /> Personal Details
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                            <div className="space-y-1">
                                <label className="text-xs text-gray-400 uppercase font-bold">Full Name</label>
                                <input 
                                    type="text" 
                                    className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-neonCyan focus:outline-none"
                                    value={formData.fullName}
                                    onChange={e => setFormData({...formData, fullName: e.target.value})}
                                    placeholder="Enter your name"
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs text-gray-400 uppercase font-bold">WhatsApp</label>
                                <input 
                                    type="text" 
                                    className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-neonCyan focus:outline-none"
                                    value={formData.whatsapp}
                                    onChange={e => setFormData({...formData, whatsapp: e.target.value})}
                                    placeholder="+62..."
                                />
                            </div>
                            <div className="space-y-1 md:col-span-2">
                                <label className="text-xs text-gray-400 uppercase font-bold">Email Address</label>
                                <input 
                                    type="email" 
                                    className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-neonCyan focus:outline-none"
                                    value={formData.email}
                                    onChange={e => setFormData({...formData, email: e.target.value})}
                                    placeholder="email@example.com"
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs text-gray-400 uppercase font-bold">Selected Service</label>
                                {renderItemSelection()}
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs text-gray-400 uppercase font-bold">Guests / Units</label>
                                <input 
                                    type="number" min="1"
                                    className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-neonCyan focus:outline-none"
                                    value={formData.guests}
                                    onChange={e => setFormData({...formData, guests: parseInt(e.target.value)})}
                                />
                            </div>
                        </div>
                        <div className="mt-auto flex justify-end">
                            <button onClick={handleNext} className="bg-neonCyan text-deepBlue font-bold px-8 py-3 rounded-xl hover:bg-white transition-colors flex items-center gap-2">
                                Next Step <ChevronRight size={18} />
                            </button>
                        </div>
                     </motion.div>
                  )}

                  {/* STEP 2: SCHEDULE */}
                  {step === 2 && (
                     <motion.div 
                        key="step2"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="flex-1 flex flex-col"
                     >
                        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                            <CalendarIcon className="text-neonCyan" /> Select Date & Time
                        </h2>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
                            {/* Calendar */}
                            <div className="bg-black/20 p-4 rounded-xl border border-white/10">
                                <h3 className="text-white font-bold mb-2 text-sm">Select Date</h3>
                                {renderCalendar()}
                                <div className="mt-4 flex gap-4 text-[10px] text-gray-400">
                                    <div className="flex items-center gap-1"><span className="w-2 h-2 bg-green-500 rounded-full"></span> Available</div>
                                    <div className="flex items-center gap-1"><span className="w-2 h-2 bg-white/30 rounded-full"></span> Fully Booked</div>
                                </div>
                            </div>

                            {/* Slots */}
                            <div>
                                <h3 className="text-white font-bold mb-4 text-sm">Available Slots {formData.date && `for ${formData.date}`}</h3>
                                {!formData.date ? (
                                    <div className="h-40 flex items-center justify-center text-gray-500 text-sm border border-dashed border-white/10 rounded-xl">
                                        Select a date first
                                    </div>
                                ) : (
                                    <div className="space-y-3">
                                        {availableSlots.length > 0 ? availableSlots.map((slot, i) => (
                                            <button
                                                key={i}
                                                onClick={() => setFormData({...formData, slotTime: slot.time})}
                                                className={`w-full flex justify-between items-center p-3 rounded-xl border transition-all ${
                                                    formData.slotTime === slot.time 
                                                    ? 'bg-neonCyan/20 border-neonCyan' 
                                                    : 'bg-white/5 border-white/10 hover:bg-white/10'
                                                }`}
                                            >
                                                <div className="flex items-center gap-3">
                                                    <Clock size={16} className={formData.slotTime === slot.time ? 'text-neonCyan' : 'text-gray-400'} />
                                                    <span className="text-white font-bold text-sm">{slot.time}</span>
                                                </div>
                                                <span className="text-xs text-green-400 bg-green-400/10 px-2 py-1 rounded">{slot.available} Spots</span>
                                            </button>
                                        )) : (
                                            <div className="text-red-400 text-sm">No slots available for this date.</div>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="mt-auto flex justify-between">
                            <button onClick={handleBack} className="px-6 py-3 text-gray-400 hover:text-white transition-colors font-bold">Back</button>
                            <button onClick={handleNext} className="bg-neonCyan text-deepBlue font-bold px-8 py-3 rounded-xl hover:bg-white transition-colors flex items-center gap-2">
                                Proceed to Pay <ChevronRight size={18} />
                            </button>
                        </div>
                     </motion.div>
                  )}

                  {/* STEP 3: PAYMENT */}
                  {step === 3 && (
                     <motion.div 
                        key="step3"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="flex-1 flex flex-col"
                     >
                        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                            <ShieldCheck className="text-neonCyan" /> Secure Payment
                        </h2>
                        
                        <div className="mb-6">
                            <div className="flex gap-4 mb-6">
                                <button 
                                    onClick={() => setPaymentMethod('credit_card')}
                                    className={`flex-1 py-3 rounded-xl border flex flex-col items-center justify-center gap-2 transition-all ${paymentMethod === 'credit_card' ? 'bg-neonCyan/10 border-neonCyan text-white' : 'bg-black/20 border-white/10 text-gray-400'}`}
                                >
                                    <CreditCard size={24} />
                                    <span className="text-xs font-bold">Credit Card</span>
                                </button>
                                <button 
                                    onClick={() => setPaymentMethod('qris')}
                                    className={`flex-1 py-3 rounded-xl border flex flex-col items-center justify-center gap-2 transition-all ${paymentMethod === 'qris' ? 'bg-neonCyan/10 border-neonCyan text-white' : 'bg-black/20 border-white/10 text-gray-400'}`}
                                >
                                    <QrCode size={24} />
                                    <span className="text-xs font-bold">QRIS / GoPay</span>
                                </button>
                            </div>

                            {paymentMethod === 'credit_card' ? (
                                <div className="space-y-4 bg-white/5 p-6 rounded-xl border border-white/10">
                                    <div className="flex justify-between items-center mb-2">
                                        <h4 className="text-white font-bold text-sm">Card Details</h4>
                                        <div className="flex gap-2">
                                            <div className="w-8 h-5 bg-gray-600 rounded"></div>
                                            <div className="w-8 h-5 bg-gray-600 rounded"></div>
                                        </div>
                                    </div>
                                    <input 
                                        type="text" placeholder="Card Number"
                                        className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-neonCyan focus:outline-none"
                                        value={cardNumber} onChange={e => setCardNumber(e.target.value)}
                                    />
                                    <div className="grid grid-cols-2 gap-4">
                                        <input 
                                            type="text" placeholder="MM / YY"
                                            className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-neonCyan focus:outline-none"
                                            value={cardExpiry} onChange={e => setCardExpiry(e.target.value)}
                                        />
                                        <input 
                                            type="text" placeholder="CVC"
                                            className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-neonCyan focus:outline-none"
                                            value={cardCVC} onChange={e => setCardCVC(e.target.value)}
                                        />
                                    </div>
                                </div>
                            ) : (
                                <div className="bg-white p-6 rounded-xl flex flex-col items-center justify-center">
                                    <div className="w-48 h-48 bg-gray-900 rounded-lg mb-4 relative overflow-hidden">
                                        <img src="https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg" alt="QRIS" className="w-full h-full opacity-90" />
                                        <div className="absolute inset-0 flex items-center justify-center bg-white/10 backdrop-blur-[1px]">
                                            <span className="bg-white px-2 py-1 rounded font-bold text-black text-xs">LOMBOK PAY</span>
                                        </div>
                                    </div>
                                    <p className="text-gray-800 font-bold text-lg">Scan to Pay</p>
                                    <p className="text-gray-500 text-sm">Total: {convertPrice(totalPrice)}</p>
                                </div>
                            )}
                        </div>

                        <div className="mt-auto flex justify-between items-center">
                            <button onClick={handleBack} className="px-6 py-3 text-gray-400 hover:text-white transition-colors font-bold">Back</button>
                            <button 
                                onClick={handlePayment} 
                                disabled={isLoading}
                                className="bg-gradient-to-r from-neonCyan to-neonBlue text-deepBlue font-bold px-8 py-4 rounded-xl hover:shadow-[0_0_20px_rgba(0,242,255,0.4)] transition-all flex items-center gap-2 disabled:opacity-70 min-w-[160px] justify-center"
                            >
                                {isLoading ? <Loader2 className="animate-spin" /> : `Pay ${convertPrice(totalPrice)}`}
                            </button>
                        </div>
                     </motion.div>
                  )}

                  {/* STEP 4: INVOICE / VOUCHER */}
                  {step === 4 && invoiceData && (
                     <motion.div 
                        key="step4"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex-1 flex flex-col items-center justify-center"
                     >
                        <div className="mb-6 text-center">
                            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-[0_0_20px_rgba(34,197,94,0.5)]">
                                <CheckCircle size={32} className="text-white" />
                            </div>
                            <h2 className="text-3xl font-bold text-white mb-2">Booking Confirmed!</h2>
                            <p className="text-gray-400">Your official voucher has been generated below.</p>
                        </div>

                        <div className="w-full max-w-2xl mx-auto mb-8 max-h-[400px] overflow-y-auto custom-scrollbar rounded-xl">
                            <Invoice data={invoiceData} />
                        </div>

                        <button 
                            onClick={() => window.location.reload()} 
                            className="bg-white/10 text-white px-6 py-3 rounded-xl hover:bg-white/20 transition-colors font-bold"
                        >
                            Book Another Service
                        </button>
                     </motion.div>
                  )}

               </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
