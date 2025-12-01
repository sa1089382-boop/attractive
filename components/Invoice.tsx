
import React from 'react';
import { motion } from 'framer-motion';
import { Download, Printer, CheckCircle, MapPin, Calendar, User, QrCode, Anchor, Bed, Car, Compass } from 'lucide-react';
import { InvoiceData } from '../types';
import { useApp } from '../context/AppContext';

interface InvoiceProps {
  data: InvoiceData;
}

export const Invoice: React.FC<InvoiceProps> = ({ data }) => {
  const { convertPrice } = useApp();

  const handlePrint = () => {
    window.print();
  };

  const getServiceIcon = () => {
    switch(data.serviceType) {
        case 'fastboat': return <Anchor size={20} />;
        case 'accommodation': return <Bed size={20} />;
        case 'transport': return <Car size={20} />;
        default: return <Compass size={20} />;
    }
  };

  const getServiceLabel = () => {
    switch(data.serviceType) {
        case 'fastboat': return 'Fastboat Ticket';
        case 'accommodation': return 'Hotel Voucher';
        case 'transport': return 'Transport Voucher';
        default: return 'Tour Voucher';
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white text-gray-900 w-full max-w-2xl mx-auto rounded-xl shadow-2xl overflow-hidden print:shadow-none print:w-full print:m-0 border border-gray-200"
    >
      {/* Voucher Header */}
      <div className="bg-[#0f172a] text-white p-6 flex justify-between items-center print:bg-gray-900 print:text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-neonCyan/10 skew-x-12 transform origin-bottom-left"></div>
        <div className="relative z-10 flex items-center gap-3">
             <img 
                src="https://drive.google.com/thumbnail?id=1k8dCmfR8jwEAHQ9iO2JP-JMPL24swUHJ&sz=s400" 
                alt="Logo" 
                className="w-10 h-10 bg-white rounded p-1 object-contain" 
             />
             <div>
                 <span className="font-serif font-bold text-xl tracking-wider block">Lombok Attractive</span>
                 <span className="text-[10px] text-neonCyan uppercase tracking-widest font-bold">Official Booking Voucher</span>
             </div>
        </div>
        <div className="text-right relative z-10">
          <div className="inline-flex items-center gap-1 bg-neonCyan text-deepBlue px-3 py-1 rounded-full text-xs font-bold uppercase shadow-lg shadow-neonCyan/20 mb-1">
             {getServiceIcon()} {getServiceLabel()}
          </div>
          <p className="text-xs text-gray-400 font-mono">Ref: {data.id}</p>
        </div>
      </div>

      {/* Main Body */}
      <div className="p-0">
        <div className="flex flex-col md:flex-row border-b border-dashed border-gray-300">
            {/* Left: QR & Status */}
            <div className="w-full md:w-1/3 bg-gray-50 p-6 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-dashed border-gray-300">
                 <div className="bg-white p-2 rounded-lg shadow-sm border border-gray-200 mb-3">
                    <QrCode size={96} className="text-gray-800" />
                 </div>
                 <div className="text-center">
                    <p className="text-xs text-gray-500 font-mono mb-1">{data.id}</p>
                    <span className="inline-flex items-center gap-1 text-green-600 font-bold text-sm bg-green-100 px-2 py-0.5 rounded-full">
                        <CheckCircle size={12} /> Confirmed
                    </span>
                 </div>
            </div>

            {/* Right: Details */}
            <div className="w-full md:w-2/3 p-6">
                <div className="grid grid-cols-2 gap-6 mb-6">
                    <div>
                        <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Guest Name</h3>
                        <p className="font-bold text-gray-900 text-lg leading-tight">{data.customerName}</p>
                        <p className="text-xs text-gray-500">{data.customerEmail}</p>
                    </div>
                    <div>
                        <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Travel Date</h3>
                         <p className="font-bold text-gray-900 text-lg leading-tight flex items-center gap-2">
                             <Calendar size={16} className="text-neonBlue" />
                             {new Date(data.date).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}
                         </p>
                    </div>
                </div>

                <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 mb-6">
                    <h3 className="text-[10px] font-bold text-blue-400 uppercase tracking-wider mb-2">Service Details</h3>
                    <p className="font-bold text-gray-900 text-lg mb-1">{data.packageName}</p>
                    
                    {data.details && (
                        <div className="text-sm text-gray-600 space-y-1">
                            {data.details.operator && <p><span className="font-medium">Operator:</span> {data.details.operator}</p>}
                            {data.details.route && <p><span className="font-medium">Route:</span> {data.details.route}</p>}
                            {data.details.departureTime && <p><span className="font-medium">Departure:</span> {data.details.departureTime}</p>}
                            {data.details.location && <p className="flex items-center gap-1"><MapPin size={12}/> {data.details.location}</p>}
                            {data.details.duration && <p><span className="font-medium">Duration:</span> {data.details.duration}</p>}
                            {data.details.type && <p><span className="font-medium">Type:</span> {data.details.type}</p>}
                        </div>
                    )}
                    <p className="text-sm text-gray-600 mt-2"><span className="font-medium">Quantity:</span> {data.guests} Pax/Unit</p>
                </div>
                
                <div className="flex justify-between items-end">
                    <div className="text-xs text-gray-400">
                        Payment: {data.paymentMethod.toUpperCase().replace('_', ' ')}
                    </div>
                    <div className="text-right">
                        <span className="block text-[10px] text-gray-400 uppercase">Total Paid</span>
                        <span className="text-xl font-bold text-neonBlue">{convertPrice(data.totalAmount)}</span>
                    </div>
                </div>
            </div>
        </div>
        
        {/* Terms */}
        <div className="p-6 bg-gray-50 text-[10px] text-gray-500 leading-relaxed border-t border-dashed border-gray-300">
             <p className="font-bold mb-1 text-gray-700">Terms & Conditions:</p>
             <p>1. Please present this e-voucher upon arrival/check-in.</p>
             <p>2. This voucher is valid only for the date specified.</p>
             <p>3. Cancellations made within 24 hours of the trip are non-refundable.</p>
             <p>4. For emergency assistance, contact +62 812 3456 7890.</p>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="bg-white p-4 text-center border-t border-gray-100 print:hidden flex justify-center gap-4">
        <button 
            onClick={handlePrint}
            className="flex items-center gap-2 px-5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-lg transition-colors font-bold text-sm"
        >
            <Printer size={16} /> Print Voucher
        </button>
        <button className="flex items-center gap-2 px-5 py-2.5 bg-neonBlue hover:bg-blue-600 text-white rounded-lg transition-colors font-bold text-sm shadow-lg shadow-blue-500/20">
            <Download size={16} /> Save PDF
        </button>
      </div>
    </motion.div>
  );
};
