export const BUILD_PROOF_META = {
  badge: "Proven in Production",
  heading: "Built, shipped and running in production.",
  footnote:
    "Live storefronts, admin dashboards, and full-stack web apps built from scratch for real businesses and case studies.",
};

export const BUILD_PROOF_ITEMS = [
  {
    id: "jerseyx-build",
    name: "JerseyXSports",
    pill: "E-Commerce Store",
    iconKey: "shopping",
    outcome: "High-speed sportswear storefront built for mobile shoppers.",
    deliverables: [
      "Custom Next.js storefront & filterable kit catalog",
      "Mobile-first cart & zero-CLS checkout flow",
      "Edge-rendered queries & WebP/AVIF image pipeline",
      "Reported ~70% faster mobile load",
    ],
    actionLabel: "Visit live site",
    actionHref: "https://jerseyxsports.com",
    actionExternal: true,
    shots: [
      {
        label: "Storefront Hero",
        src: "https://res.cloudinary.com/wnucqwf6/image/upload/f_auto,q_auto/v1797787493/zabed-folio/builds/jerseyx_home.png",
      },
      {
        label: "Shop & Filters",
        src: "https://res.cloudinary.com/wnucqwf6/image/upload/f_auto,q_auto/v1797787493/zabed-folio/builds/jerseyx_shop.png",
      },
      {
        label: "Mobile View",
        src: "https://res.cloudinary.com/wnucqwf6/image/upload/f_auto,q_auto/v1797787493/zabed-folio/builds/jerseyx_mobile_ui.png",
      },
    ],
  },
  {
    id: "hatkhola-build",
    name: "Hatkhola Bazar",
    pill: "Store + Admin ERP",
    iconKey: "layers",
    outcome: "Artisanal e-commerce storefront with automated logistics & ERP.",
    deliverables: [
      "Custom storefront & seasonal pre-order engine",
      "Automated Pathao courier dispatch & live tracking",
      "Admin dashboard with gross-profit analytics",
      // TODO: Verify 1,000+ customers figure before launch
      "Serving 1,000+ customers nationwide",
    ],
    actionLabel: "Visit live site",
    actionHref: "https://hatkhola-bazar.zabedmahmud.com",
    actionExternal: true,
    shots: [
      {
        label: "Storefront",
        src: "https://res.cloudinary.com/wnucqwf6/image/upload/f_auto,q_auto/v1797787492/zabed-folio/builds/hatkhola_home.png",
      },
      {
        label: "Catalog & ERP",
        src: "https://res.cloudinary.com/wnucqwf6/image/upload/f_auto,q_auto/v1797614069/zabed-folio/mrd7sbop2vr4syulzmie.webp",
      },
    ],
  },
  {
    id: "neighbornotes-build",
    name: "NeighborNotes",
    pill: "SaaS Web App",
    iconKey: "shield",
    outcome: "Role-based apartment community SaaS replacing chaotic chats.",
    deliverables: [
      "2-step verified resident & building-admin access",
      "Role-based notice board & timestamped threads",
      "Full-stack Next.js, Express & MongoDB architecture",
      "Documented end-to-end case study",
    ],
    actionLabel: "Read case study",
    actionHref: "/case-study/neighbornotes",
    actionExternal: false,
    shots: [
      {
        label: "Platform UI",
        src: "https://res.cloudinary.com/wnucqwf6/image/upload/f_auto,q_auto/v1797614071/zabed-folio/t3ncilxo7paey7kayto2.png",
      },
      {
        label: "System Overview",
        src: "https://res.cloudinary.com/wnucqwf6/image/upload/f_auto,q_auto/v1797614145/zabed-folio/bkxba6chdmdypeynjfyb.png",
      },
    ],
  },
  {
    id: "civicpulse-build",
    name: "CivicPulse",
    pill: "GovTech SaaS",
    iconKey: "layers",
    outcome: "Smart city infrastructure reporting with live GIS map & audit workflow.",
    deliverables: [
      "Interactive Leaflet GIS map & GPS-tagged issue reporting",
      "6-state municipal triage workflow with immutable audit history",
      "MongoDB 2dsphere geospatial indexing & Nominatim geocoding",
      "Role-based portals for citizens, staff & municipal admins",
    ],
    actionLabel: "View project details",
    actionHref: "/projects/civicpulse",
    actionExternal: false,
    shots: [
      {
        label: "Issue Reporting UI",
        src: "https://res.cloudinary.com/wnucqwf6/image/upload/f_auto,q_auto/v1797788432/zabed-folio/builds/civicpulse_home.png",
      },
      {
        label: "City GIS Map",
        src: "https://res.cloudinary.com/wnucqwf6/image/upload/f_auto,q_auto/v1797788433/zabed-folio/builds/civicpulse_map.png",
      },
    ],
  },
];
