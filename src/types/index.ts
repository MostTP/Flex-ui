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
  id: string;
  title: string;
  price: string;
  location: string;
  seller: string;
  sellerInitial: string;
  rating: string;
  condition: string;
  conditionDot: string;
  conditionText: string;
  featured?: boolean;
  gradient: string;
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
