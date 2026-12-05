import { asset } from "@/lib/utils";

export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  sort_order: number;
};

export type Product = {
  id: string;
  category_id: string;
  title: string;
  slug: string;
  short_description: string;
  description: string;
  price: number;
  compare_at_price: number | null;
  product_type: "digital" | "subscription" | "service";
  billing_period: string | null;
  features: string[];
  image_url: string;
  is_featured: boolean;
  is_active: boolean;
  sort_order: number;
  categories?: { slug: string; name: string };
};

export const settings = {
  id: 1,
  store_name: "MD IMTIAZ",
  bkash_number: "+8801878567134",
  bkash_account_type: "Personal",
  payment_instructions:
    '1. Open your bKash app and choose "Send Money".\n2. Enter the bKash number shown above and the exact order total.\n3. Complete the payment and copy the Transaction ID (TrxID) from the confirmation SMS or app.\n4. Enter your bKash number and the TrxID below, then place your order.\nYour order stays "Pending Payment Verification" until we manually confirm the payment.',
  support_email: "mdshohan4920@gmail.com",
  support_whatsapp: "+8801878567134",
};

export const categories: Category[] = [
  {
    id: "93cdd351-addc-4603-99b5-505c4d391f09",
    name: "Digital Products",
    slug: "digital-products",
    description: "Website templates, UI kits, downloadable files and ready-to-use resources.",
    icon: "Package",
    sort_order: 1,
  },
  {
    id: "c7a23e1e-77de-46cc-af98-5973c64f3e65",
    name: "Software & Subscriptions",
    slug: "software-subscriptions",
    description: "Legitimate software subscriptions and productivity tools.",
    icon: "KeyRound",
    sort_order: 2,
  },
  {
    id: "0b963817-a71c-4757-ab82-a3e7163d6759",
    name: "Digital Marketing",
    slug: "digital-marketing",
    description: "Marketing resources, growth tools and social media services.",
    icon: "Megaphone",
    sort_order: 3,
  },
  {
    id: "afd4538d-7a97-4d16-b51f-88cbe3a8dfa3",
    name: "Cybersecurity",
    slug: "cybersecurity",
    description:
      "Security consultation, website hardening and account security support for authorized accounts.",
    icon: "ShieldCheck",
    sort_order: 4,
  },
  {
    id: "7e0cabb6-a7a3-40cd-8a75-08719c828d19",
    name: "Automation & Coding",
    slug: "automation-coding",
    description: "Business automation, website development and custom digital tools.",
    icon: "Code2",
    sort_order: 5,
  },
  {
    id: "7932121e-582a-4e43-a91a-fb4e5ebe30fb",
    name: "Business Solutions",
    slug: "business-solutions",
    description: "Website setup, technical support and resources for businesses and creators.",
    icon: "Briefcase",
    sort_order: 6,
  },
];

