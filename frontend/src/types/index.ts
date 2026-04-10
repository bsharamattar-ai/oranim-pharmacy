export interface Service {
  id: string;
  titleHe: string;
  titleEn?: string;
  descriptionHe: string;
  descriptionEn?: string;
  icon: string;
  order: number;
}

export interface Product {
  id: string;
  nameHe: string;
  nameEn?: string;
  descriptionHe: string;
  descriptionEn?: string;
  category: string;
  price?: number;
  imageUrl?: string;
  inStock: boolean;
  featured: boolean;
  order: number;
}

export interface ContactInfo {
  id: string;
  type: string;
  labelHe: string;
  labelEn?: string;
  value: string;
  icon?: string;
  order: number;
}

export interface Testimonial {
  id: string;
  nameHe: string;
  nameEn?: string;
  contentHe: string;
  contentEn?: string;
  rating: number;
  date: string;
  featured: boolean;
}

export interface Team {
  id: string;
  nameHe: string;
  nameEn?: string;
  titleHe: string;
  titleEn?: string;
  bioHe?: string;
  bioEn?: string;
  imageUrl?: string;
  order: number;
}

export interface SharamPromotion {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  link: string;
  category?: string;
}
