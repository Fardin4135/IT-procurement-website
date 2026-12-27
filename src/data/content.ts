import {
  Building2, BriefcaseBusiness, Laptop, Boxes, ShieldCheck, MessagesSquare,
  PackageCheck, Truck, Users, Monitor, Workflow, Smartphone,
  Headphones, Wrench
} from "lucide-react";

export const trustItems = [
  { title: "Authorized Apple Reseller", text: "Genuine Mac, iPhone, iPad & Apple accessories.", icon: ShieldCheck },
  { title: "50+ corporate partners", text: "Trusted procurement partner across industries.", icon: Building2 },
  { title: "Apple & Windows range", text: "Mac, iPhone, iPad, Dell, HP & Lenovo fleets.", icon: Laptop },
  { title: "Sales & laptop services", text: "From device delivery to service & support.", icon: Wrench }
];

export const solutionGroups = [
  {
    title: "Startup solutions", label: "01 / STARTUPS", icon: Workflow,
    description: "Dependable technology foundations for early-stage businesses building their teams.",
    items: ["MacBook Air, Pro & Neo sourcing", "iPhone & Windows starter kits", "Genuine Apple accessories", "Fast onboarding coordination"]
  },
  {
    title: "SME solutions", label: "02 / GROWING BUSINESSES", icon: Building2,
    description: "Consistent hardware sourcing and laptop servicing as your organisation grows.",
    items: ["Bulk Dell, HP & Lenovo fleets", "Apple Mac & iPhone refreshes", "Scheduled laptop servicing", "Accessories & peripheral kits"]
  },
  {
    title: "Enterprise solutions", label: "03 / ENTERPRISE", icon: Boxes,
    description: "Structured procurement support for organisations with defined purchasing processes.",
    items: ["Multi-brand corporate sourcing", "Bulk device rollout & invoicing", "Vendor & warranty coordination", "Delivery & lifecycle support"]
  },
  {
    title: "Technology team solutions", label: "04 / SPECIALIST TEAMS", icon: Laptop,
    description: "Thoughtful hardware sourcing for software, design and specialist professional teams.",
    items: ["MacBook Pro & Mac mini rigs", "iMac & high-spec workstations", "iPhone QA & testing fleets", "Precision upgrades & repairs"]
  }
];

export const valueProps = [
  { title: "Multi-brand expertise", text: "One trusted contact for Apple Mac, iPhone, Dell, HP, Lenovo, and full Apple accessories.", icon: BriefcaseBusiness },
  { title: "Tailored corporate quotes", text: "Pricing is never one-size-fits-all — receive clear commercial quotes matched to your quantity and specs.", icon: PackageCheck },
  { title: "Genuine products & GST billing", text: "Authentic hardware sourcing backed by transparent purchase documentation and corporate invoicing.", icon: ShieldCheck },
  { title: "End-to-end laptop services", text: "Beyond sales, we support diagnostics, upgrades, maintenance, and repairs to extend fleet life.", icon: Wrench },
  { title: "Reliable delivery coordination", text: "Orders planned smoothly around onboarding schedules, office rollouts, and branch locations.", icon: Truck },
  { title: "Partner-first communication", text: "Responsive support from initial requirement brief right through handover and follow-up.", icon: MessagesSquare }
];

export const processSteps = [
  { number: "01", title: "Share your requirements", text: "Tell us the device, model, variant, quantity, or laptop service you need." },
  { number: "02", title: "Receive a custom quotation", text: "We review specs and availability, then share a clear commercial quote — no guesswork." },
  { number: "03", title: "Confirm your order", text: "Approve the quotation and proceed through your company's purchasing workflow." },
  { number: "04", title: "Delivery & ongoing support", text: "We coordinate dispatch, GST documentation, setup handover, and future service needs." }
];

