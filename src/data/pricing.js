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
    badge: "Recommended",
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
    tagline: "E-commerce store with Stripe & admin",
    subNote: "Custom web app? Fixed price after a scoping call, from $1,500.",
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

export const REDESIGN_MIGRATION_PRICE = 99;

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
  {
    id: "redesign-migration",
    name: "Redesign & migration",
    subtitle:
      "Have a site already? I move your content and set up redirects to protect your rankings.",
    isPercentage: false,
    price: REDESIGN_MIGRATION_PRICE,
    isRecurring: false,
    icon: "refresh",
    featureText: "Content migration from up to 8 existing pages + redirects",
  },
];

export const FIX_SERVICES = [
  {
    id: "health-check",
    name: "Production Health Check",
    price: "$129",
    badge: "Fee credited if hired",
    notes:
      "Written diagnostic report and a prioritized fix list, delivered in 3 business days. Fully credited if hired.",
  },
  {
    id: "bug-fix",
    name: "Small Bug Fix",
    price: "$69",
    badge: null,
    notes:
      "One clearly defined bug, up to 2 hours, one re-test. Extra time at the hourly rate.",
  },
  {
    id: "checkout",
    name: "Checkout / Payment Troubleshooting",
    price: "$199",
    badge: "High Impact",
    notes:
      "One checkout flow, one payment gateway, up to 6 hours. If the cause is bigger, it’s quoted after diagnosis.",
  },
  {
    id: "performance-single",
    name: "Performance Optimization: Single Page",
    price: "$249",
    badge: null,
    notes: "One page or template. Before/after measurements included.",
  },
  {
    id: "performance-full",
    name: "Performance Optimization: Full Site or Store",
    price: "$449",
    badge: "JerseyX 70% Proof",
    notes: "Up to 10 key pages. Before/after measurements included.",
  },
  {
    id: "api-integration",
    name: "API / Third-Party Integration",
    price: "$149 / integration",
    badge: null,
    notes:
      "One standard API, one workflow. Two-way or complex APIs are quoted separately.",
  },
  {
    id: "feature-small",
    name: "Feature Development: Small",
    price: "$99",
    badge: null,
    notes: "One small feature, up to 3 hours.",
  },
  {
    id: "feature-medium",
    name: "Feature Development: Medium",
    price: "$249",
    badge: null,
    notes: "One feature, up to 8 hours. Anything bigger is quoted.",
  },
];

export const CARE_PLANS = [
  {
    id: "care-basic",
    name: "Care Basic",
    price: "$49/mo",
    badge: "1st mo free w/ Business & Premium",
    includes: [
      "Uptime monitoring",
      "Dependency updates",
      "Backup checks",
      "1 hour of small fixes",
    ],
  },
  {
    id: "care-plus",
    name: "Care Plus",
    price: "$149/mo",
    badge: "Most Popular",
    includes: [
      "Everything in Care Basic",
      "4 hours of fixes or improvements",
      "Monthly performance check",
    ],
  },
  {
    id: "care-growth",
    name: "Care Growth",
    price: "$249/mo",
    badge: null,
    includes: [
      "8 hours of fixes or improvements",
      "Priority response within 24 hours",
      "Monthly report",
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
