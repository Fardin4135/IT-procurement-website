const SITE_URL = "https://www.sana-enterprises.in";

interface SeoMeta {
  title: string;
  description: string;
  robots?: string;
}

const routeSeo: Record<string, SeoMeta> = {
  "/": {
    title: "Sana Enterprises | MacBook, Dell & HP Laptop Dealers",
    description:
      "Explore MacBook, Dell and HP laptops, iPhones, iPads and corporate IT procurement solutions at Sana Enterprises, Bengaluru. Contact us for business and laptop enquiries."
  },
  "/products": {
    title: "MacBook, iPhone, iPad, Dell, HP & Lenovo | Sana Enterprises",
    description:
      "Browse Apple MacBook Air, MacBook Pro, iMac, Mac mini, iPhone, iPad, Dell, HP and Lenovo business laptops and genuine Apple accessories from Sana Enterprises."
  },
  "/solutions": {
    title: "Corporate IT Procurement Solutions | Sana Enterprises",
    description:
      "Structured IT procurement solutions for startups, growing teams and enterprises. Source Mac, iPhone, iPad and Windows laptops with Sana Enterprises."
  },
  "/services": {
    title: "Corporate Procurement & Laptop Services | Sana Enterprises",
    description:
      "End-to-end IT hardware sourcing, GST invoicing, laptop diagnostics, upgrades and ongoing device care from Sana Enterprises in Bengaluru."
  },
  "/about": {
    title: "About Sana Enterprises | Authorized Apple Reseller",
    description:
      "Sana Enterprises is an Authorized Apple Reseller serving 50+ corporate partners with Apple devices, Dell, HP and Lenovo laptops, accessories and laptop services."
  },
  "/contact": {
    title: "Contact Sana Enterprises | Request a Laptop or IT Quote",
    description:
      "Get in touch with Sana Enterprises in Bengaluru for MacBook, iPhone, iPad, Dell, HP and Lenovo enquiries, bulk procurement quotes and laptop servicing."
  },
  "/privacy": {
    title: "Privacy Policy | Sana Enterprises",
    description: "Privacy policy information for Sana Enterprises website visitors and business enquiries."
  },
  "/terms": {
    title: "Terms and Conditions | Sana Enterprises",
    description: "Terms and conditions for Sana Enterprises quotations, procurement and IT services."
  }
};

function upsertMeta(attribute: "name" | "property", key: string, content: string) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

export function updatePageSeo(pathname: string) {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, "") : "/";
  const meta = routeSeo[normalized] ?? {
    title: "Page Not Found | Sana Enterprises",
    description: "The requested page could not be found on Sana Enterprises.",
    robots: "noindex, follow"
  };

  const canonicalUrl = `${SITE_URL}${normalized === "/" ? "/" : normalized}`;

  document.title = meta.title;
  upsertMeta("name", "description", meta.description);
  upsertMeta("name", "robots", meta.robots ?? "index, follow");
  upsertMeta("property", "og:title", meta.title);
  upsertMeta("property", "og:description", meta.description);
  upsertMeta("property", "og:url", canonicalUrl);
  upsertMeta("name", "twitter:title", meta.title);
  upsertMeta("name", "twitter:description", meta.description);
  upsertCanonical(canonicalUrl);
}