const productRows = [
  {
    id: "ff94af4f-5822-453f-8fa2-7eecdd79f4ba",
    category_id: "0b963817-a71c-4757-ab82-a3e7163d6759",
    title: "Verified Meta Business Manager",
    slug: "social-growth-kit",
    short_description:
      "Fully verified Meta BM with unlimited ad spend limit. Complete with 2-line domain verification and backup admin support to prevent sudden ad restrictions.",
    description:
      "Fully verified Meta BM with unlimited ad spend limit. Complete with 2-line domain verification and backup admin support to prevent sudden ad restrictions.",
    price: 4490,
    compare_at_price: null,
    product_type: "digital",
    billing_period: null,
    features: ["60 templates", "30-day calendar", "Strategy playbook"],
    image_url: asset("images/card-meta.webp"),
    is_featured: true,
    is_active: true,
    sort_order: 1,
  },
  {
    id: "e9c46a50-ac38-4ba8-9ab0-7956973c656c",
    category_id: "afd4538d-7a97-4d16-b51f-88cbe3a8dfa3",
    title: "Social Account Recovery & Lockdown",
    slug: "website-security-audit",
    short_description:
      "Direct assistance to recover hacked or locked Facebook pages, profiles, and Ad accounts. Includes advanced 2FA setup and complete security hardening.",
    description:
      "Direct assistance to recover hacked or locked Facebook pages, profiles, and Ad accounts. Includes advanced 2FA setup and complete security hardening.",
    price: 2990,
    compare_at_price: null,
    product_type: "service",
    billing_period: null,
    features: ["Vulnerability scan", "Manual review", "PDF report"],
    image_url: asset("images/card-recovery.webp"),
    is_featured: true,
    is_active: true,
    sort_order: 2,
  },
  {
    id: "8eaaccb8-9400-4e48-968c-1db3a6bf5614",
    category_id: "7e0cabb6-a7a3-40cd-8a75-08719c828d19",
    title: "Business Automation Setup",
    slug: "business-automation-setup",
    short_description:
      "Connect your leads directly to WhatsApp, Google Sheets, and CRM using Make/Zapier. Stop losing clients with zero manual response delays.",
    description:
      "Connect your leads directly to WhatsApp, Google Sheets, and CRM using Make/Zapier. Stop losing clients with zero manual response delays.",
    price: 5990,
    compare_at_price: null,
    product_type: "service",
    billing_period: null,
    features: ["Workflow mapping", "Up to 5 automations", "7 days support"],
    image_url: asset("images/card-automation.webp"),
    is_featured: true,
    is_active: true,
    sort_order: 3,
  },
  {
    id: "b978b61c-11ed-4fe3-9dd1-8fc919fd92b4",
    category_id: "c7a23e1e-77de-46cc-af98-5973c64f3e65",
    title: "Premium Subscriptions Bundle",
    slug: "productivity-suite-monthly",
    short_description:
      "Genuine 1-month and annual access for top productivity and design suites (ChatGPT, Canva Pro, Envato Elements). Guaranteed replacement warranty.",
    description:
      "Genuine 1-month and annual access for top productivity and design suites (ChatGPT, Canva Pro, Envato Elements). Guaranteed replacement warranty.",
    price: 650,
    compare_at_price: null,
    product_type: "subscription",
    billing_period: "month",
    features: ["Activation after approval", "Email support"],
    image_url: asset("images/card-bundle.webp"),
    is_featured: true,
    is_active: true,
    sort_order: 4,
  },
  {
    id: "b3f27fc3-9f85-4aec-9425-95b0ec031d49",
    category_id: "93cdd351-addc-4603-99b5-505c4d391f09",
    title: "High-Converting Landing Page",
    slug: "nova-landing-template",
    short_description:
      "Ultra-fast landing page built for ads and sales, complete with Pixel integration, WhatsApp chat CTA, and custom domain setup on your brand.",
    description:
      "Ultra-fast landing page built for ads and sales, complete with Pixel integration, WhatsApp chat CTA, and custom domain setup on your brand.",
    price: 7990,
    compare_at_price: null,
    product_type: "digital",
    billing_period: null,
    features: ["12 ready sections", "Responsive layout", "Free updates"],
    image_url: asset("images/card-landing.webp"),
    is_featured: true,
    is_active: true,
    sort_order: 5,
  },
  {
    id: "1fffce43-ee13-4617-955b-a21d6cb3947b",
    category_id: "7932121e-582a-4e43-a91a-fb4e5ebe30fb",
    title: "Facebook Ads Audit & Tracking Fix",
    slug: "business-website-setup",
    short_description:
      "Full review of your ad account, Conversions API (CAPI) setup, event deduplication, and actionable strategy to bring down your CAC.",
    description:
      "Full review of your ad account, Conversions API (CAPI) setup, event deduplication, and actionable strategy to bring down your CAC.",
    price: 3490,
    compare_at_price: null,
    product_type: "service",
    billing_period: null,
    features: ["Responsive website", "Domain setup", "Basic SEO"],
    image_url: asset("images/card-fbads.webp"),
    is_featured: true,
    is_active: true,
    sort_order: 6,
  },
] as const satisfies readonly Omit<Product, "categories">[];

export const products: Product[] = productRows.map((p) => {
  const cat = categories.find((c) => c.id === p.category_id)!;
  return { ...p, categories: { slug: cat.slug, name: cat.name } };
});

export const productTypeLabel: Record<Product["product_type"], string> = {
  digital: "Digital product",
  subscription: "Subscription",
  service: "Service",
};

export const productCardMeta: Record<
  string,
  { badge: string; tag: string; category: string }
> = {
  "social-growth-kit": { badge: "Verified Asset", tag: "POPULAR", category: "META ASSETS" },
  "website-security-audit": {
    badge: "Emergency Support",
    tag: "FAST RESPONSE",
    category: "CYBERSECURITY",
  },
  "business-automation-setup": { badge: "Automation", tag: "NEW", category: "AI & WORKFLOWS" },
  "productivity-suite-monthly": {
    badge: "Instant Delivery",
    tag: "SAVINGS",
    category: "TOOLS & LICENSES",
  },
  "nova-landing-template": { badge: "Full Setup", tag: "HIGH ROI", category: "WEB DEVELOPMENT" },
  "business-website-setup": {
    badge: "Growth",
    tag: "CONSULTATION",
    category: "PERFORMANCE MARKETING",
  },
};

export const categoryImages: Record<string, string> = {
  "digital-products": asset("images/card-landing.webp"),
  "software-subscriptions": asset("images/card-bundle.webp"),
  "digital-marketing": asset("images/card-meta.webp"),
  cybersecurity: asset("images/card-recovery.webp"),
  "automation-coding": asset("images/card-automation.webp"),
  "business-solutions": asset("images/card-fbads.webp"),
};

export const images = {
  hero: asset("images/imtiaz-hero.webp"),
  banner: asset("images/imtiaz-banner.webp"),
  bluesuit: asset("images/imtiaz-bluesuit.webp"),
  founder: asset("images/imtiaz-founder.webp"),
  poster: asset("images/imtiaz-poster.webp"),
  white: asset("images/imtiaz-white.webp"),
  about: asset("images/imtiaz-about.webp"),
};

export function getFeaturedProducts() {
  return products.filter((p) => p.is_featured && p.is_active).sort((a, b) => a.sort_order - b.sort_order);
}

export function getProducts(categorySlug?: string) {
  const list = products.filter((p) => p.is_active).sort((a, b) => a.sort_order - b.sort_order);
  if (!categorySlug) return list;
  return list.filter((p) => p.categories?.slug === categorySlug);
}

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug && p.is_active);
}

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}
