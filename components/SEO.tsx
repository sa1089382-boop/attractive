import React, { useEffect } from 'react';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  type?: 'website' | 'article' | 'product' | 'profile';
  schema?: object;
  url?: string;
}

export const SEO: React.FC<SEOProps> = ({ 
  title = "Lombok Attractive – Premium Tour & Travel",
  description = "Explore Lombok with the best travel agency. We offer premium Lombok tours, Gili Island snorkeling, Rinjani trekking, honeymoon packages, and private drivers.",
  keywords = "lombok tour, lombok travel agency, gili tour, lombok honeymoon, rinjani trekking, lombok driver, paket wisata lombok, tour lombok murah",
  image = "https://picsum.photos/id/1015/1200/630",
  type = "website",
  schema,
  url = "https://lombokattractive.com/"
}) => {
  
  useEffect(() => {
    // 1. Update Title
    document.title = title;
    
    // Helper to update or create meta tags
    const setMeta = (selector: string, content: string) => {
      let element = document.querySelector(selector);
      if (!element) {
        element = document.createElement('meta');
        // Handle name vs property attributes
        if (selector.startsWith('meta[name')) {
            element.setAttribute('name', selector.replace('meta[name="', '').replace('"]', ''));
        } else if (selector.startsWith('meta[property')) {
            element.setAttribute('property', selector.replace('meta[property="', '').replace('"]', ''));
        }
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // 2. Standard Meta Tags
    setMeta('meta[name="description"]', description);
    setMeta('meta[name="keywords"]', keywords);
    setMeta('meta[name="robots"]', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
    
    // 3. Open Graph (Facebook/LinkedIn)
    setMeta('meta[property="og:locale"]', 'en_US');
    setMeta('meta[property="og:type"]', type);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[property="og:url"]', url);
    setMeta('meta[property="og:site_name"]', 'Lombok Attractive');
    setMeta('meta[property="og:image"]', image);
    setMeta('meta[property="og:image:alt"]', title);

    // 4. Twitter Card
    setMeta('meta[name="twitter:card"]', 'summary_large_image');
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', description);
    setMeta('meta[name="twitter:image"]', image);

    // 5. Canonical URL
    let linkCanonical = document.querySelector('link[rel="canonical"]');
    if (!linkCanonical) {
      linkCanonical = document.createElement('link');
      linkCanonical.setAttribute('rel', 'canonical');
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.setAttribute('href', url);

    // 6. JSON-LD Structured Data (Dynamic)
    const scriptId = "schema-json-ld";
    let script = document.getElementById(scriptId) as HTMLScriptElement;
    if (!script) {
        script = document.createElement('script');
        script.id = scriptId;
        script.type = "application/ld+json";
        document.head.appendChild(script);
    }
    
    // Default Organization Schema if specific schema not provided
    const baseSchema = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "TravelAgency",
                "@id": "https://lombokattractive.com/#organization",
                "name": "Lombok Attractive",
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
    };

    script.text = JSON.stringify(schema || baseSchema);

  }, [title, description, keywords, image, type, schema, url]);

  return null;
};