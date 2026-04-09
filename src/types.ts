export interface Business {
  id: string;
  name: string;
  category: string;
  city: string;
  phone: string;
  rating: number;
  reviews: number;
  image: string;
}

export interface Lead {
  id: string;
  businessId: string;
  businessName: string;
  category: string;
  timestamp: number;
  type: 'call' | 'whatsapp';
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}
