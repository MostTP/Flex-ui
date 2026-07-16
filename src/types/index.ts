import type { LucideIcon } from "lucide-react";

export interface Category {
  name: string;
  description: string;
  items: string;
  icon: LucideIcon;
  iconBg: string;
  iconColor: string;
}

export interface Listing {
  _id?: string;
  id?: string;
  title: string;
  price: number | string;
  location: string;
  seller?: string;
  sellerInitial?: string;
  sellerId?: {
    _id?: string;
    name?: string;
    rating?: number;
    trustScore?: number;
    totalSales?: number;
  } | string;
  rating?: number | string;
  condition?: string;
  conditionDot?: string;
  conditionText?: string;
  gradient?: string;
  featured?: boolean;
  category?: string;
  description?: string;
  sellerSales?: number;
  sellerTrust?: number;
  originalPrice?: number | string;
  itemId?: string;
  posted?: string;
  views?: number;
  images?: string[];
  createdAt?: string;
}

export interface Step {
  icon: LucideIcon;
  title: string;
  description: string;
  gold?: boolean;
}

export interface Testimonial {
  quote: string;
  name: string;
  detail: string;
  initial: string;
  stars: number;
}
