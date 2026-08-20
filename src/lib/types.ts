export interface Product {
  id: number;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  size: string;
  serves: string;
  category: string;
  categoryLabel: string;
  featured: boolean;
  badge: string;
  rating: number;
  reviewCount: number;
  ingredients: string[];
  createdAt: Date;
}

export interface ProductImage {
  id: number;
  url: string;
  alt: string;
  position: number;
}

export interface ProductWithImages extends Product {
  images: ProductImage[];
}

export interface ProductWithReviews extends ProductWithImages {
  reviews: Review[];
}

export interface Review {
  id: number;
  author: string;
  rating: number;
  title: string;
  body: string;
  createdAt: Date;
}

export interface CartItem {
  slug: string;
  name: string;
  size: string;
  price: number;
  image: string;
  qty: number;
}

export interface CategoryInfo {
  slug: string;
  label: string;
  description: string;
  image: string;
}
