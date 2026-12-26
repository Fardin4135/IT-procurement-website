export type Product = {
  id: string;
  name: string;
  eyebrow: string;
  description: string;
  features: string[];
  image: string;
  imageAlt: string;
  action: string;
};

export const products: Product[] = [
  {
    id: "macbook-air",
    name: "MacBook Air",
    eyebrow: "LIGHTWEIGHT. CAPABLE. READY FOR WORK.",
    description: "Lightweight performance for everyday business productivity, development and professional workflows.",
    features: ["Business productivity", "Portable design", "Professional workflows"],
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Premium laptop on a clean desk",
    action: "Enquire about MacBook Air"
  },
  {
    id: "macbook-pro",
    name: "MacBook Pro",
    eyebrow: "PERFORMANCE FOR DEMANDING TEAMS.",
    description: "Advanced performance for developers, designers, creative professionals and demanding workloads.",
    features: ["Development workflows", "Creative production", "Performance-focused tasks"],
    image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Professional laptop workstation",
    action: "Enquire about MacBook Pro"
  },
  {
    id: "corporate-it-hardware",
    name: "Corporate IT Hardware",
    eyebrow: "EQUIP THE WHOLE WORKSPACE.",
    description: "Technology equipment and peripherals for complete business workspaces.",
    features: ["Business laptops", "Monitors and accessories", "Networking equipment"],
    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Modern technology equipment",
    action: "Explore IT hardware"
  },
  {
    id: "apple-business-solutions",
    name: "Apple Business Solutions",
    eyebrow: "A COORDINATED DEVICE EXPERIENCE.",
    description: "Business device procurement and deployment coordination for teams that work across Apple devices.",
    features: ["Device procurement", "Business deployment", "Configuration assistance"],
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Apple-style professional workspace",
    action: "Explore solutions"
  }
];
