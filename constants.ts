
import { TourPackage, Testimonial, Feature, WeatherInfo, MapLocation, Fastboat, Accommodation, Transport } from './types';

export const CURRENCY_RATES = {
  IDR: 1,
  USD: 0.000064,
  SGD: 0.000086,
  AUD: 0.000097,
  EUR: 0.000059
};

// ... (Rest of Translations and Data constants remain the same until helper functions) ...

export const TRANSLATIONS = {
  en: {
    heroTitle: "Discover Lombok In Style",
    heroSubtitle: "Premium tour packages, private drivers, and custom itineraries.",
    exploreBtn: "Explore Packages",
    bookBtn: "Book Now",
    whoWeAre: "Who We Are",
    featuredPackages: "Featured Packages",
    viewDetails: "View Details",
    startingFrom: "Starting from",
    whyChooseUs: "Why Choose Us",
    testimonials: "Traveler Stories",
    contactUs: "Contact Us",
    chatAssistant: "AI Assistant",
    weather: "Live Weather",
    loyaltyPoints: "Loyalty Points",
    memberTier: "Member Tier",
    switchLang: "Bahasa Indonesia",
    invoice: "Download Invoice",
    guests: "Guests",
    total: "Total Estimate",
    aiPlanner: "AI Trip Planner",
    smartMap: "Smart Map 3D",
    services: "Services",
    fastboat: "Fastboat Tickets",
    accommodation: "Hotels & Villas",
    transport: "Transport & Rental"
  },
  id: {
    heroTitle: "Jelajahi Lombok Dengan Gaya",
    heroSubtitle: "Paket wisata premium, supir pribadi, dan rencana perjalanan kustom.",
    exploreBtn: "Lihat Paket",
    bookBtn: "Pesan Sekarang",
    whoWeAre: "Tentang Kami",
    featuredPackages: "Paket Pilihan",
    viewDetails: "Lihat Detail",
    startingFrom: "Mulai dari",
    whyChooseUs: "Kenapa Kami",
    testimonials: "Cerita Wisatawan",
    contactUs: "Hubungi Kami",
    chatAssistant: "Asisten AI",
    weather: "Cuaca Langsung",
    loyaltyPoints: "Poin Loyalitas",
    memberTier: "Level Member",
    switchLang: "English",
    invoice: "Unduh Invoice",
    guests: "Tamu",
    total: "Estimasi Total",
    aiPlanner: "Perencana Trip AI",
    smartMap: "Peta Pintar 3D",
    services: "Layanan",
    fastboat: "Tiket Fastboat",
    accommodation: "Hotel & Villa",
    transport: "Transportasi & Sewa"
  }
};

export const WEATHER_DATA: WeatherInfo[] = [
  { location: 'Kuta Mandalika', temp: 31, condition: 'Sunny' },
  { location: 'Gili Trawangan', temp: 29, condition: 'Sunny' },
  { location: 'Senggigi', temp: 28, condition: 'Cloudy' },
  { location: 'Rinjani', temp: 15, condition: 'Cloudy' },
];

