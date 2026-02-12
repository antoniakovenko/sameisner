export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  description: string;
  shortDescription: string;
  ageRange: string;
  theme: string;
  images: string[];
  features: string[];
  inStock: boolean;
  isNew: boolean;
  isBestseller: boolean;
  color: string;
  icon: string;
  contents: string[];
}

export interface PersonalizationData {
  childName: string;
  childAge?: number;
  isGift: boolean;
  giftMessage?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  personalization: PersonalizationData[];
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  text: string;
  childAge: number;
  date: string;
  productSlug?: string;
}
