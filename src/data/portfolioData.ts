import { PortfolioItem, ServicePillar } from '../types';

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'chateau-candlelight',
    title: 'The Ivory Table',
    subtitle: 'Château Candlelight & Fine Crystal',
    category: 'tablescapes',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=85',
    secondaryImages: [
      'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=1200&q=85'
    ],
    location: 'Provence, France',
    year: '2025',
    description: 'An intimate 40-guest dinner table styled with custom brass candlesticks, hand-embroidered Italian linen, dusty rose flora, and hand-cut crystal glassware.',
    details: ['Custom Taper Candles', 'Hand-calligraved Vellum Menus', 'Antiqued Brass Accents', 'Garden Rose & Hydrangea Florals'],
    quote: 'The most sublime, breathtaking table setup our guests had ever witnessed.',
    aspectRatio: 'feature'
  },
  {
    id: 'evening-in-champagne',
    title: 'An Evening in Champagne',
    subtitle: 'Editorial Lake Como Wedding Architecture',
    category: 'weddings',
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1600&q=85',
    secondaryImages: [
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1200&q=85'
    ],
    location: 'Lake Como, Italy',
    year: '2025',
    description: 'A three-day luxury wedding celebration featuring romantic ivory floral arches, bespoke velvet seating, and a sunset waterfront champagne bar.',
    details: ['Monogrammed Velvet Seating', 'Organic White Floral Arches', 'Custom Acoustic Stage Styling', 'Ambient Floating Water Candles'],
    quote: 'Nissi & Paul turned our vision into a timeless masterpiece.',
    aspectRatio: 'tall'
  },
  {
    id: 'celebration-in-bloom',
    title: 'A Celebration in Bloom',
    subtitle: 'Sensory Summer Soirée & Garden Styling',
    category: 'celebrations',
    image: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=1600&q=85',
    secondaryImages: [
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=85'
    ],
    location: 'Florence, Italy',
    year: '2025',
    description: 'A whimsical private courtyard dining experience with hanging festoon lights, gold-rimmed porcelain, and olive leaf garlands.',
    details: ['Hanging Overhead Floral Grid', 'Gold Plated Fine Cutlery', 'Artisan Olive Oil Favor Bottles', 'Custom Linen Napkins'],
    quote: 'Every detail felt deeply personal, romantic, and effortlessly high-fashion.',
    aspectRatio: 'square'
  },
  {
    id: 'little-luxuries-hamper',
    title: 'Little Luxuries Box',
    subtitle: 'Curated Artisan Gifting & VIP Hampers',
    category: 'gift-hampers',
    image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1600&q=85',
    secondaryImages: [
      'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=1200&q=85'
    ],
    location: 'Bespoke Studio Collection',
    year: '2026',
    description: 'Handcrafted luxury gift hamper featuring French champagne, bespoke ceramic vessel, organic candle, hand-dipped chocolates, and dried botanical sprigs.',
    details: ['Champagne Satin Ribbon Seal', 'Hand-poured Soy Candle', 'Personalized Wax-Sealed Letter', 'Artisanal Confections'],
    quote: 'An unforgettable impression before the event even began.',
    aspectRatio: 'wide'
  },
  {
    id: 'intimate-affair-styling',
    title: 'The Intimate Affair',
    subtitle: 'Complete Estate Venue Transformation',
    category: 'event-styling',
    image: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1600&q=85',
    secondaryImages: [
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85'
    ],
    location: 'Cotswolds, UK',
    year: '2025',
    description: 'Complete environmental styling combining muted rose silk, matte ceramic place settings, and dramatic candlelight architectural grids.',
    details: ['Layered Raw Silk Runners', 'Handblown Smoked Glass Vases', 'Custom Acrylic Namecards', 'Soy Wax Tapers'],
    quote: 'Pure poetic poetry on a table.',
    aspectRatio: 'tall'
  },
  {
    id: 'solstice-botanical-tablescape',
    title: 'Muted Rose & Champagne Table',
    subtitle: 'Tactile Textiles & Soft Floral Layers',
    category: 'tablescapes',
    image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1600&q=85',
    secondaryImages: [
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=85'
    ],
    location: 'London, UK',
    year: '2025',
    description: 'Layered textures of champagne silk, matte ceramic plates, and delicate ranunculus blooms for an autumn estate reception.',
    details: ['Layered Raw Silk Runners', 'Handblown Smoked Glass Vases', 'Custom Acrylic Namecards', 'Soy Wax Tapers'],
    quote: 'Captivating elegance with an effortless organic touch.',
    aspectRatio: 'square'
  },
  {
    id: 'bridal-suite-keepsake',
    title: 'Bridal Suite Keepsake',
    subtitle: 'Morning-Of Curation & Keepsake Box',
    category: 'gift-hampers',
    image: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=1600&q=85',
    secondaryImages: [
      'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1200&q=85'
    ],
    location: 'Bespoke Studio Collection',
    year: '2026',
    description: 'A curated bridal morning gift box featuring silk kimono robe, personalized champagne flute, velvet ring box, and organic rose water.',
    details: ['Custom Monogrammed Wooden Box', 'Mulberry Silk Robe', 'Handmade Leather Journal', 'Preserved Rose Stem'],
    quote: 'The highlight of my wedding morning preparations.',
    aspectRatio: 'wide'
  },
  {
    id: 'palazzo-sunset-wedding',
    title: 'Palazzo Sunset Celebration',
    subtitle: 'Venetian Courtyard Wedding Architecture',
    category: 'weddings',
    image: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1600&q=85',
    secondaryImages: [
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85'
    ],
    location: 'Venice, Italy',
    year: '2025',
    description: 'Atmospheric canal-side wedding styling complete with gold cutlery, botanical chandelier installations, and personalized guest keepsakes.',
    details: ['Custom Botanical Chandeliers', 'Gold Cutlery', 'Silk Ribbon Menu Bindings', 'Gondola Entrance Styling'],
    quote: 'A dreamscape brought to life with total perfection.',
    aspectRatio: 'tall'
  }
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'tablescape-design',
    title: 'Tablescape Styling',
    tagline: 'Artistry at the Table',
    description: 'We craft immersive dining table environments using rare linens, custom floral installations, artisan stationery, and hand-selected tableware.',
    features: ['Custom Floral Design & Installation', 'Bespoke Tableware & Cutlery Sourcing', 'Candle & Lighting Architecture', 'Personalized Calligraphy Place Cards'],
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'wedding-planning',
    title: 'Wedding Styling & Architecture',
    tagline: 'Timeless Celebrations',
    description: 'Full-service concept creation, aesthetic direction, and vendor orchestration for destination and boutique weddings worldwide.',
    features: ['3D Spatial Layout & Renderings', 'Vendor & Artisan Curation', 'On-Site Styling Supervision', 'Guest Experience Journey Mapping'],
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'curated-hampers',
    title: 'Bespoke Gift Hampers',
    tagline: 'Thoughtful Curations',
    description: 'Handcrafted luxury gift boxes tailored for corporate VIP gifts, wedding welcome packages, bridal party keepsakes, and private milestones.',
    features: ['Custom Monogram Packaging', 'Artisan & Gourmet Sourcing', 'Bespoke Wax Seals & Calligraphy', 'Worldwide Direct Shipping'],
    image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'private-soirees',
    title: 'Private Soirées & Brand Events',
    tagline: 'Unforgettable Atmospheres',
    description: 'Elevating corporate galas, fashion dinners, anniversary soirees, and intimate garden gatherings into unforgettable sensory stories.',
    features: ['Atmospheric Lighting Design', 'Custom Photo Backdrops & Lounges', 'Sensory Menu Integration', 'Full Event Flow Management'],
    image: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=800&q=80'
  }
];