export const MAP_LOCATIONS: MapLocation[] = [
  { 
    id: 'rinjani', 
    title: 'Mount Rinjani', 
    x: 55, y: 30, 
    img: 'https://images.unsplash.com/photo-1545559368-450f7514be0c?q=80&w=600',
    desc: 'The majestic volcano towering over Lombok, offering world-class trekking.',
    panorama: 'https://images.unsplash.com/photo-1515266591878-5a14b353c140?q=80&w=2000'
  },
  { 
    id: 'gili', 
    title: 'Gili Trawangan', 
    x: 15, y: 20, 
    img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=600',
    desc: 'The most popular Gili island, famous for turtles, parties, and sunsets.',
    panorama: 'https://images.unsplash.com/photo-1573790387438-4da905039392?q=80&w=2000'
  },
  { 
    id: 'mandalika', 
    title: 'Mandalika Circuit', 
    x: 55, y: 85, 
    img: 'https://images.unsplash.com/photo-1634914757788-b747055728a3?q=80&w=600',
    desc: 'World-class MotoGP circuit situated right by the beautiful Kuta beach.',
    panorama: 'https://images.unsplash.com/photo-1596423058304-6a0559f6804a?q=80&w=2000'
  },
  { 
    id: 'pink', 
    title: 'Pink Beach', 
    x: 85, y: 75, 
    img: 'https://images.unsplash.com/photo-1596401057633-5b8d23467332?q=80&w=600',
    desc: 'A rare natural wonder with pink sands formed by red coral fragments.',
    panorama: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=2000'
  },
  { 
    id: 'senggigi', 
    title: 'Senggigi Beach', 
    x: 20, y: 45, 
    img: 'https://images.unsplash.com/photo-1596423058304-6a0559f6804a?q=80&w=600',
    desc: 'Lombok\'s original tourist hub, perfect for sunsets and luxury stays.',
    panorama: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2000'
  },
   { 
    id: 'sembalun', 
    title: 'Sembalun Village', 
    x: 65, y: 35, 
    img: 'https://images.unsplash.com/photo-1623126908029-58cb08a2b272?q=80&w=600',
    desc: 'Scenic highland valley with strawberry fields and paragliding spots.',
    panorama: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=2000'
  }
];

// --- NEW DATA FOR SERVICES ---

export const FASTBOATS: Fastboat[] = [
  {
    id: 'fb-eka-1',
    operator: 'Eka Jaya Fast Boat',
    route: 'Padangbai (Bali) → Gili Trawangan',
    departureTime: '09:00',
    arrivalTime: '10:30',
    priceIdr: 450000,
    capacity: 180,
    image: 'https://images.unsplash.com/photo-1544259508-3729938b827e?q=80&w=800',
    rating: 4.8
  },
  {
    id: 'fb-blue-1',
    operator: 'Blue Water Express',
    route: 'Serangan (Bali) → Gili Trawangan',
    departureTime: '08:00',
    arrivalTime: '10:30',
    priceIdr: 650000,
    capacity: 60,
    image: 'https://images.unsplash.com/photo-1566371486490-560ded23b5e4?q=80&w=800',
    rating: 4.9
  },
  {
    id: 'fb-ostina-1',
    operator: 'Ostina Fast Boat',
    route: 'Padangbai (Bali) → Bangsal (Lombok)',
    departureTime: '09:30',
    arrivalTime: '11:00',
    priceIdr: 400000,
    capacity: 100,
    image: 'https://images.unsplash.com/photo-1605218427368-35b0896882ce?q=80&w=800',
    rating: 4.6
  }
];

export const ACCOMMODATIONS: Accommodation[] = [
  {
    id: 'acc-katamaran',
    name: 'Katamaran Resort',
    type: 'Resort',
    location: 'Senggigi, Lombok',
    pricePerNightIdr: 2500000,
    rating: 4.9,
    amenities: ['Ocean View', 'Infinity Pool', 'Spa', 'Breakfast'],
    image: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=800',
    images: ['https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=800']
  },
  {
    id: 'acc-origin',
    name: 'Origin Lombok',
    type: 'Hotel',
    location: 'Kuta Mandalika',
    pricePerNightIdr: 1200000,
    rating: 4.7,
    amenities: ['Pool', 'Yoga Studio', 'Restaurant', 'Near Circuit'],
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800',
    images: []
  },
  {
    id: 'acc-villa-hantu',
    name: 'Villa Hantu',
    type: 'Villa',
    location: 'Malimbu Hill',
    pricePerNightIdr: 3500000,
    rating: 4.8,
    amenities: ['Private Pool', 'Sunset View', '3 Bedrooms', 'Kitchen'],
    image: 'https://images.unsplash.com/photo-1613553507747-5f8d62ad5904?q=80&w=800',
    images: []
  }
];

