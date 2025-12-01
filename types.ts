
export type Language = 'en' | 'id';
export type Currency = 'IDR' | 'USD' | 'SGD' | 'AUD' | 'EUR';
export type Theme = 'light' | 'dark';
export type PageView = 'home' | 'about' | 'packages' | 'gallery' | 'blog' | 'contact' | 'planner' | 'map' | 'fastboat' | 'accommodation' | 'transport';

export interface UserProfile {
  name: string;
  points: number;
  tier: 'Silver' | 'Gold' | 'Platinum';
  memberId: string;
}

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  image?: string;
}

export interface TourPackage {
  id: string;
  title: string;
  basePriceIdr: number; // Changed to number for calculation
  duration: string;
  image: string;
  highlights: string[];
  category: 'Adventure' | 'Relaxation' | 'Culture' | 'Luxury';
  itinerary?: ItineraryDay[];
  virtualTourUrl?: string; // Embed URL
  availableDates?: string[]; // ISO Date strings
}

// --- NEW SERVICE TYPES ---

export interface Fastboat {
  id: string;
  operator: string;
  route: string; // e.g. "Padangbai -> Gili T"
  departureTime: string;
  arrivalTime: string;
  priceIdr: number;
  capacity: number;
  image: string;
  rating: number;
}

export interface Accommodation {
  id: string;
  name: string;
  type: 'Hotel' | 'Villa' | 'Resort';
  location: string;
  pricePerNightIdr: number;
  rating: number;
  amenities: string[];
  image: string;
  images: string[];
}

export interface Transport {
  id: string;
  name: string;
  type: 'Car' | 'Bike' | 'Transfer';
  capacity?: number; // for cars/transfers
  priceIdr: number; // per day or per trip
  priceUnit: 'day' | 'trip';
  features: string[];
  image: string;
}

// -------------------------

export interface Testimonial {
  id: string;
  name: string;
  quote: string;
  rating: number;
  image: string;
  country?: string;
}

export interface Feature {
  icon: string;
  title: string;
  description: string;
}

export interface BookingFormData {
  fullName: string;
  whatsapp: string;
  email: string;
  packageId: string;
  date: string;
  slotTime: string;
  guests: number;
  requests: string;
}

export interface WeatherInfo {
  location: string;
  temp: number;
  condition: 'Sunny' | 'Cloudy' | 'Rainy';
}

export interface MapLocation {
  id: string;
  title: string;
  x: number; // Percentage 0-100
  y: number; // Percentage 0-100
  img: string;
  desc: string;
  panorama: string;
}

export interface BookingSlot {
  time: string;
  available: number;
}

export type PaymentMethod = 'credit_card' | 'qris' | 'transfer';

export interface InvoiceData {
  id: string;
  date: string; // Booking Date
  issueDate: string;
  customerName: string;
  customerEmail: string;
  packageName: string;
  guests: number;
  pricePerPax: number;
  totalAmount: number;
  paymentMethod: string;
  status: 'PAID' | 'PENDING';
  serviceType: 'tour' | 'fastboat' | 'accommodation' | 'transport';
  details?: {
    operator?: string;
    route?: string;
    departureTime?: string;
    location?: string;
    duration?: string;
    type?: string;
  };
}
