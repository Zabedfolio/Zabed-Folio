export const FIX_PROOF_META = {
  badge: "Proven in Production",
  heading: "Here is what “actually works” looks like in production.",
  footnote:
    "Scores are Google PageSpeed Insights (Lighthouse) results for the live sites. The ~70% mobile load improvement is my reported result for JerseyX.",
};

export const FIX_PROOF_ITEMS = [
  {
    id: "jerseyx",
    name: "JerseyXSports",
    pill: "Speed & E-Commerce",
    iconKey: "zap",
    mobileScore: 100,
    chips: ["Desktop 100", "Mobile LCP 1.1s", "CLS 0 (mobile)"],
    outcome: "Reported ~70% faster mobile load.",
    before: "Heavy mobile product payloads and slow checkout transitions.",
    after:
      "Edge-rendered Next.js catalog, WebP/AVIF pipeline and zero-CLS checkout.",
    actionLabel: "Visit live site",
    actionHref: "https://jerseyxsports.com",
    actionExternal: true,
    mobileProof:
      "https://res.cloudinary.com/wnucqwf6/image/upload/f_auto,q_auto/v1797779262/zabed-folio/pagespeed/jerseyx_mobile.jpg",
    desktopProof:
      "https://res.cloudinary.com/wnucqwf6/image/upload/f_auto,q_auto/v1797779262/zabed-folio/pagespeed/jerseyx_desktop.jpg",
  },
  {
    id: "rapidservices",
    name: "RapidService",
    pill: "Health Check & Speed",
    iconKey: "zap",
    mobileScore: 99,
    speedSummary: {
      headline: "1.75x",
      label: "faster main-content load (LCP)",
      scoreDelta: "Mobile 91 → 99",
      metrics: [
        { label: "Mobile LCP", before: "3.5s", after: "2.0s" },
        { label: "Desktop LCP", before: "0.7s", after: "0.4s" },
        { label: "Images", before: "11.6MB", after: "6.3MB" },
      ],
    },
    chips: [
      "Desktop 100 · SEO 100 (mobile & desktop)",
      "1.84x smaller image payload (-5.3 MB)",
    ],
    outcome: "Mobile 99 & Desktop 100 after fixing auth routing, Stripe & images.",
    before:
      "3.5s Mobile LCP from 11.6 MB unoptimized images, Vercel rewrite blocking Better Auth, and missing production Stripe guard.",
    after:
      "Next/Image WebP pipeline (11.6 MB → 6.3 MB), scoped Vercel auth rewrites, React 19 alignment, and fail-closed Stripe checks.",
    actionLabel: "Visit live site",
    actionHref: "https://rapidservices.com",
    actionExternal: true,
    mobileProof:
      "https://res.cloudinary.com/wnucqwf6/image/upload/f_auto,q_auto/v1798299468/zabed-folio/pagespeed/rapidservices_mobile.png",
    desktopProof:
      "https://res.cloudinary.com/wnucqwf6/image/upload/f_auto,q_auto/v1798299468/zabed-folio/pagespeed/rapidservices_desktop.png",
  },
  {
    id: "hatkhola-bazar",
    name: "Hatkhola Bazar",
    pill: "API & Live Operations",
    iconKey: "server",
    mobileScore: 100,
    chips: [
      "Desktop 100",
      "Mobile LCP 1.1s",
      "Desktop LCP 0.3s",
      // TODO: Verify 1,000+ customers figure before launch; remove this chip if unverified
      "1,000+ customers",
    ],
    outcome: "Pathao courier dispatch is now automated.",
    before: "Manual courier dispatch and fragmented pre-order tracking.",
    after:
      "Automated Pathao courier API, live parcel tracking and a gross-profit engine.",
    actionLabel: "Visit live site",
    actionHref: "https://hatkhola-bazar.zabedmahmud.com",
    actionExternal: true,
    mobileProof:
      "https://res.cloudinary.com/wnucqwf6/image/upload/f_auto,q_auto/v1797778917/zabed-folio/pagespeed/hatkhola_mobile.jpg",
    desktopProof:
      "https://res.cloudinary.com/wnucqwf6/image/upload/f_auto,q_auto/v1797778915/zabed-folio/pagespeed/hatkhola_desktop.jpg",
  },
  {
    id: "neighbornotes",
    name: "NeighborNotes",
    pill: "SaaS & Auth Flows",
    iconKey: "shield",
    mobileScore: 98,
    chips: [
      "Desktop 100",
      "Mobile FCP 0.9s",
      "CLS 0 (mobile)",
      "2-step verified",
    ],
    outcome: "Role-based access with 2-step resident entry.",
    before: "Unstructured WhatsApp threads and unverified resident access.",
    after:
      "Role-based access, 2-step resident entry and timestamped notice workflows.",
    actionLabel: "Read case study",
    actionHref: "/case-study/neighbornotes",
    actionExternal: false,
    mobileProof:
      "https://res.cloudinary.com/wnucqwf6/image/upload/f_auto,q_auto/v1797778915/zabed-folio/pagespeed/neighbornotes_mobile.jpg",
    desktopProof:
      "https://res.cloudinary.com/wnucqwf6/image/upload/f_auto,q_auto/v1797778915/zabed-folio/pagespeed/neighbornotes_desktop.jpg",
  },
  {
    id: "rapidservices",
    name: "RapidService",
    pill: "Health Check & Speed",
    iconKey: "zap",
    mobileScore: 99,
    scoreBadge: "1.75x faster",
    highlightStat: {
      headline: "1.75x",
      label: "Faster Main-Content Load (LCP)",
      subline: "Verified on Google PageSpeed Insights (Mobile & Desktop)",
      rows: [
        { metric: "Mobile LCP", before: "3.5s", after: "2.0s", delta: "1.75x faster" },
        { metric: "Desktop LCP", before: "0.7s", after: "0.4s", delta: "1.75x faster" },
        { metric: "Mobile Score", before: "91", after: "99", delta: "Desktop 100" },
        { metric: "Image Payload", before: "11.6MB", after: "6.3MB", delta: "1.84x smaller" },
      ],
    },
    chips: [
      "Desktop 100 · Mobile 99",
      "1.75x faster Mobile & Desktop LCP",
      "SEO 100 (mobile & desktop)",
      "Images 11.6MB → 6.3MB (1.84x smaller)",
    ],
    outcome: "1.75x faster LCP with Mobile 99 & Desktop 100 after fixing auth, Stripe & images.",
    before:
      "3.5s Mobile LCP from 11.6 MB unoptimized images, Vercel rewrite blocking Better Auth, and missing production Stripe guard.",
    after:
      "Next/Image WebP pipeline (11.6 MB → 6.3 MB), scoped Vercel auth rewrites, React 19 alignment, and fail-closed Stripe checks.",
    actionLabel: "Visit live site",
    actionHref: "https://rapidservices.com",
    actionExternal: true,
    mobileProof: "/proof/rapidservices-pagespeed-mobile.png",
    desktopProof: "/proof/rapidservices-pagespeed-desktop.png",
  },
];
