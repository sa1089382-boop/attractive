
import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { SEO } from './components/SEO';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Packages } from './components/Packages';
import { WhyUs } from './components/WhyUs';
import { Gallery } from './components/Gallery';
import { Blog } from './components/Blog';
import { Testimonials } from './components/Testimonials';
import { BookingForm } from './components/BookingForm';
import { Footer } from './components/Footer';
import { WeatherWidget } from './components/WeatherWidget';
import { Chatbot } from './components/Chatbot';
import { FloatingActions } from './components/FloatingActions';
import { StoryMode } from './components/StoryMode';
import { ContactPage } from './components/ContactPage';
import { SocialProof } from './components/SocialProof';
import { TripPlanner } from './components/TripPlanner';
import { SmartMap } from './components/SmartMap';
import { Fastboat } from './components/Fastboat';
import { Accommodation } from './components/Accommodation';
import { Transport } from './components/Transport';
import { TravelToolbox } from './components/TravelToolbox';
import { VoiceAssistant } from './components/VoiceAssistant';
import { getOrganizationSchema, getPackageSchema, getBlogSchema, PACKAGES, BLOG_POSTS } from './constants';

// Main Content Orchestrator
const MainContent: React.FC<{ onOpenStory: () => void }> = ({ onOpenStory }) => {
  const { activePage } = useApp();
  
  // Scroll to top when page changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activePage]);

  // Page Specific SEO logic
  const renderSEO = () => {
    switch (activePage) {
      case 'home':
        return (
          <SEO 
            title="Lombok Attractive Tour & Travel – Premium Lombok Tours & Private Driver"
            description="Your trusted travel agency in Lombok. Book premium tour packages, Gili Trawangan snorkeling, Rinjani trekking, and luxury honeymoon trips with private drivers."
            keywords="Lombok tour package, private driver lombok, gili trawangan tour, rinjani trekking, honeymoon lombok, travel agent lombok"
            schema={getOrganizationSchema()}
          />
        );
      case 'about':
        return (
          <SEO 
            title="About Us – Lombok Attractive Tour & Travel"
            description="Established in 2015, we are Lombok's leading premium travel agency offering curated experiences and professional local guides."
            type="profile"
            schema={getOrganizationSchema()}
          />
        );
      case 'packages':
        return (
          <SEO 
            title="Best Lombok Tour Packages 2025 – Gili, Pink Beach & Rinjani"
            description="Explore our best-selling Lombok tour packages. From Pink Beach day trips to Rinjani trekking adventures. All-inclusive prices with no hidden costs."
            keywords="paket wisata lombok, pink beach tour, rinjani trekking price, gili snorkeling package, lombok honeymoon package"
            type="product"
            schema={getPackageSchema(PACKAGES)}
          />
        );
      case 'planner':
        return (
           <SEO 
            title="AI Trip Planner – Custom Lombok Itinerary Generator"
            description="Plan your perfect Lombok holiday in seconds. Our AI Trip Planner generates a custom itinerary based on your budget, interests, and duration."
            keywords="lombok trip planner, lombok itinerary 3 days, lombok itinerary 4 days, custom tour lombok"
          />
        );
      case 'map':
        return (
          <SEO 
            title="Interactive 3D Map of Lombok Attractions"
            description="Explore Lombok virtually with our interactive 3D map. View 360 panoramas of Rinjani, Gili Trawangan, and Mandalika Circuit."
            keywords="lombok map tourist, 360 view lombok, virtual tour lombok"
          />
        );
      case 'gallery':
        return (
           <SEO 
            title="Lombok Destination Gallery – Photos & Inspiration"
            description="Browse stunning photos of Lombok's best destinations: Kuta Mandalika, Senaru Waterfalls, Gili Islands, and more."
            image="https://picsum.photos/id/1038/800/800"
          />
        );
      case 'blog':
        return (
          <SEO 
            title="Lombok Travel Guide & Tips – The Attractive Blog"
            description="Read our latest travel guides. Best time to visit Lombok, Gili Islands snorkeling guide, and hidden gems you must visit."
            type="article"
            schema={getBlogSchema(BLOG_POSTS)}
          />
        );
      case 'contact':
        return (
          <SEO 
            title="Contact Us – Lombok Attractive Tour & Travel"
            description="Get in touch with us via WhatsApp, Email or Phone. 24/7 Support for your Lombok holiday needs."
            keywords="contact lombok travel, travel agent lombok number"
          />
        );
      case 'fastboat':
        return <SEO title="Fastboat Tickets Bali to Gili Trawangan - Lombok Attractive" />;
      case 'accommodation':
        return <SEO title="Luxury Hotels & Villas in Lombok - Lombok Attractive" />;
      case 'transport':
        return <SEO title="Car Rental & Airport Transfers Lombok - Lombok Attractive" />;
      default:
        return <SEO />;
    }
  };

  return (
    <>
      {renderSEO()}
      {activePage === 'home' && (
        <>
          <Hero onOpenStory={onOpenStory} />
          <About isFullPage={false} />
          <Packages isFullPage={false} />
          <WhyUs />
          <Gallery isFullPage={false} />
          <Testimonials />
          <Blog isFullPage={false} />
          <BookingForm />
        </>
      )}
      {activePage === 'about' && (
        <>
          <About isFullPage={true} />
          <WhyUs />
          <Testimonials />
          <BookingForm />
        </>
      )}
      {activePage === 'packages' && (
        <>
           <Packages isFullPage={true} />
           <BookingForm />
        </>
      )}
      {activePage === 'planner' && (
        <>
           <TripPlanner />
           <BookingForm />
        </>
      )}
      {activePage === 'map' && (
        <>
           <SmartMap />
           <BookingForm />
        </>
      )}
      {activePage === 'gallery' && (
        <>
            <Gallery isFullPage={true} />
            <BookingForm />
        </>
      )}
      {activePage === 'blog' && (
         <>
            <Blog isFullPage={true} />
         </>
      )}
      {activePage === 'contact' && (
        <>
            <ContactPage />
            <BookingForm />
        </>
      )}
      {activePage === 'fastboat' && (
        <>
            <Fastboat />
            <BookingForm />
        </>
      )}
      {activePage === 'accommodation' && (
        <>
            <Accommodation />
            <BookingForm />
        </>
      )}
      {activePage === 'transport' && (
        <>
            <Transport />
            <BookingForm />
        </>
      )}
    </>
  );
};

const App: React.FC = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isStoryOpen, setIsStoryOpen] = useState(false);
  const [isToolboxOpen, setIsToolboxOpen] = useState(false);

  return (
    <AppProvider>
      <div className="antialiased text-white font-sans selection:bg-neonCyan selection:text-deepBlue">
        <Navbar />
        <WeatherWidget />
        
        <main>
           <MainContent onOpenStory={() => setIsStoryOpen(true)} />
        </main>
        
        <Footer />
        
        {/* Floating Elements */}
        <Chatbot isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
        <FloatingActions 
            onToggleChat={() => setIsChatOpen(!isChatOpen)} 
            onOpenToolbox={() => setIsToolboxOpen(true)}
        />
        <SocialProof />
        <TravelToolbox isOpen={isToolboxOpen} onClose={() => setIsToolboxOpen(false)} />
        <VoiceAssistant />
        
        {/* Story Mode Overlay */}
        <StoryMode isOpen={isStoryOpen} onClose={() => setIsStoryOpen(false)} />
      </div>
    </AppProvider>
  );
};

export default App;