import {
  Building2, BriefcaseBusiness, Laptop, Boxes, ShieldCheck, MessagesSquare,
  PackageCheck, Settings2, Truck, Users, Monitor, Workflow
} from "lucide-react";

export const trustItems = [
  { title: "Corporate procurement", text: "Sourcing aligned to business requirements.", icon: Building2 },
  { title: "Genuine products", text: "Product sourcing with clear documentation.", icon: ShieldCheck },
  { title: "Business-first solutions", text: "Recommendations shaped around your teams.", icon: BriefcaseBusiness },
  { title: "Professional support", text: "Clear communication through the process.", icon: MessagesSquare }
];

export const solutionGroups = [
  {
    title: "Startup solutions", label: "01 / STARTUPS", icon: Workflow,
    description: "Dependable technology foundations for early-stage businesses building their teams.",
    items: ["Small-batch MacBook procurement", "Employee laptop sourcing", "Startup office technology", "Procurement assistance"]
  },
  {
    title: "SME solutions", label: "02 / GROWING BUSINESSES", icon: Building2,
    description: "Consistent hardware sourcing and procurement coordination as your organisation grows.",
    items: ["Bulk laptop procurement", "Hardware sourcing", "IT equipment supply", "Device lifecycle coordination"]
  },
  {
    title: "Enterprise solutions", label: "03 / ENTERPRISE", icon: Boxes,
    description: "Structured procurement support for organisations with defined purchasing processes.",
    items: ["Corporate procurement coordination", "Bulk device sourcing", "Vendor coordination", "Delivery and deployment assistance"]
  },
  {
    title: "Technology team solutions", label: "04 / SPECIALIST TEAMS", icon: Laptop,
    description: "Thoughtful hardware sourcing for software, design and specialist professional teams.",
    items: ["MacBook configuration sourcing", "Developer workstation requirements", "Professional hardware selection", "Technical setup coordination"]
  }
];

export const valueProps = [
  { title: "Business-focused sourcing", text: "Product options considered against your team's actual use cases.", icon: BriefcaseBusiness },
  { title: "Competitive quotations", text: "Clear quotations prepared around the requested specification and quantity.", icon: PackageCheck },
  { title: "Genuine product procurement", text: "A focus on authentic products and appropriate purchase documentation.", icon: ShieldCheck },
  { title: "Flexible requirements", text: "Support for individual purchases, growing teams and bulk requirements.", icon: Settings2 },
  { title: "Delivery coordination", text: "Order and delivery communication planned around the agreed process.", icon: Truck },
  { title: "Dedicated communication", text: "A clear point of contact for questions, updates and next steps.", icon: MessagesSquare }
];

export const processSteps = [
  { number: "01", title: "Share your requirements", text: "Tell us the product, configuration, quantity and business context." },
  { number: "02", title: "Receive a quotation", text: "We review the request and prepare a suitable commercial quotation." },
  { number: "03", title: "Confirm your order", text: "Review the pricing and confirm the order through the agreed purchase process." },
  { number: "04", title: "Procurement and delivery", text: "We coordinate sourcing, documentation and delivery updates." }
];

export const services = [
  { title: "Apple MacBook procurement", icon: Laptop, text: "Source MacBook Air and MacBook Pro configurations based on role, workload, quantity and budget. We help clarify requirements and coordinate the procurement process.", benefits: ["Configuration and quantity review", "Business quotation coordination", "Procurement and delivery updates"] },
  { title: "Bulk corporate laptop supply", icon: Users, text: "Coordinate laptop sourcing for growing teams, project rollouts and planned business refreshes.", benefits: ["Multi-device requirement planning", "Specification alignment", "Order coordination"] },
  { title: "IT hardware procurement", icon: Monitor, text: "Source business hardware and workspace equipment to support productive office and hybrid environments.", benefits: ["Monitors and peripherals", "Networking equipment", "Workspace hardware sourcing"] },
  { title: "Business device deployment", icon: Settings2, text: "Coordinate device preparation and deployment requirements with your internal IT team or chosen service partner.", benefits: ["Deployment requirement planning", "Configuration coordination", "Handover planning"] },
  { title: "Corporate technology sourcing", icon: BriefcaseBusiness, text: "Help procurement teams define product requirements and coordinate sourcing conversations across categories.", benefits: ["Requirement consolidation", "Vendor coordination", "Commercial communication"] },
  { title: "IT asset coordination", icon: Workflow, text: "Support the planning and coordination of device deliveries and asset handover information.", benefits: ["Delivery tracking coordination", "Asset detail collation", "Lifecycle planning support"] }
];