export const services = [
  {
    title: "Apple Mac procurement",
    icon: Laptop,
    text: "Source MacBook Air, MacBook Pro, MacBook Neo, iMac, and Mac mini configurations tailored to every role, workload, and team budget.",
    benefits: ["All sizes & custom specs", "Executive & developer configs", "GST invoicing & bulk quotes"]
  },
  {
    title: "iPhone corporate fleet supply",
    icon: Smartphone,
    text: "Procure iPhone 18, 17, and 16 series — across every variant, storage tier, and finish — plus earlier models on request for teams and testing labs.",
    benefits: ["All variants (16 / 17 / 18)", "Bulk & executive upgrades", "Accessories bundled on request"]
  },
  {
    title: "Windows laptop procurement (Dell, HP & Lenovo)",
    icon: Monitor,
    text: "Coordinate business-grade Windows laptop fleets including Dell Latitude/XPS, HP EliteBook/ProBook, and Lenovo ThinkPad/ThinkBook series.",
    benefits: ["Multi-brand sourcing", "Consistent fleet specifications", "Scheduled office rollouts"]
  },
  {
    title: "Apple accessories & workspace gear",
    icon: Headphones,
    text: "Equip every desk and mobile worker with almost the entire Apple accessory range — AirPods, Magic keyboards/mice, MagSafe chargers, cables, hubs, cases, and more.",
    benefits: ["Genuine Apple accessories", "Bulk onboarding kits", "Docks, adapters & protection"]
  },
  {
    title: "Laptop services, repairs & maintenance",
    icon: Wrench,
    text: "Keep company laptops running smoothly with professional inspection, diagnostics, hardware servicing, battery/display support, upgrades, and preventive care.",
    benefits: ["Hardware diagnostics & repair", "Memory & storage upgrades", "Corporate maintenance support"]
  },
  {
    title: "Corporate deployment & asset coordination",
    icon: Users,
    text: "Partner with us to streamline employee device handovers, branch deliveries, documentation tracking, and ongoing IT refresh cycles.",
    benefits: ["Onboarding readiness planning", "Delivery & tracking updates", "Lifecycle refresh support"]
  }
];

export const whatWeProvide = [
  {
    id: "apple-mac",
    eyebrow: "APPLE MAC & DESKTOPS",
    title: "MacBook & Desktop Lineup",
    description: "MacBook Air, MacBook Pro, MacBook Neo, iMac, and Mac mini sourced in standard and custom corporate configurations.",
    image: "/images/macbook-pro.jpg",
    link: "/products?category=mac",
    cta: "Explore Mac range"
  },
  {
    id: "iphones",
    eyebrow: "APPLE iPHONE FLEET",
    title: "iPhone 18 Pro, Air, 17, 17e & 16",
    description: "Featuring iPhone 18 Pro (Burgundy, Glacier, Silver & Black), iPhone Air, dual-camera iPhone 17, 17e, and iPhone 16 series.",
    image: "/images/iphone-18-burgundy.jpg",
    link: "/products?category=iphone",
    cta: "Explore iPhones"
  },
  {
    id: "ipads",
    eyebrow: "APPLE iPAD LINEUP",
    title: "iPad Pro, Air, iPad & mini",
    description: "All sizes and Wi-Fi / Cellular options across iPad Pro, iPad Air, standard iPad, and compact iPad mini for mobile teams.",
    image: "/images/ipad-air.jpg",
    link: "/products?category=ipad",
    cta: "Explore iPads"
  },
  {
    id: "windows",
    eyebrow: "WINDOWS BUSINESS LAPTOPS",
    title: "Dell, HP & Lenovo",
    description: "Dependable enterprise laptops including Latitude, XPS, EliteBook, ProBook, ThinkPad, and ThinkBook fleets built for scale.",
    image: "/images/dell-laptops.jpg",
    link: "/products?category=windows",
    cta: "Explore Windows laptops"
  },
  {
    id: "accessories",
    eyebrow: "GENUINE ACCESSORIES",
    title: "Almost All Apple Accessories",
    description: "Magic Keyboard, Mouse & Trackpad, Apple Pencil, AirPods, MagSafe chargers, adapters, cables, docks, cases, sleeves & AirTags.",
    image: "/images/apple-accessories-input.jpg",
    link: "/products?category=accessories",
    cta: "Explore accessories"
  },
  {
    id: "services",
    eyebrow: "SERVICE & CARE",
    title: "Laptop Services & Support",
    description: "Dedicated diagnostics, hardware servicing, upgrades, maintenance, and deployment coordination to protect your IT investment.",
    image: "/images/about-laptop-services.jpg",
    link: "/services",
    cta: "View services"
  }
];

export const partnerSectors = [
  { title: "IT & Software Teams", text: "MacBook Pro, Mac mini, developer workstations & QA iPhone fleets." },
  { title: "Corporate Offices & SMEs", text: "Dell, HP & Lenovo fleets, accessories & GST-compliant bulk orders." },
  { title: "Startups & Founders", text: "Fast, flexible onboarding kits for lean, fast-scaling teams." },
  { title: "Design & Creative Studios", text: "iMac, MacBook Pro, Apple Pencil & colour-accurate setups." },
  { title: "Finance & Consulting", text: "Secure enterprise laptops, executive devices & dependable servicing." },
  { title: "Education & Operations", text: "Durable hardware procurement, accessories & lifecycle maintenance." }
];
