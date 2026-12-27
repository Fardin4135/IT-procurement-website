export type ProductCategory = "mac" | "iphone" | "windows" | "accessories";

export type Product = {
  id: string;
  name: string;
  category: ProductCategory;
  categoryLabel: string;
  eyebrow: string;
  badge?: string;
  description: string;
  features: string[];
  variants: string[];
  image: string;
  imageAlt: string;
  action: string;
  featured?: boolean;
};

export const productCategories: { id: "all" | ProductCategory; label: string; shortLabel: string; description: string }[] = [
  { id: "all", label: "All Products", shortLabel: "All", description: "Complete corporate hardware and accessories catalog." },
  { id: "mac", label: "Apple Mac", shortLabel: "Mac", description: "MacBook Air, MacBook Pro, MacBook Neo, iMac & Mac mini." },
  { id: "iphone", label: "iPhone", shortLabel: "iPhone", description: "iPhone 18, 17, 16 series and all variants on request." },
  { id: "windows", label: "Windows Laptops", shortLabel: "Windows", description: "Enterprise fleets from Dell, HP & Lenovo." },
  { id: "accessories", label: "Apple Accessories", shortLabel: "Accessories", description: "Audio, input, charging, docks, cases & essentials." }
];

export const products: Product[] = [
  // ── APPLE MAC ──
  {
    id: "macbook-air",
    name: "MacBook Air",
    category: "mac",
    categoryLabel: "Apple Mac",
    eyebrow: "LIGHTWEIGHT. SILENT. READY FOR WORK.",
    badge: "Bestseller",
    description: "Thin, fanless aluminum notebooks built for everyday business productivity, leadership teams, and hybrid professionals.",
    features: ["All-day battery mobility", "13-inch & 15-inch displays", "Ideal for corporate fleets"],
    variants: ["MacBook Air 13-inch", "MacBook Air 15-inch", "Custom RAM & SSD configs", "All finishes available"],
    image: "/images/macbook-air.jpg",
    imageAlt: "MacBook Air aluminum laptop on a clean studio surface",
    action: "Request quote",
    featured: true
  },
  {
    id: "macbook-pro",
    name: "MacBook Pro",
    category: "mac",
    categoryLabel: "Apple Mac",
    eyebrow: "PERFORMANCE FOR DEMANDING TEAMS.",
    badge: "Pro Series",
    description: "High-performance workstations engineered for software developers, designers, video editors, and intensive corporate workloads.",
    features: ["Pro & Max chip configurations", "Liquid Retina XDR displays", "14-inch & 16-inch models"],
    variants: ["MacBook Pro 14-inch", "MacBook Pro 16-inch", "Space Black & Silver", "Enterprise CTO configs"],
    image: "/images/macbook-pro.jpg",
    imageAlt: "Space Black MacBook Pro 14-inch and 16-inch studio showcase",
    action: "Request quote",
    featured: true
  },
  {
    id: "macbook-neo",
    name: "MacBook Neo",
    category: "mac",
    categoryLabel: "Apple Mac",
    eyebrow: "MODERN. AGILE. BUILT FOR TOMORROW.",
    badge: "New Lineup",
    description: "A sleek, contemporary MacBook option for modern teams looking for streamlined everyday computing, clean portability, and effortless setup.",
    features: ["Ultra-slim modern profile", "Sharp edge-to-edge display", "Bulk onboarding ready"],
    variants: ["Standard Configuration", "Upgraded Memory & Storage", "Multiple finish options", "Corporate bulk supply"],
    image: "/images/macbook-neo.jpg",
    imageAlt: "MacBook Neo ultra-slim laptop on a minimalist studio background",
    action: "Request quote",
    featured: true
  },
  {
    id: "imac",
    name: "iMac",
    category: "mac",
    categoryLabel: "Apple Mac",
    eyebrow: "ALL-IN-ONE DESKTOP ELEGANCE.",
    badge: "Desktop",
    description: "A striking 24-inch All-in-One desktop that simplifies office desks, front-of-house reception spaces, and creative studio setups.",
    features: ["24-inch 4.5K Retina display", "Clean single-cable desk setup", "Matching keyboard & mouse"],
    variants: ["iMac 24-inch Standard", "iMac 24-inch Expanded Ports", "Full colour lineup", "Unified memory upgrades"],
    image: "/images/imac.jpg",
    imageAlt: "24-inch silver All-in-One iMac desktop with wireless keyboard and mouse",
    action: "Request quote"
  },
  {
    id: "mac-mini",
    name: "Mac mini",
    category: "mac",
    categoryLabel: "Apple Mac",
    eyebrow: "COMPACT DESKTOP POWERHOUSE.",
    badge: "Desktop",
    description: "Remarkably small yet remarkably capable desktop computers suited for engineering desks, build servers, conference rooms, and dual-monitor offices.",
    features: ["Ultra-compact footprint", "Rich port connectivity", "Silent corporate operation"],
    variants: ["Mac mini Standard", "Mac mini Pro Config", "Custom RAM & Storage", "Rack & desk ready"],
    image: "/images/mac-mini.jpg",
    imageAlt: "Compact anodized aluminum Mac mini desktop computer",
    action: "Request quote"
  },

  // ── APPLE iPHONE ──
  {
    id: "iphone-18-series",
    name: "iPhone 18 Series",
    category: "iphone",
    categoryLabel: "iPhone",
    eyebrow: "FLAGSHIP MOBILE FLEET — ALL VARIANTS.",
    badge: "Latest Series",
    description: "Source the complete iPhone 18 lineup for executive upgrades, field teams, and enterprise mobility programmes across every storage tier and finish.",
    features: ["All variants & storage options", "Executive & bulk corporate supply", "GST invoicing & documentation"],
    variants: ["iPhone 18", "iPhone 18 Air / Plus", "iPhone 18 Pro", "iPhone 18 Pro Max"],
    image: "/images/iphone-18-series.jpg",
    imageAlt: "Flagship iPhone 18 series titanium smartphones lineup",
    action: "Request quote",
    featured: true
  },
  {
    id: "iphone-17-series",
    name: "iPhone 17 Series",
    category: "iphone",
    categoryLabel: "iPhone",
    eyebrow: "PROVEN PERFORMANCE — ALL VARIANTS.",
    badge: "All Variants",
    description: "Complete range of iPhone 17 models suited for modern business communication, app testing labs, and team-wide device deployments.",
    features: ["Every model & finish available", "All storage capacities", "Bulk & single-unit requests"],
    variants: ["iPhone 17", "iPhone 17 Air / Plus", "iPhone 17 Pro", "iPhone 17 Pro Max"],
    image: "/images/iphone-17-series.jpg",
    imageAlt: "iPhone 17 series smartphones lineup in modern finishes",
    action: "Request quote"
  },
  {
    id: "iphone-16-series",
    name: "iPhone 16 Series",
    category: "iphone",
    categoryLabel: "iPhone",
    eyebrow: "DEPENDABLE BUSINESS MOBILITY.",
    badge: "All Variants",
    description: "Every iPhone 16 variant sourced cleanly for corporate rollouts, sales teams, and QA testing — plus earlier iPhone models available on request.",
    features: ["Full 16 lineup in all colours", "Ideal for company phone fleets", "Older models also sourced"],
    variants: ["iPhone 16", "iPhone 16 Plus", "iPhone 16 Pro", "iPhone 16 Pro Max", "iPhone 16e & earlier models"],
    image: "/images/iphone-16-series.jpg",
    imageAlt: "iPhone 16 series smartphones standing neatly in studio lighting",
    action: "Request quote"
  },

  // ── WINDOWS LAPTOPS ──
  {
    id: "dell-laptops",
    name: "Dell Laptops",
    category: "windows",
    categoryLabel: "Windows Laptops",
    eyebrow: "ENTERPRISE WINDOWS RELIABILITY.",
    badge: "Corporate Fleet",
    description: "Business-grade Dell laptops tailored for IT departments, finance teams, engineering roles, and large-scale corporate refreshes.",
    features: ["Latitude, Precision & XPS lines", "Windows 11 Pro configurations", "Bulk rollout coordination"],
    variants: ["Dell Latitude", "Dell Precision", "Dell XPS", "Dell Vostro & Inspiron"],
    image: "/images/dell-laptops.jpg",
    imageAlt: "Dell platinum silver corporate business laptop",
    action: "Request quote",
    featured: true
  },
  {
    id: "hp-laptops",
    name: "HP Laptops",
    category: "windows",
    categoryLabel: "Windows Laptops",
    eyebrow: "SECURE. POLISHED. BUSINESS READY.",
    badge: "Corporate Fleet",
    description: "Dependable HP notebooks combining enterprise security, sleek aluminum build quality, and comfortable all-day ergonomics for office and hybrid staff.",
    features: ["EliteBook, ProBook & ZBook", "Enterprise security features", "Custom RAM & storage options"],
    variants: ["HP EliteBook", "HP ProBook", "HP ZBook Workstations", "HP OmniBook & Pavilion"],
    image: "/images/hp-laptops.jpg",
    imageAlt: "HP machined aluminum business laptop in studio light",
    action: "Request quote"
  },
  {
    id: "lenovo-laptops",
    name: "Lenovo Laptops",
    category: "windows",
    categoryLabel: "Windows Laptops",
    eyebrow: "DURABLE PERFORMANCE AT SCALE.",
    badge: "Corporate Fleet",
    description: "Trusted Lenovo laptops renowned for crisp keyboards, long service life, and dependable enterprise support across growing and large organisations.",
    features: ["ThinkPad & ThinkBook ranges", "Developer & CAD workstations", "Flexible fleet quantities"],
    variants: ["Lenovo ThinkPad", "Lenovo ThinkBook", "Lenovo IdeaPad Pro", "ThinkPad P-Series"],
    image: "/images/lenovo-laptops.jpg",
    imageAlt: "Lenovo ThinkPad style matte black corporate business laptop",
    action: "Request quote"
  },

  // ── APPLE ACCESSORIES ──
  {
    id: "apple-audio-accessories",
    name: "AirPods & Audio",
    category: "accessories",
    categoryLabel: "Apple Accessories",
    eyebrow: "CLEAR CALLS & FOCUS EVERYWHERE.",
    badge: "Full Range",
    description: "Genuine Apple wireless audio gear for crisp video meetings, hybrid work environments, and executive onboarding kits.",
    features: ["AirPods & AirPods Pro models", "AirPods Max over-ear audio", "Corporate bundle quantities"],
    variants: ["AirPods (all generations)", "AirPods Pro", "AirPods Max", "EarPods USB-C / Lightning"],
    image: "/images/apple-accessories-audio.jpg",
    imageAlt: "Apple-style wireless earbuds case and over-ear silver headphones",
    action: "Request quote",
    featured: true
  },
  {
    id: "apple-input-accessories",
    name: "Magic Keyboards & Input",
    category: "accessories",
    categoryLabel: "Apple Accessories",
    eyebrow: "PRECISION TOOLS FOR EVERY DESK.",
    badge: "Full Range",
    description: "Complete range of original Apple input devices to turn every MacBook, iMac, Mac mini, or iPad into a seamless workstation.",
    features: ["Wireless desktop peripherals", "iPad keyboards & stylus tools", "Ergonomic office desk bundles"],
    variants: ["Magic Keyboard (with Touch ID)", "Magic Mouse", "Magic Trackpad", "Apple Pencil (USB-C / Pro)"],
    image: "/images/apple-accessories-input.jpg",
    imageAlt: "Minimalist wireless keyboard, mouse, trackpad, and stylus desk flatlay",
    action: "Request quote"
  },
  {
    id: "apple-power-accessories",
    name: "Chargers, MagSafe & Docks",
    category: "accessories",
    categoryLabel: "Apple Accessories",
    eyebrow: "POWER & CONNECTIVITY ESSENTIALS.",
    badge: "Full Range",
    description: "Original power adapters, MagSafe chargers, braided cables, and multi-port hubs to keep corporate offices and traveling staff connected.",
    features: ["USB-C adapters (all wattages)", "MagSafe wireless chargers", "Hubs, dongles & display cables"],
    variants: ["USB-C Power Adapters (20W–140W)", "MagSafe Chargers & Cables", "Thunderbolt / HDMI Adapters", "Braided USB-C Cables"],
    image: "/images/apple-accessories-power.jpg",
    imageAlt: "USB-C power adapter, magnetic wireless charger, braided cable, and hub flatlay",
    action: "Request quote"
  },
  {
    id: "apple-protection-accessories",
    name: "Cases, Sleeves & Essentials",
    category: "accessories",
    categoryLabel: "Apple Accessories",
    eyebrow: "PROTECT EVERY DEVICE ON THE MOVE.",
    badge: "Full Range",
    description: "Keep company MacBooks, iPhones, and iPads protected and tracked with genuine cases, sleeves, AirTags, and everyday Apple essentials.",
    features: ["iPhone cases & MagSafe wallets", "MacBook sleeves & iPad folios", "AirTag & Watch bands"],
    variants: ["iPhone Cases (All Models)", "MagSafe Wallets & Screen Guards", "MacBook Sleeves & iPad Folios", "AirTag & Apple Watch Bands"],
    image: "/images/apple-accessories-protection.jpg",
    imageAlt: "Protective smartphone cases, tailored laptop sleeve, tracking disc, and bands",
    action: "Request quote"
  }
];
