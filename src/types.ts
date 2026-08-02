export interface Destination {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  tag: string;
  highlights: string[];
  duration: string;
}

export interface Experience {
  id: string;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
}

export interface PackagePlan {
  id: string;
  name: string;
  badge?: string;
  isPopular?: boolean;
  priceFrom: string;
  installments: string;
  duration: string;
  hotel: string;
  breakfast: string;
  tours: string;
  transfer: string;
  insurance: string;
  extras: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  city: string;
  avatar: string;
  rating: number;
  text: string;
  packageTaken: string;
  date: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  location: string;
  imageUrl: string;
  aspect: 'tall' | 'wide' | 'square';
}

export interface QuoteFormData {
  name: string;
  phone: string;
  destination: string;
  travelDate: string;
  travelers: string;
  selectedPackage: string;
  message?: string;
}
