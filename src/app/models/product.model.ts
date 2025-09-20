export interface Product {
  id: number;
  name: string;
  tagline?: string; // short marketing tagline
  description: string;
  price: number;
  category: string;
  imageUrl: string;
  ingredients: string[];
  nutrition: string[];
  benefits: string[];
  rating?: number;
  featured?: boolean;
}