export const TRANSPORTS: Transport[] = [
  {
    id: 'tr-avanza',
    name: 'Toyota Avanza',
    type: 'Car',
    priceIdr: 750000,
    priceUnit: 'day',
    capacity: 6,
    features: ['Driver Included', 'Petrol Included', '12 Hours', 'AC'],
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=800'
  },
  {
    id: 'tr-innova',
    name: 'Toyota Innova Reborn',
    type: 'Car',
    priceIdr: 950000,
    priceUnit: 'day',
    capacity: 7,
    features: ['Driver Included', 'Petrol Included', '12 Hours', 'Luxury Interior'],
    image: 'https://images.unsplash.com/photo-1626847037657-fd3622613ce3?q=80&w=800'
  },
  {
    id: 'tr-nmax',
    name: 'Yamaha NMAX',
    type: 'Bike',
    priceIdr: 150000,
    priceUnit: 'day',
    features: ['Self Drive', '2 Helmets', 'Raincoat', 'Phone Holder'],
    image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?q=80&w=800'
  },
  {
    id: 'tr-airport',
    name: 'Airport Transfer (Private)',
    type: 'Transfer',
    priceIdr: 300000,
    priceUnit: 'trip',
    capacity: 4,
    features: ['Meet & Greet', 'One Way', 'Kuta/Senggigi Area', 'Luggage Help'],
    image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=800'
  }
];

// ---------------------------

export const PACKAGES: TourPackage[] = [
  {
    id: 'local-life',
    title: 'Local Life Experience',
    basePriceIdr: 850000,
    duration: '1 Day',
    image: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?q=80&w=800&auto=format&fit=crop', 
    highlights: ['Traditional Farming', 'Sasak Village Visit', 'Weaving Class', 'Authentic Lunch'],
    category: 'Culture',
    virtualTourUrl: "https://www.youtube.com/embed/ysz5S6PUM-U",
    itinerary: [
      { day: 1, title: "Village Welcome", description: "Meet the locals at a traditional Sasak village and enjoy a welcome coffee." },
      { day: 1, title: "Daily Life Activity", description: "Experience farming in the rice fields or learn traditional weaving techniques." },
      { day: 1, title: "Megibung Lunch", description: "Enjoy a communal 'Megibung' feast with authentic local dishes." }
    ],
    availableDates: ['2024-03-20', '2024-03-21', '2024-03-25']
  },
  {
    id: 'gili-trawangan',
    title: 'Gili Trawangan Snorkeling',
    basePriceIdr: 1500000,
    duration: '1 Day',
    image: 'https://picsum.photos/id/1038/800/600',
    highlights: ['Turtle Point', 'Glass Bottom Boat', 'Island Hopping', 'GoPro Photos'],
    category: 'Adventure',
    virtualTourUrl: "https://www.youtube.com/embed/ysz5S6PUM-U",
    itinerary: [
      { day: 1, title: "Scenic Drive", description: "Drive through Malimbu Hill, photo stop at scenic viewpoints." },
      { day: 1, title: "Private Boat", description: "Board private glass bottom boat to 3 Gilis (Air, Meno, Trawangan)." },
      { day: 1, title: "Snorkeling", description: "Snorkel with turtles at Gili Meno and coral gardens at Gili Air." }
    ]
  },
  {
    id: 'south-lombok',
    title: 'South Lombok Private Tour',
    basePriceIdr: 900000,
    duration: '1 Day',
    image: 'https://picsum.photos/id/1015/800/600',
    highlights: ['Kuta Mandalika', 'Sade Village', 'Tanjung Aan', 'Merese Hill Sunset'],
    category: 'Culture',
    itinerary: [
      { day: 1, title: "Cultural Visit", description: "Visit Sade/Ende traditional Sasak village." },
      { day: 1, title: "Beach Time", description: "Explore Kuta Mandalika and Tanjung Aan beach." },
      { day: 1, title: "Sunset", description: "Hike Merese Hill for a breathtaking sunset view." }
    ]
  },
  {
    id: 'honeymoon',
    title: 'Honeymoon Lombok 3D2N',
    basePriceIdr: 8500000,
    duration: '3 Days',
    image: 'https://picsum.photos/id/1043/800/600',
    highlights: ['Romantic Dinner', 'Luxury Villa', 'Spa Treatment', 'Private Transport'],
    category: 'Luxury',
    itinerary: [
      { day: 1, title: "Arrival & Romance", description: "Airport pickup, check-in to private pool villa, romantic dinner." },
      { day: 2, title: "Gili Nanggu", description: "Private boat trip to the secret Gili islands (Nanggu, Sudak, Kedis)." },
      { day: 3, title: "Spa & Departure", description: "2-hour couple spa treatment, souvenir shopping, drop to airport." }
    ]
  },
  {
    id: 'rinjani',
    title: 'Rinjani Trekking Adventure',
    basePriceIdr: 4500000,
    duration: '3D2N or 4D3N',
    image: 'https://picsum.photos/id/1018/800/600',
    highlights: ['Summit Attack', 'Crater Lake', 'Camping Gear', 'Professional Guide'],
    category: 'Adventure'
  },
  {
    id: 'motogp',
    title: 'Mandalika MotoGP Experience',
    basePriceIdr: 15000000,
    duration: 'Event Based',
    image: 'https://picsum.photos/id/1056/800/600',
    highlights: ['VIP Access', 'Circuit Tour', 'Hotel Transfers', 'Exclusive Merch'],
    category: 'Luxury'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Jenkins',
    quote: 'Absolutely breathtaking experience. The team was professional and the Gili tour was the highlight of our year.',
    rating: 5,
    image: 'https://picsum.photos/id/64/100/100',
    country: 'Australia'
  },
  {
    id: '2',
    name: 'Michael Chen',
    quote: 'Futuristic service indeed! Booking was seamless, the car was brand new, and our guide knew every hidden gem.',
    rating: 5,
    image: 'https://picsum.photos/id/91/100/100',
    country: 'Singapore'
  },
  {
    id: '3',
    name: 'Amanda & Josh',
    quote: 'Best honeymoon ever. The private villa arrangement and the romantic dinner were beyond our expectations.',
    rating: 5,
    image: 'https://picsum.photos/id/338/100/100',
    country: 'United Kingdom'
  }
];

