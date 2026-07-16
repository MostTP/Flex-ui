import {
  BookOpen,
  MapPin,
  MessageCircle,
  Search,
  Shirt,
  Smartphone,
  Sofa,
  Star,
} from "lucide-react";
import type { Category, Listing, Step, Testimonial } from "@/types";

export const WHATSAPP_URL =
  "https://wa.me/2348000000000?text=Hi%20KSU%20Market";

export const categories: Category[] = [
  {
    name: "Electronics",
    description: "Phones, Laptops, Chargers",
    items: "120+ items",
    icon: Smartphone,
    iconBg: "bg-blue-50",
    iconColor: "text-blue-500",
  },
  {
    name: "Textbooks",
    description: "Course Books, Handouts",
    items: "350+ items",
    icon: BookOpen,
    iconBg: "bg-green-50",
    iconColor: "text-green-600",
  },
  {
    name: "Furniture",
    description: "Mattress, Table, Chair",
    items: "80+ items",
    icon: Sofa,
    iconBg: "bg-orange-50",
    iconColor: "text-orange-500",
  },
  {
    name: "Fashion",
    description: "Clothes, Shoes, Bags",
    items: "200+ items",
    icon: Shirt,
    iconBg: "bg-purple-50",
    iconColor: "text-purple-500",
  },
];

export const steps: Step[] = [
  {
    icon: MessageCircle,
    title: "01. Chat on WhatsApp",
    description: "Message our bot. No app download. Works on any phone.",
  },
  {
    icon: Search,
    title: "02. Browse or List",
    description: "Find what you need or snap photos of what you're selling.",
    gold: true,
  },
  {
    icon: MapPin,
    title: "03. Meet on Campus",
    description: "Agree on a verified spot. Library, SUB, Gate A.",
  },
  {
    icon: Star,
    title: "04. Rate & Build Trust",
    description: "Leave reviews. Earn verified badges. Trade with confidence.",
    gold: true,
  },
];

export const listings: Listing[] = [
  {
    id: "ksu-2847",
    title: "Infinix Hot 10 — Clean, Boxed",
    price: "₦28,000",
    location: "Library Front",
    seller: "Tunde",
    sellerInitial: "T",
    rating: "4.8",
    condition: "Good",
    conditionDot: "bg-blue-500",
    conditionText: "text-blue-700",
    featured: true,
    category: "Electronics",
    description:
      "Infinix Hot 10 with 4GB RAM and 64GB storage. Battery health is excellent. Comes with original charger and box. Minor scratch on the back cover.",
    sellerSales: 12,
    sellerTrust: 85,
    originalPrice: "₦43,000",
    itemId: "#KSU-2847",
    posted: "2 days ago",
    views: 145,
    gradient: "linear-gradient(135deg, #0ea5e9, #38bdf8)",
  },
  {
    id: "ksu-2848",
    title: "GST 101 Textbook (Latest Edition)",
    price: "₦1,500",
    location: "Faculty of Arts",
    seller: "Amina",
    sellerInitial: "A",
    rating: "4.8",
    condition: "Excellent",
    conditionDot: "bg-green-500",
    conditionText: "text-green-700",
    category: "Textbooks",
    description:
      "Well-kept GST 101 textbook for the latest syllabus. Ideal for second semester revision and exam prep.",
    sellerSales: 8,
    sellerTrust: 91,
    itemId: "#KSU-2848",
    posted: "5 hours ago",
    views: 68,
    gradient: "linear-gradient(135deg, #22c55e, #16a34a)",
  },
  {
    id: "ksu-2849",
    title: "Foam Mattress 6x4",
    price: "₦18,000",
    location: "Hostel Block C",
    seller: "Fatima",
    sellerInitial: "F",
    rating: "4.8",
    condition: "Good",
    conditionDot: "bg-blue-500",
    conditionText: "text-blue-700",
    category: "Furniture",
    description:
      "Soft foam mattress in good condition. Perfect for a single student room and easy to move around campus.",
    sellerSales: 15,
    sellerTrust: 87,
    itemId: "#KSU-2849",
    posted: "1 day ago",
    views: 103,
    gradient: "linear-gradient(135deg, #f97316, #fb923c)",
  },
  {
    id: "ksu-2850",
    title: "HP Pavilion Laptop — i5, 8GB",
    price: "₦145,000",
    location: "SUB",
    seller: "Kunle",
    sellerInitial: "K",
    rating: "4.8",
    condition: "Good",
    conditionDot: "bg-blue-500",
    conditionText: "text-blue-700",
    featured: true,
    category: "Electronics",
    description:
      "HP Pavilion laptop with Intel i5 processor and 8GB RAM. Clean body and solid performance for coursework and study apps.",
    sellerSales: 20,
    sellerTrust: 88,
    itemId: "#KSU-2850",
    posted: "3 days ago",
    views: 212,
    gradient: "linear-gradient(135deg, #6366f1, #818cf8)",
  },
];

export const testimonials: Testimonial[] = [
  {
    quote: "Sold my GST textbooks in 2 hours! The WhatsApp bot made it so easy.",
    name: "Amina",
    detail: "300L Biochemistry",
    initial: "A",
    stars: 5,
  },
  {
    quote:
      "Bought a used laptop for ₦30k less than market price. Verified seller too!",
    name: "Tunde",
    detail: "400L Computer Science",
    initial: "T",
    stars: 5,
  },
  {
    quote:
      "I love that we only meet on campus. Feels so much safer than Jiji.",
    name: "Fatima",
    detail: "200L Accounting",
    initial: "F",
    stars: 4,
  },
];

export const safetyPoints = [
  "Verified Student IDs",
  "Campus-Only Meetup Spots",
  "Rating & Review System",
  "Admin Moderation 24/7",
  "Report Suspicious Activity",
];

export const heroAvatars = [
  { initial: "A", color: "#006633" },
  { initial: "T", color: "#0284c7" },
  { initial: "F", color: "#f59e0b" },
  { initial: "K", color: "#a855f7" },
];
