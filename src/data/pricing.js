/**
 * Pricing & Services configuration file
 * Single source of truth for Build packages, Fix services, Care plans, Add-ons, and Waitlist services.
 * All pricing is standardized in USD ($).
 */

export const CURRENCY = {
  code: "USD",
  symbol: "$",
  locale: "en-US",
  name: "USD",
};

export const PACKAGES = [
  {
    id: "starter",
    name: "Starter",
    tagline: "Landing page or up to 3 pages",
    price: 149,
    priceLabel: "$149",
    turnaround: {
      standard: "5-7 days",
      fastTrack: "3-4 days",
    },
    revisions: "2 revision rounds (consolidated feedback)",
    support: "14 days bug-fix support (delivered work only)",
    badge: null,
    features: [
      "Landing page or up to 3 pages",
      "Responsive mobile-first design",
      "Basic SEO setup",
      "Contact form integration",
      "Deployment on client's hosting",
      "14 days bug-fix support (delivered work only)",
    ],
  },
  {
    id: "business",
    name: "Business",
    tagline: "Up to 8 pages, custom design & admin panel",
    price: 349,
    priceLabel: "$349",
    turnaround: {
      standard: "10-14 days",
      fastTrack: "5-7 days",
    },
    revisions: "3 revision rounds (consolidated feedback)",
    support: "30 days bug-fix support + 1st month Care Basic free",
    badge: "Most Popular",
    features: [
      "Up to 8 defined pages",
      "Custom design tailored to your brand",
      "Admin panel for content management",
      "Analytics setup",
      "Basic SEO & contact form",
      "First month of Care Basic ($49/mo) free",
      "30 days bug-fix support (delivered work only)",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    tagline: "E-commerce or web app with Stripe & admin",
    price: 799,
    priceLabel: "$799+",
    turnaround: {
      standard: "20-30 days",
      fastTrack: "12-18 days",
    },
    revisions: "4 revision rounds (consolidated feedback)",
    support: "60 days bug-fix support + 1st month Care Basic free",
    badge: null,
    features: [
      "Up to 15 defined pages",
      "E-commerce or custom web app architecture",
      "Stripe checkout & payment webhooks",
      "Admin dashboard & product management",
      "Advanced SEO & performance tuning",
      "First month of Care Basic ($49/mo) free",
      "60 days bug-fix support (delivered work only)",
    ],
  },
];

export const CUSTOM_SAAS = {
  title: "Custom SaaS / Web App",
  price: "Quote only, from $1,000",
  note: "Realistic MVPs usually land at $2,500+, so every build is scoped and quoted around your exact requirements.",
};

export const ADDONS = [
  {
    id: "fast",
    name: "Fast Track",
    subtitle: "Rush turnaround (+40% Starter/Business, capped at +30% on Premium)",
    isPercentage: true,
    percentage: 0.4,
    premiumPercentage: 0.3,
    isRecurring: false,
    icon: "zap",
    featureText: "Priority delivery & rush turnaround",
  },
  {
    id: "domain",
    name: "Domain & hosting setup",
    subtitle: "DNS, SSL & live deployment configuration (you buy domain direct)",
    isPercentage: false,
    price: 29,
    isRecurring: false,
    icon: "globe",
    featureText: "Domain, DNS, SSL & live deployment setup",
  },
  {
    id: "extra-page",
    name: "Extra page",
    subtitle: "Add an additional custom page beyond your package limit",
    isPercentage: false,
    price: 25,
    isRecurring: false,
    icon: "document",
    featureText: "1 additional custom page",
  },
  {
    id: "stripe",
    name: "Stripe / payment integration",
    subtitle: "Add Stripe checkout & webhooks to Starter or Business",
    isPercentage: false,
    price: 99,
    isRecurring: false,
    icon: "credit",
    featureText: "Stripe checkout & payment integration",
  },
  {
    id: "product-upload",
    name: "Product upload (up to 30 products)",
    subtitle: "Structured catalog entry, pricing, variants & image optimization",
    isPercentage: false,
    price: 49,
    isRecurring: false,
    icon: "box",
    featureText: "Up to 30 products uploaded & formatted",
  },
  {
    id: "maintenance",
    name: "Care Basic (Monthly maintenance)",
    subtitle: "Uptime monitoring, dependency updates, backup check & 1 hr small fixes",
    isPercentage: false,
    price: 49,
    isRecurring: true, // Not added to one-time total
    icon: "shield",
    featureText: "Care Basic monthly monitoring, updates & 1 hr fixes",
  },
];

export const FIX_SERVICES = [
  {
    id: "health-check",
    name: "Production Health Check (Paid Audit)",
    price: "$99–$149",
    badge: "Fee credited if hired",
    notes:
      "Fixed scope: written diagnostic report plus a prioritized fix list. 100% of the fee is credited if you hire me to implement the fixes. (I also occasionally offer a limited free 15-min screen-recorded review.)",
  },
  {
    id: "bug-fix",
    name: "Small Bug Fix",
    price: "$49–$99 / issue",
    badge: null,
    notes: "One clearly defined UI, API, or state bug diagnosed and patched cleanly.",
  },
  {
    id: "checkout",
    name: "Checkout / Payment Troubleshooting",
    price: "$149–$299",
    badge: "High Impact",
    notes: "Fixing broken Stripe checkouts, orders not arriving, webhook failures, or cart race conditions.",
  },
  {
    id: "performance",
    name: "Performance Optimization (1 Site or Store)",
    price: "$249–$499",
    badge: "JerseyX 70% Proof",
    notes: "Images, rendering, lazy loading, bundle & Next.js tuning to slash mobile load times.",
  },
  {
    id: "api-integration",
    name: "API / Third-Party Integration",
    price: "$99–$299 each",
    badge: null,
    notes: "Integrating payment gateways, courier/logistics APIs, CRMs, auth, or AI endpoints (varies by API).",
  },
  {
    id: "feature-dev",
    name: "Feature Development",
    price: "$25/hr (3-hr min: $75) or Quote",
    badge: null,
    notes: "Scoped feature additions billed at $25/hr with a minimum 3-hour block ($75), or fixed-quote per feature.",
  },
];

export const CARE_PLANS = [
  {
    id: "care-basic",
    name: "Care Basic",
    price: "$49/mo",
    badge: "1st mo free w/ Business & Premium",
    includes: [
      "24/7 uptime monitoring",
      "Dependency & security updates",
      "Regular backup verification",
      "1 hr of small fixes per month",
    ],
  },
  {
    id: "care-plus",
    name: "Care Plus",
    price: "$149/mo",
    badge: "Most Popular",
    includes: [
      "Everything in Care Basic",
      "4 hrs of fixes or improvements per month",
      "Monthly performance & Core Web Vitals check",
    ],
  },
  {
    id: "care-growth",
    name: "Care Growth",
    price: "$249/mo",
    badge: null,
    includes: [
      "8 hrs of fixes or improvements per month",
      "Priority response (within 24 hours)",
      "Monthly health, uptime & performance report",
    ],
  },
];

export const CARE_TERMS = [
  "Unused monthly hours do not roll over to the next month.",
  "Plans cover defined support, updates, and scoped fixes only—not unlimited new feature development.",
  "First month of Care Basic ($49 value) is included free with any Business or Premium build.",
];

export const PRICING_COPY = {
  sectionLabel: "Service & Packages",
  heading: "Choose what works for you",
  subtext:
    "Fixed-scope Build packages, Fix & Optimize engineering, and monthly Care Plans in USD. Pick a package, toggle add-ons, and see your investment instantly.",
  ctaText: "Book a 30-min call",
  notes: [
    "Domain and hosting are not included. You purchase them direct and I handle setup if selected.",
    "A revision round is one consolidated set of feedback. Work outside the defined scope is quoted separately.",
    "Post-launch support (14 / 30 / 60 days) covers bug fixes for delivered work only, not new features.",
  ],
};

export function getAddonPercentage(addon, packageId) {
  if (!addon?.isPercentage) return 0;
  if (packageId === "premium" && typeof addon.premiumPercentage === "number") {
    return addon.premiumPercentage;
  }
  return addon.percentage || 0;
}

/**
 * Format currency without decimals, standardized in USD ($)
 */
export function formatCurrency(amount) {
  if (typeof amount === "object" && amount !== null) {
    amount = amount.USD ?? amount.usd ?? Object.values(amount)[0] ?? 0;
  }
  const rounded = Math.round(Number(amount) || 0);
  return `$${rounded.toLocaleString("en-US")}`;
}