export const WHY_US_FEATURES: Feature[] = [
  {
    icon: 'shield',
    title: 'Modern & Reliable',
    description: 'State-of-the-art booking systems and reliable on-ground support.'
  },
  {
    icon: 'smile',
    title: 'Professional Staff',
    description: 'Friendly local experts dedicated to your comfort and safety.'
  },
  {
    icon: 'car',
    title: 'Luxury Transport',
    description: 'Clean, modern, and air-conditioned vehicles for every journey.'
  },
  {
    icon: 'map',
    title: 'Tailor-Made',
    description: 'Custom itineraries designed specifically for your preferences.'
  }
];

export const BLOG_POSTS = [
  {
    id: 1,
    title: "Best Things to Do in Lombok in 2025",
    excerpt: "Discover hidden beaches, futuristic villas, and the ultimate cultural experiences in our comprehensive guide to Lombok tourism.",
    image: "https://picsum.photos/id/1011/600/400",
    date: "March 15, 2025",
    slug: "best-things-to-do-lombok-2025"
  },
  {
    id: 2,
    title: "Complete Guide to Gili Islands Snorkeling",
    excerpt: "From swimming with turtles to exploring underwater statues, here is everything you need to know for your Gili Trawangan adventure.",
    image: "https://picsum.photos/id/1038/600/400",
    date: "March 10, 2025",
    slug: "gili-islands-snorkeling-guide"
  },
  {
    id: 3,
    title: "Why Lombok Is the Next Bali",
    excerpt: "Unspoiled nature, less crowds, and luxury developments. Find out why smart travelers are choosing Lombok for their next holiday.",
    image: "https://picsum.photos/id/1028/600/400",
    date: "March 05, 2025",
    slug: "why-lombok-is-next-bali"
  }
];

export const FAQ_DATA = [
  {
    question: "What is the best time to visit Lombok?",
    answer: "The best time to visit Lombok is during the dry season from May to September for ideal beach and trekking weather."
  },
  {
    question: "Do you offer private driver services in Lombok?",
    answer: "Yes, we provide premium private driver services with English-speaking guides and luxury vehicles for custom Lombok tours."
  },
  {
    question: "Can I customize my Lombok tour package?",
    answer: "Absolutely! We specialize in tailor-made itineraries. Contact us to design your perfect Lombok holiday or honeymoon package."
  }
];

