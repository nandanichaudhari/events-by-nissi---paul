export interface TestimonialItem {
  id: string;
  quote: string;
  clientName: string;
  eventType: string;
  year: string;
  image: string;
  isDemoData: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: 'testi-1',
    quote: 'They transformed every little detail into something that felt completely ours. Our guests couldn’t stop talking about the candlelit tablescape.',
    clientName: 'Sarah & Daniel Vance',
    eventType: 'Château Wedding Celebration',
    year: '2026',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=85',
    isDemoData: true
  },
  {
    id: 'testi-2',
    quote: 'Nissi & Paul possess an effortless, high-fashion eye for styling. From the raw silk runners to the custom wax seals on our hampers, everything was perfection.',
    clientName: 'Julian & Camilla Thorne',
    eventType: 'Private Villa Anniversary Soirée',
    year: '2025',
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=85',
    isDemoData: true
  },
  {
    id: 'testi-3',
    quote: 'Working with them was the calmest part of our wedding journey. They listened to our story and created an environment that was deeply emotional and breathtaking.',
    clientName: 'Elena & Marcus Moreau',
    eventType: 'Lake Como Destination Nuptials',
    year: '2025',
    image: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=1000&q=85',
    isDemoData: true
  }
];

export const FAQ_DATA: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What types of events do you style & design?',
    answer: 'We specialize in luxury weddings, intimate private dinners, milestone celebrations, luxury brand soirées, and bespoke artisan gift hampers. Each project is tailored specifically to your aesthetic vision.'
  },
  {
    id: 'faq-2',
    question: 'How far in advance should we enquire for our event?',
    answer: 'For destination weddings and large estate celebrations, we recommend booking 6 to 12 months in advance. For intimate tablescapes and custom gift curations, 6 to 12 weeks advance notice is ideal.'
  },
  {
    id: 'faq-3',
    question: 'Do you offer customized styling for unique concepts?',
    answer: 'Absolutely. We do not use cookie-cutter templates. Every color palette, linen texture, tableware pairing, and floral arrangement is curated specifically for your event.'
  },
  {
    id: 'faq-4',
    question: 'Can you work alongside our existing wedding planner or venue?',
    answer: 'Yes! We frequently collaborate with top destination venue managers, private chefs, and event planners to handle the aesthetic direction, tablescapes, and spatial design seamlessly.'
  },
  {
    id: 'faq-5',
    question: 'Do you design gift hampers for wedding guests and corporate VIPs?',
    answer: 'Yes, our Bespoke Gift Hampers include custom monogrammed boxes, artisan gourmet confections, hand-poured soy candles, and personalized wax-sealed lettering delivered directly to your venue or guests.'
  }
];
