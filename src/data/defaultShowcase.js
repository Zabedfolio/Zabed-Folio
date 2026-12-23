export const defaultShowcase = [
  {
    id: "jerseyx",
    title: "JerseyX",
    category: "E-Commerce · Production 2026",
    tagline: "High-Performance Sports Apparel Platform",
    story:
      "A high-performance sports apparel e-commerce store. Slashed mobile load times by 70% to make checkout feel instant, significantly lowering bounce rates on mobile networks.",
    highlights: [
      "Sub-second 4G load times with edge-rendered Next.js catalog queries",
      "Instant cart state management with zero cumulative layout shifts",
      "Automated WebP/AVIF image pipeline delivering ultra-light mobile payloads",
    ],
    metrics: [
      { label: "Mobile Latency", value: "-70%" },
      { label: "Mobile Checkout", value: "Instant" },
    ],
    liveUrl: "https://jerseyxsports.com",
    githubUrl: "",
    caseStudyUrl: "",
    image: "https://res.cloudinary.com/wnucqwf6/image/upload/f_auto,q_auto/v1797614064/zabed-folio/qbsoqrajikawjocplgb6.jpg",
    logo: "/jerseyX-light.png",
    active: true,
    order: 0,
  },
  {
    id: "hatkhola-bazar",
    title: "Hatkhola Bazar",
    category: "E-Commerce & ERP · Live Operations",
    tagline: "Artisanal Marketplace & Full-Stack Operations ERP",
    story:
      "A production-grade, full-stack artisanal e-commerce and enterprise ERP system actively powering live operations for Hatkhola Bazar, serving over 1,000+ customers nationwide. Built with Next.js, TypeScript, Node.js, and MongoDB, this production deployment manages end-to-end commercial workflows: high-throughput seasonal pre-orders, real-time Pathao courier logistics, live parcel tracking, customer loyalty tiers, and automated financial gross-profit analytics.",
    highlights: [
      "End-to-end commercial ERP serving 1,000+ live customers nationwide",
      "Automated real-time Pathao logistics dispatch and live courier tracking",
      "Dynamic financial gross-profit calculation and seasonal pre-order engine",
    ],
    metrics: [
      { label: "Live Customers", value: "1,000+" },
      { label: "Logistics Dispatch", value: "Pathao API" },
    ],
    liveUrl: "https://hatkhola-bazar.zabedmahmud.com",
    githubUrl: "",
    caseStudyUrl: "",
    // TODO: Add local Hatkhola Bazar screenshot in /public
    image: "https://res.cloudinary.com/wnucqwf6/image/upload/f_auto,q_auto/v1797614069/zabed-folio/mrd7sbop2vr4syulzmie.webp",
    logo: "/hatkhola.png",
    active: true,
    order: 1,
  },
  {
    id: "civicpulse",
    title: "CivicPulse",
    category: "GovTech SaaS · Smart City",
    tagline: "Smart City Infrastructure Reporting & Dispatch Platform",
    story:
      "A GovTech platform empowering citizens to report public infrastructure issues with GPS geocoding and photo evidence, while municipal teams triage, assign, and verify repairs through a 6-state audit-tracked workflow.",
    highlights: [
      "Interactive Leaflet GIS map with Chattogram live incident pins & filters",
      "6-state municipal triage workflow with immutable audit history",
      "MongoDB 2dsphere geospatial indexing & Nominatim geocoding",
    ],
    metrics: [
      { label: "Geospatial Map", value: "Leaflet GIS" },
      { label: "Triage Flow", value: "6-State Audit" },
    ],
    liveUrl: "",
    githubUrl: "",
    caseStudyUrl: "/projects/civicpulse",
    image: "https://res.cloudinary.com/wnucqwf6/image/upload/f_auto,q_auto/v1797788432/zabed-folio/builds/civicpulse_home.png",
    logo: "/civicpulse.png",
    active: true,
    order: 2,
  },
  {
    id: "neighbornotes",
    title: "NeighborNotes",
    category: "Full Stack SaaS · Civic Case Study",
    tagline: "Apartment Community Hub & Resident Communication Platform",
    story:
      "Replaced paper notice boards and chaotic WhatsApp groups in apartment buildings with a role-based digital notice system. Engineered a 2-step verified resident entry system and structured notice categories aligned with DNCC 2026 tenant-owner compliance regulations.",
    highlights: [
      "Validated housing disconnect across 6 major Bangladeshi metropolitan cities",
      "Two-step verified resident entry flow eliminating unauthorized board access",
      "Public notice trails with timestamped comments to prevent verbal disputes",
    ],
    metrics: [
      { label: "Urban Market Study", value: "6 Cities" },
      { label: "Resident Access", value: "2-Step Verified" },
    ],
    liveUrl: "https://neighbor-notes-client-eta.vercel.app/",
    githubUrl: "",
    caseStudyUrl: "/case-study/neighbornotes",
    // TODO: Add local NeighborNotes screenshot in /public
    image: "https://res.cloudinary.com/wnucqwf6/image/upload/f_auto,q_auto/v1797614071/zabed-folio/t3ncilxo7paey7kayto2.png",
    logo: "/neighbornotes-bell.png",
    active: true,
    order: 3,
  },
  {
    id: "icaw",
    title: "ICAW",
    category: "AI & SaaS · Academic Platform",
    tagline: "Intelligent Collaborative Academic Workspace",
    story:
      "A university-focused digital learning workspace unifying students, faculty, and academic resources. Features an AI study tutor grounded strictly in instructor-provided course materials and syllabi to eliminate hallucinations, paired with semester resource management and exam preparation tools.",
    highlights: [
      "AI study tutor grounded directly in instructor course syllabi & lecture notes",
      "Multi-tenant academic hierarchy structured by university, department, and course",
      "Collaborative student channels, peer notes, and topic-level progress tracking",
    ],
    metrics: [
      { label: "AI Study Tutor", value: "Grounded" },
      { label: "Workspace Scope", value: "Campus-Wide" },
    ],
    liveUrl: "",
    githubUrl: "https://github.com/Zabedfolio/Intelligent-Collaborative-Academic-Workspace",
    caseStudyUrl: "/case-study/icaw",
    // TODO: Add local ICAW screenshot in /public
    image: "https://res.cloudinary.com/wnucqwf6/image/upload/f_auto,q_auto/v1797614073/zabed-folio/allmufzwaeilam5xxj8a.png",
    logo: "/ICAW.png",
    active: true,
    order: 4,
  },
];
