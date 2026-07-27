export type TripType = 'local' | 'outstation_oneway' | 'outstation_round' | 'airport';

export interface VehicleOption {
  id: string;
  name: string;
  category: 'Hatchback' | 'Sedan' | 'SUV' | 'Luxury SUV' | 'Tempo Traveller';
  models: string;
  seatingCapacity: number;
  luggageCapacity: number;
  ratePerKm: number;
  localPackage8hr80km: number;
  image: string;
  features: string[];
  recommendedFor: string;
  popularFor: string;
}

export interface PopularRoute {
  id: string;
  origin: string;
  destination: string;
  distanceKm: number;
  estimatedTime: string;
  startingPrice: number;
  tollNote: string;
  category: 'Airport Transfer' | 'Outstation' | 'Hill Station' | 'Pilgrimage';
  popularVehicle: string;
  highlights: string[];
  badge?: string;
}

export interface BusinessConfig {
  companyName: string;
  tagline: string;
  whatsappNumber: string; // e.g. "919876543210" without '+'
  phoneNumber: string; // e.g. "+91 98765 43210"
  secondaryPhone: string;
  email: string;
  address: string;
  gstNumber: string;
  operatingHours: string;
}

export interface Review {
  id: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  tripType: string;
  comment: string;
  verified: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'Booking' | 'Pricing' | 'Vehicles' | 'Safety';
}