export const RECENT_BOOKINGS = [
    { name: "Sarah from Australia", package: "Gili Trawangan Snorkeling" },
    { name: "James from UK", package: "Rinjani Trekking Adventure" },
    { name: "Yuki from Japan", package: "Local Life Experience" },
    { name: "Budi from Jakarta", package: "Honeymoon Lombok 3D2N" },
    { name: "Elena from Germany", package: "South Lombok Private Tour" },
    { name: "Mark from USA", package: "Mandalika MotoGP Experience" },
    { name: "Sophie from France", package: "Pink Beach Day Trip" }
];

export const PHRASEBOOK = [
    { english: "Thank you", indonesian: "Terima Kasih", pronunciation: "Te-ree-ma Ka-see" },
    { english: "How much?", indonesian: "Berapa harganya?", pronunciation: "Be-ra-pa har-gan-ya" },
    { english: "Good Morning", indonesian: "Selamat Pagi", pronunciation: "Se-la-mat Pa-gee" },
    { english: "Delicious", indonesian: "Enak", pronunciation: "E-nak" },
    { english: "Where is the toilet?", indonesian: "Di mana toilet?", pronunciation: "Dee ma-na toy-let" },
];

export const ETIQUETTE_TIPS = [
    { type: 'do', text: 'Smile! Indonesians are very friendly and a smile goes a long way.' },
    { type: 'do', text: 'Use your right hand when giving or receiving something.' },
    { type: 'do', text: 'Dress modestly when visiting villages or religious sites.' },
    { type: 'dont', text: 'Do not touch people on the head, as it is considered sacred.' },
    { type: 'dont', text: 'Do not point with your foot or show the soles of your feet.' },
];

// --- SEO Helper Functions ---

export const getOrganizationSchema = () => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "TravelAgency",
      "@id": "https://lombokattractive.com/#organization",
      "name": "Lombok Attractive Tour & Travel",
      "url": "https://lombokattractive.com",
      "logo": "https://drive.google.com/thumbnail?id=1k8dCmfR8jwEAHQ9iO2JP-JMPL24swUHJ&sz=s400",
      "image": "https://picsum.photos/id/1015/1200/630",
      "description": "Premium tour operator in Lombok offering private drivers, honeymoon packages, and trekking adventures.",
      "priceRange": "$$-$$$",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Jalan Pariwisata No. 12",
        "addressLocality": "Lombok Tengah",
        "addressRegion": "Nusa Tenggara Barat",
        "postalCode": "83355",
        "addressCountry": "ID"
      },
      "telephone": "+6281234567890",
      "sameAs": [
        "https://instagram.com/lombokattractive",
        "https://facebook.com/lombokattractive"
      ]
    }
  ]
});

export const getPackageSchema = (packages: TourPackage[]) => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  "itemListElement": packages.map((pkg, index) => ({
    "@type": "Product",
    "position": index + 1,
    "name": pkg.title,
    "description": `Premium ${pkg.category} tour package: ${pkg.highlights.join(', ')}. Duration: ${pkg.duration}`,
    "image": pkg.image,
    "offers": {
      "@type": "Offer",
      "priceCurrency": "IDR",
      "price": pkg.basePriceIdr,
      "availability": "https://schema.org/InStock",
      "url": `https://lombokattractive.com/packages/${pkg.id}`
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "124"
    }
  }))
});

export const getBlogSchema = (posts: typeof BLOG_POSTS) => ({
  "@context": "https://schema.org",
  "@type": "Blog",
  "blogPost": posts.map(post => ({
    "@type": "BlogPosting",
    "headline": post.title,
    "description": post.excerpt,
    "image": post.image,
    "datePublished": post.date,
    "author": {
      "@type": "Organization",
      "name": "Lombok Attractive"
    }
  }))
});