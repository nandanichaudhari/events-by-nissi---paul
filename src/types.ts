export interface PortfolioItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'tablescapes' | 'weddings' | 'celebrations' | 'gift-hampers' | 'event-styling';
  image: string;
  secondaryImages?: string[];
  location: string;
  year: string;
  description: string;
  details: string[];
  quote?: string;
  aspectRatio?: 'tall' | 'wide' | 'square' | 'feature';
}

export interface ServicePillar {
  id: string;
  title: string;
  tagline: string;
  description: string;
  features: string[];
  image: string;
}

export interface InquiryFormData {
  fullName: string;
  email: string;
  phone: string;
  eventType: string;
  eventDate: string;
  guestCount: string;
  estimatedBudget: string;
  visionDetails: string;
  preferredServices: string[];
}
