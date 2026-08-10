export interface ServiceDetailItem {
  id: string;
  number: string;
  title: string;
  oneLiner: string;
  fullDescription: string;
  features: string[];
  previewImage: string;
}

export interface ExperienceStage {
  number: string;
  title: string;
  summary: string;
  description: string;
  deliverables: string[];
}

export interface WhyUsPoint {
  id: string;
  title: string;
  description: string;
  iconName: 'table' | 'floral' | 'gift' | 'sparkles';
}

export const SIGNATURE_SERVICES_DATA: ServiceDetailItem[] = [
  {
    id: 'tablescape-design',
    number: '01',
    title: 'Tablescape Design',
    oneLiner: 'Thoughtfully layered tables designed around your celebration, mood and story.',
    fullDescription: 'We design immersive dining environments where fine crystal, antiqued cutlery, hand-embroidered textiles, and taper candles converge into a tactile sensory landscape.',
    features: ['Custom Floral & Candle Installations', 'Bespoke Stationery & Calligraphy', 'Artisan Cutlery & Ceramic Sourcing', 'Color Palette & Texture Curation'],
    previewImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=85'
  },
  {
    id: 'wedding-styling',
    number: '02',
    title: 'Wedding Styling & Architecture',
    oneLiner: 'Sensory spatial design and aesthetic direction for boutique & destination weddings.',
    fullDescription: 'From dramatic ceremonial floral arches to intimate candlelit reception lounges, we sculpt cohesive visual narratives that honor your love story.',
    features: ['3D Moodboards & Spatial Renderings', 'Ceremony & Reception Architecture', 'Lounge & Bar Area Styling', 'Lighting & Atmospheric Curation'],
    previewImage: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=85'
  },
  {
    id: 'event-styling',
    number: '03',
    title: 'Event Styling',
    oneLiner: 'Transforming private estates and venues into atmospheric dreamscapes.',
    fullDescription: 'Comprehensive environmental styling that harmonizes lighting, florals, furniture, and tactile touchpoints to evoke true warmth and luxury.',
    features: ['Full Venue Aesthetic Direction', 'Custom Backdrop & Photo Lounge', 'Custom Linens & Drapery', 'On-Site Styling Orchestration'],
    previewImage: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1000&q=85'
  },
  {
    id: 'gift-hampers',
    number: '04',
    title: 'Bespoke Gift Hampers',
    oneLiner: 'Curated artisan gift boxes for wedding welcome gifts, VIPs, and milestones.',
    fullDescription: 'Handcrafted luxury gift collections adorned with champagne satin ribbons, wax seals, hand-poured soy candles, and gourmet artisan confections.',
    features: ['Custom Monogram Packaging', 'Artisan Gourmet & Keepsake Sourcing', 'Wax-Sealed Hand Lettering', 'Direct Doorstep or Suite Delivery'],
    previewImage: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1000&q=85'
  },
  {
    id: 'celebration-design',
    number: '05',
    title: 'Celebration Design',
    oneLiner: 'Elevating milestone birthdays, anniversaries, and fashion dinners.',
    fullDescription: 'Intimate, high-concept styling designed for hosts who want every guest to step into an extraordinary, highly curated dining setting.',
    features: ['Concept & Theme Ideation', 'Sensory Menu & Table Integration', 'Bespoke Favor Curation', 'Full Setup & Breakdown Management'],
    previewImage: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=1000&q=85'
  },
  {
    id: 'wedding-planning',
    number: '06',
    title: 'Full Wedding Planning & Coordination',
    oneLiner: 'End-to-end design, vendor curation, and flawless event execution.',
    fullDescription: 'A seamless journey from initial moodboarding to the final farewell toast. We manage all logistics while maintaining uncompromised aesthetic integrity.',
    features: ['Master Timeline & Budget Management', 'Elite Artisan Vendor Assembly', 'Guest Journey & Transport Mapping', 'Full Day-Of Event Direction'],
    previewImage: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1000&q=85'
  }
];

export const EXPERIENCE_STAGES: ExperienceStage[] = [
  {
    number: '01',
    title: 'Imagine',
    summary: 'Understanding the mood, story and feeling you want to create.',
    description: 'We listen to your vision, explore your personal aesthetic inspirations, and map out a sensory blueprint that captures the exact emotion of your celebration.',
    deliverables: ['In-Depth Vision & Aesthetic Consultation', 'Tactile Color & Material Palette Creation', 'Spatial Concept Proposal']
  },
  {
    number: '02',
    title: 'Curate',
    summary: 'Selecting the details, textures, colors and elements that bring it together.',
    description: 'Every candle, flower stem, ribbon, and napkin is carefully sourced. We collaborate with master artisans to craft bespoke elements unique to your event.',
    deliverables: ['Custom Tableware & Linen Sourcing', 'Florals & Lighting Design Mockups', 'Artisan Stationery & Favors Styling']
  },
  {
    number: '03',
    title: 'Celebrate',
    summary: 'Creating a setting that guests remember long after the moment is over.',
    description: 'On the day of your event, our team quietly handles every placement and micro-detail, ensuring a effortless transformation so you can completely immerse in the moment.',
    deliverables: ['On-Site Styling Supervision & Installation', 'Vendor & Lighting Flow Orchestration', 'Complete End-of-Night Breakdown']
  }
];

export const WHY_US_POINTS: WhyUsPoint[] = [
  {
    id: 'thoughtful-styling',
    title: 'Thoughtful Styling',
    description: 'Every element has a purpose. Nothing is placed by accident, ensuring a harmonious and meaningful atmosphere.',
    iconName: 'table'
  },
  {
    id: 'personal-details',
    title: 'Personal Details',
    description: 'Your celebration should feel genuinely like yours, infused with custom touches that reflect your story.',
    iconName: 'gift'
  },
  {
    id: 'refined-aesthetics',
    title: 'Refined Aesthetics',
    description: 'Beautifully balanced colors, subtle textures, and soft lighting curated with editorial precision.',
    iconName: 'floral'
  },
  {
    id: 'seamless-experience',
    title: 'Seamless Experience',
    description: 'From initial concept to final farewell, every step is handled with calm professional expertise.',
    iconName: 'sparkles'
  }
];
