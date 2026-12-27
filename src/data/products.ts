export type ProductCategory = "mac" | "iphone" | "ipad" | "windows" | "accessories";

export type ColorSwatch = {
  name: string;
  hex: string;
  image?: string;
};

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
  colors?: ColorSwatch[];
  image: string;
  imageAlt: string;
  action: string;
  featured?: boolean;
};

export const productCategories: { id: "all" | ProductCategory; label: string; shortLabel: string; description: string }[] = [
  { id: "all", label: "All Products", shortLabel: "All", description: "Complete corporate hardware and accessories catalog." },
  { id: "mac", label: "Apple Mac", shortLabel: "Mac", description: "MacBook Air, MacBook Pro, MacBook Neo, iMac & Mac mini." },
  { id: "iphone", label: "iPhone", shortLabel: "iPhone", description: "iPhone 18 Pro, iPhone Air, iPhone 17, 17e & 16 series." },
  { id: "ipad", label: "iPad", shortLabel: "iPad", description: "iPad Pro, iPad Air, iPad & iPad mini for mobile teams." },
  { id: "windows", label: "Windows Laptops", shortLabel: "Windows", description: "Enterprise fleets from Dell, HP & Lenovo." },
  { id: "accessories", label: "Apple Accessories", shortLabel: "Accessories", description: "Magic Keyboard, AirPods, MagSafe, docks, cases & more." }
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
    description: "Ultra-thin, fanless aluminum notebooks built for everyday business productivity, leadership teams, and hybrid professionals.",
    features: ["All-day battery mobility", "13-inch & 15-inch Liquid Retina", "Ideal for corporate fleets"],
    variants: ["MacBook Air 13-inch", "MacBook Air 15-inch", "Custom RAM & SSD configs", "All finishes available"],
    colors: [
      { name: "Sky Blue", hex: "#B6CBE0", image: "/images/finishes/mba-skyblue.jpg" },
      { name: "Silver", hex: "#E3E4E6", image: "/images/finishes/mba-silver.jpg" },
      { name: "Starlight", hex: "#F0E5D3", image: "/images/finishes/mba-starlight.jpg" },
      { name: "Midnight", hex: "#2E3642", image: "/images/finishes/mba-midnight.jpg" }
    ],
    image: "/images/macbook-air.jpg",
    imageAlt: "MacBook Air sleek aluminum laptop on a clean Apple-style studio surface",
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
    colors: [
      { name: "Space Black", hex: "#2D2E30", image: "/images/finishes/mbp-spaceblack.jpg" },
      { name: "Silver", hex: "#E3E4E6", image: "/images/finishes/mbp-silver.jpg" }
    ],
    image: "/images/macbook-pro.jpg",
    imageAlt: "MacBook Pro Space Black and Silver studio product shot",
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
    description: "A sleek, contemporary MacBook option with unified unibody design for modern teams seeking streamlined everyday computing and effortless setup.",
    features: ["Ultra-slim modern profile", "Sharp edge-to-edge display", "Bulk onboarding ready"],
    variants: ["Standard Configuration", "Upgraded Memory & Storage", "Multiple finish options", "Corporate bulk supply"],
    colors: [
      { name: "Silver", hex: "#E2E4E8", image: "/images/finishes/mbneo-silver.jpg" },
      { name: "Blush", hex: "#F2D7D5", image: "/images/finishes/mbneo-blush.jpg" },
      { name: "Citrus", hex: "#E9E7B6", image: "/images/finishes/mbneo-citrus.jpg" },
      { name: "Indigo", hex: "#384B6E", image: "/images/finishes/mbneo-indigo.jpg" }
    ],
    image: "/images/macbook-neo.jpg",
    imageAlt: "MacBook Neo ultra-slim aluminum laptop on a minimalist studio background",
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
    colors: [
      { name: "Silver", hex: "#E3E4E6" },
      { name: "Blue", hex: "#5A86AD" },
      { name: "Green", hex: "#6F9B82" },
      { name: "Purple", hex: "#8B81B5" }
    ],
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
    description: "The iconic ultra-compact aluminum Mac mini desktop engineered for engineering desks, build servers, conference rooms, and dual-monitor offices.",
    features: ["5×5-inch aluminum footprint", "Front USB-C & headphone ports", "Silent corporate operation"],
    variants: ["Mac mini Standard", "Mac mini Pro Config", "Custom RAM & Storage", "Rack & desk ready"],
    colors: [{ name: "Silver", hex: "#D6D8DC" }],
    image: "/images/mac-mini.jpg",
    imageAlt: "Original compact anodized silver Mac mini desktop computer with front USB-C ports",
    action: "Request quote"
  },

  // ── APPLE iPHONE ──
  {
    id: "iphone-18-series",
    name: "iPhone 18 Pro Series",
    category: "iphone",
    categoryLabel: "iPhone",
    eyebrow: "FLAGSHIP MOBILE FLEET — ALL VARIANTS.",
    badge: "Latest Series",
    description: "Source the flagship iPhone 18 Pro and iPhone 18 lineup in signature Burgundy, Glacier, Silver, and Black for executive upgrades and corporate mobility.",
    features: ["Burgundy, Glacier, Silver & Black", "All storage capacities available", "GST invoicing & bulk supply"],
    variants: ["iPhone 18 Pro Max", "iPhone 18 Pro", "iPhone 18", "Custom bulk allocations"],
    colors: [
      { name: "Burgundy", hex: "#6E2333", image: "/images/iphone-18-pro-burgundy.jpg" },
      { name: "Glacier", hex: "#B9D3E0", image: "/images/iphone-18-pro-glacier.jpg" },
      { name: "Silver", hex: "#DFDFE2", image: "/images/iphone-18-pro-silver.jpg" },
      { name: "Black", hex: "#232528", image: "/images/iphone-18-pro-black.jpg" }
    ],
    image: "/images/iphone-18-series.jpg",
    imageAlt: "iPhone 18 Pro lineup in Burgundy, Glacier, Silver, and Black finishes",
    action: "Request quote",
    featured: true
  },
  {
    id: "iphone-air",
    name: "iPhone Air",
    category: "iphone",
    categoryLabel: "iPhone",
    eyebrow: "IMPOSSIBLY THIN. TITANIUM LIGHT.",
    badge: "Ultra-Thin",
    description: "The sleekest, thinnest iPhone ever crafted — designed for executives and mobile professionals who want flagship performance in an ultra-light profile.",
    features: ["Ultra-thin titanium frame", "Clean horizontal camera bar", "All storage tiers & finishes"],
    variants: ["iPhone Air 256GB", "iPhone Air 512GB", "iPhone Air 1TB", "Corporate fleet packs"],
    colors: [
      { name: "Sky Blue", hex: "#CBDCEB", image: "/images/finishes/iair-skyblue.jpg" },
      { name: "Light Gold", hex: "#EFE4CC", image: "/images/finishes/iair-lightgold.jpg" },
      { name: "Cloud White", hex: "#F3F3F5", image: "/images/finishes/iair-cloudwhite.jpg" },
      { name: "Space Black", hex: "#242629", image: "/images/finishes/iair-spaceblack.jpg" }
    ],
    image: "/images/iphone-air.jpg",
    imageAlt: "Ultra-thin titanium iPhone Air with sleek single-lens horizontal camera bar",
    action: "Request quote"
  },
  {
    id: "iphone-17-series",
    name: "iPhone 17 Series",
    category: "iphone",
    categoryLabel: "iPhone",
    eyebrow: "DUAL-CAMERA PRECISION — ORIGINAL COLOURS.",
    badge: "All Variants",
    description: "The sleek dual-camera iPhone 17 lineup in original Apple finishes — ideal for modern team deployments, business communication, and app testing labs.",
    features: ["Original vertical dual-camera design", "Vibrant authentic colour lineup", "Bulk & single-unit requests"],
    variants: ["iPhone 17", "iPhone 17 Pro", "iPhone 17 Pro Max", "All storage options"],
    colors: [
      { name: "Lavender", hex: "#CFC5E4", image: "/images/finishes/i17-lavender.jpg" },
      { name: "Sage", hex: "#BACAB8", image: "/images/finishes/i17-sage.jpg" },
      { name: "Mist Blue", hex: "#A5C0D8", image: "/images/finishes/i17-mistblue.jpg" },
      { name: "White", hex: "#F4F4F6", image: "/images/finishes/i17-white.jpg" },
      { name: "Black", hex: "#27292D", image: "/images/finishes/i17-black.jpg" }
    ],
    image: "/images/iphone-17-series.jpg",
    imageAlt: "iPhone 17 dual-camera lineup in original Lavender, Sage, Mist Blue, White, and Black finishes",
    action: "Request quote"
  },
  {
    id: "iphone-17e",
    name: "iPhone 17e",
    category: "iphone",
    categoryLabel: "iPhone",
    eyebrow: "ESSENTIAL BUSINESS SMARTPHONE.",
    badge: "Value Fleet",
    description: "A streamlined, dependable iPhone crafted for company-wide employee rollouts, field operations, and cost-conscious Apple mobility programs.",
    features: ["Clean single-lens matte glass design", "Dependable all-day battery", "Ideal for large team rollouts"],
    variants: ["iPhone 17e 128GB", "iPhone 17e 256GB", "iPhone 17e 512GB", "Bulk corporate orders"],
    colors: [
      { name: "Soft Pink", hex: "#F2D5D9", image: "/images/finishes/i17e-softpink.jpg" },
      { name: "White", hex: "#F4F4F6", image: "/images/finishes/i17e-white.jpg" },
      { name: "Black", hex: "#26282B", image: "/images/finishes/i17e-black.jpg" }
    ],
    image: "/images/iphone-17e.jpg",
    imageAlt: "Minimalist iPhone 17e single-camera smartphones in White, Soft Pink, and Black",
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
    colors: [
      { name: "Ultramarine", hex: "#6F88C8", image: "/images/finishes/i16-ultramarine.jpg" },
      { name: "Teal", hex: "#8AB6B4", image: "/images/finishes/i16-teal.jpg" },
      { name: "Pink", hex: "#EBB0C6", image: "/images/finishes/i16-pink.jpg" },
      { name: "White", hex: "#F4F4F6", image: "/images/finishes/i16-white.jpg" },
      { name: "Black", hex: "#2B2D30", image: "/images/finishes/i16-black.jpg" }
    ],
    image: "/images/iphone-16-series.jpg",
    imageAlt: "iPhone 16 series smartphones standing neatly in studio lighting",
    action: "Request quote"
  },

  // ── APPLE iPAD ──
  {
    id: "ipad-pro",
    name: "iPad Pro",
    category: "ipad",
    categoryLabel: "iPad",
    eyebrow: "THIN. POWERFUL. PRO READY.",
    badge: "Pro Series",
    description: "Ultra-thin flagship tablets with brilliant OLED displays for creative directors, architects, boardroom presentations, and mobile executives.",
    features: ["11-inch & 13-inch models", "Ultra-thin aluminum enclosure", "Wi-Fi & Cellular variants"],
    variants: ["iPad Pro 11-inch", "iPad Pro 13-inch", "Wi-Fi + Cellular options", "Apple Pencil Pro ready"],
    colors: [
      { name: "Space Black", hex: "#2E2F32", image: "/images/finishes/ipadpro-spaceblack.jpg" },
      { name: "Silver", hex: "#E3E4E6", image: "/images/finishes/ipadpro-silver.jpg" }
    ],
    image: "/images/ipad-pro.jpg",
    imageAlt: "Ultra-thin iPad Pro in Space Black and Silver studio shot",
    action: "Request quote"
  },
  {
    id: "ipad-air",
    name: "iPad Air",
    category: "ipad",
    categoryLabel: "iPad",
    eyebrow: "SERIOUS PERFORMANCE. TWO SIZES.",
    badge: "Popular",
    description: "Versatile 11-inch and 13-inch tablets balancing pro-grade speed and lightweight portability for sales reps, training rooms, and hybrid teams.",
    features: ["11-inch & 13-inch Liquid Retina", "Magic Keyboard compatible", "Corporate fleet ready"],
    variants: ["iPad Air 11-inch", "iPad Air 13-inch", "Wi-Fi & Cellular configs", "Bulk education & business supply"],
    colors: [
      { name: "Space Gray", hex: "#6F7175", image: "/images/finishes/ipadair-spacegray.jpg" },
      { name: "Blue", hex: "#A8C0D0", image: "/images/finishes/ipadair-blue.jpg" },
      { name: "Purple", hex: "#C8C1D6", image: "/images/finishes/ipadair-purple.jpg" },
      { name: "Starlight", hex: "#ECE2D3", image: "/images/finishes/ipadair-starlight.jpg" }
    ],
    image: "/images/ipad-air.jpg",
    imageAlt: "iPad Air sleek aluminum tablets in Starlight, Blue, Purple, and Space Gray",
    action: "Request quote",
    featured: true
  },
  {
    id: "ipad-standard",
    name: "iPad",
    category: "ipad",
    categoryLabel: "iPad",
    eyebrow: "COLOURFUL. CAPABLE. EVERYDAY.",
    badge: "Essential",
    description: "All-screen modern iPads tailored for kiosks, hospitality check-ins, classroom programs, and everyday field productivity.",
    features: ["Vibrant all-screen design", "Great for kiosks & retail POS", "Bulk rollout pricing on quote"],
    variants: ["iPad 128GB", "iPad 256GB", "iPad 512GB", "Wi-Fi & Cellular models"],
    colors: [
      { name: "Blue", hex: "#6A94C4", image: "/images/finishes/ipad-blue.jpg" },
      { name: "Pink", hex: "#E57A9E", image: "/images/finishes/ipad-pink.jpg" },
      { name: "Yellow", hex: "#E9C84E", image: "/images/finishes/ipad-yellow.jpg" },
      { name: "Silver", hex: "#E3E4E6", image: "/images/finishes/ipad-silver.jpg" }
    ],
    image: "/images/ipad-standard.jpg",
    imageAlt: "Modern colorful iPad lineup in Blue, Pink, Yellow, and Silver",
    action: "Request quote"
  },
  {
    id: "ipad-mini",
    name: "iPad mini",
    category: "ipad",
    categoryLabel: "iPad",
    eyebrow: "COMPACT. CAPABLE. GO ANYWHERE.",
    badge: "Compact",
    description: "Handheld 8.3-inch powerhouse favoured by logistics supervisors, site engineers, medical teams, and professionals constantly on the move.",
    features: ["Ultra-portable 8.3-inch display", "Apple Pencil Pro support", "Ideal for field checklists"],
    variants: ["iPad mini 128GB", "iPad mini 256GB", "iPad mini 512GB", "Wi-Fi + Cellular configs"],
    colors: [
      { name: "Space Gray", hex: "#6F7175", image: "/images/finishes/ipadmini-spacegray.jpg" },
      { name: "Blue", hex: "#9EBBD1", image: "/images/finishes/ipadmini-blue.jpg" },
      { name: "Purple", hex: "#CFC7DC", image: "/images/finishes/ipadmini-purple.jpg" },
      { name: "Starlight", hex: "#EFE4D3", image: "/images/finishes/ipadmini-starlight.jpg" }
    ],
    image: "/images/ipad-mini.jpg",
    imageAlt: "Compact 8.3-inch iPad mini tablets in Space Gray, Starlight, Purple, and Blue",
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
    imageAlt: "Lenovo ThinkPad matte black corporate business laptops",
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
    name: "Magic Keyboard & Desk Ecosystem",
    category: "accessories",
    categoryLabel: "Apple Accessories",
    eyebrow: "EVERY ACCESSORY FOR THE PERFECT DESK.",
    badge: "Bundle Ready",
    description: "Complete Apple workstation essentials together — Magic Keyboard, Magic Mouse, Magic Trackpad, Apple Pencil, AirPods, MagSafe chargers, adapters & cables.",
    features: ["Magic Keyboard, Mouse & Trackpad", "Apple Pencil & AirPods bundles", "Chargers, cables & USB-C hubs"],
    variants: ["Magic Keyboard (with Touch ID)", "Magic Mouse & Trackpad", "Apple Pencil (USB-C / Pro)", "Full Desk Onboarding Bundle"],
    image: "/images/apple-accessories-input.jpg",
    imageAlt: "Apple Magic Keyboard alongside Magic Mouse, Magic Trackpad, Apple Pencil, AirPods, and MagSafe charging accessories",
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
