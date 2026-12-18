export const icawCaseStudyContent = {
  id: "icaw",
  slug: "icaw",
  title: "ICAW — Cost-Engineered Academic AI Platform",
  heroSubtitle: "78%–97% Token Reduction",
  summary:
    "Upload Once, Embed Once, Answer Many — a teacher-grounded RAG & real-time collaborative workspace that cuts campus LLM token consumption by 78%–97%.",
  subtitle:
    "Designing a cost-engineered, teacher-grounded academic AI platform that replaces redundant O(N × M) context stuffing with cache-first scoped RAG.",
  liveUrl: "",
  category: "AI & SaaS · Systems Architecture",
  year: "2026",
  image: "https://res.cloudinary.com/wnucqwf6/image/upload/f_auto,q_auto/v1797614073/zabed-folio/allmufzwaeilam5xxj8a.png",
  tags: ["Next.js 16", "Redis", "RAG", "MongoDB", "Express", "Yjs CRDT"],
  introduction: {
    heading: "Why This Case Study · Executive Summary",
    content: `University students increasingly rely on AI chatbots to study, but existing workflows suffer from a hidden O(N × M) cost and quality problem: every student (N) separately uploads or pastes the same lecture slides (M) into a generic LLM, paying the token cost repeatedly while receiving ungrounded answers that drift from what their instructor actually taught.

ICAW (Intelligent Collaborative Academic Workspace) solves this around one architectural principle: "Upload Once, Embed Once, Answer Many." Teachers upload course materials once; the platform scopes, caches, and meters AI interactions across the entire cohort—delivering source-cited tutoring, adaptive exam prep, and real-time collaborative study rooms at a fraction of the token cost.`,
  },
  problemIdentification: {
    heading: "The Problem: Why Campus AI Costs Explode",
    content: `1. Redundant Context Ingestion: In a 500-student course, if each student asks 40 questions per semester and pastes a 24,500-token slide deck each time, the cohort burns ~490M tokens on the exact same static PDFs.

2. Lost-in-the-Middle & Hallucinations: Dumping 20k+ unindexed tokens into a prompt degrades model attention on core formulas and produces answers outside the syllabus.

3. Zero Budget Governance: Without per-course token budgets, rate limits, or caching, midterm and finals traffic spikes trigger API quota exhaustion and unpredictable institutional bills.`,
  },
  solution: {
    heading: "The Solution: What ICAW Solves",
    content: `1. Eliminates Redundant Uploads: Instructors upload and version course materials once inside a University → Department → Semester → Course → Exam Type hierarchy. Students select their study scope instead of re-uploading slides.

2. Solves Token Explosion & Slow Responses: Every query hits a Redis cache-first gate (normalizeQuestion + MD5 hash, 7-day TTL) before any embedding or LLM call—returning page-cited answers on cache hits with 0 LLM tokens, while bounding cache misses via Zod (500–6,000 context tokens) and SSE streaming.

3. Prevents Stale Answers Automatically: Replacing or deleting a course resource emits an event on courseEventBus that purges only that course's cached answers immediately.

4. Enforces Institutional Budget Governance: Redis ZSET sliding-window rate limits (10 req/min burst, 100 req/day), non-blocking setImmediate() token telemetry, and monthly spending caps with 80% Warning and 100% Critical alerts keep campus AI spend predictable.`,
  },
  marketStats: [
    {
      label: "Per-Turn Context Load (Modeled)",
      value: "78.4%–100%",
      detail: "~3,800 tokens (RAG) / 0 (Cache Hit) vs ~24,500",
    },
    {
      label: "Time-to-First-Token (Modeled)",
      value: "<920ms",
      detail: "SSE streaming (~74% lower latency vs ~6.8s)",
    },
    {
      label: "Monthly Run Rate / 1k Students",
      value: "-$6,210/mo",
      detail: "$1,140/mo vs $7,350/mo baseline",
    },
    {
      label: "Institutional Telemetry",
      value: "97.6%+",
      detail: "2.27M actual vs 105.9M baseline tokens",
    },
  ],
  evidenceCards: [
    {
      title: "Deterministic Query Normalization",
      description:
        "Before hashing, ragCacheService.js strips punctuation, lowercases, and removes common academic filler phrases ('can you please explain', 'what is meant by') so semantically identical questions resolve to the same Redis key (7-day TTL).",
    },
    {
      title: "Event-Driven Cache Invalidation",
      description:
        "When an instructor uploads, edits, or deletes a course resource, courseEventBus emits an invalidation event registered at server startup (server.js), purging only that course's cached answers while leaving other courses intact.",
    },
    {
      title: "Zero-Latency Telemetry (setImmediate)",
      description:
        "Token accounting and cost estimation ($0.075 / 1M input tokens, $0.30 / 1M output tokens, $0 on cache hits) run asynchronously via setImmediate() after the response stream begins—never adding latency to the student's SSE stream.",
    },
    {
      title: "Multi-Layer Budget Guardrails",
      description:
        "Course-level maxContextTokens validated via Zod (500–6,000 tokens), Redis ZSET sliding-window rate limits (10 req/min burst, 100 req/day), and configurable institutional spending caps firing 80% Warning and 100% Critical alerts.",
    },
    {
      title: "Seeded Course-Level Cost Breakdown",
      description:
        "Across modeled course workloads (CS401 98.00%, CS302 97.79%, EEE201 97.84%, MATH202 97.58%), combined RAG scoping and 34%–40% Redis cache hit rates kept total institutional spend to $53.09 across 1,165 queries.",
    },
    {
      title: "Scope & Honesty Note",
      description:
        "The Redis semantic-key cache, query normalization, sliding-window rate limiter, async usage logger, spending-cap alerts, and cost-analytics API are fully implemented in Express/Redis/MongoDB. The vector-DB + LLM generation step (executeGroundedRag) is currently a grounded placeholder returning fixed context budgets, and institutional charts combine live UsageLog records with seeded course baselines.",
    },
  ],
  techStack: [
    {
      name: "Next.js 16 + React 18 + Tailwind CSS",
      reason: "Tutor chat UI, Admin cost analytics dashboard, TanStack Query, Zustand, Framer Motion, and React-PDF exports.",
    },
    {
      name: "Node.js + Express 4 + Better-Auth + Zod + BullMQ",
      reason: "Role-guarded API, Zod-validated context budgets, and background job orchestration.",
    },
    {
      name: "MongoDB + Mongoose 8 + Redis (ioredis)",
      reason: "UsageLogs, Courses, SpendingCaps persistence paired with Redis answer caching (7d TTL) and ZSET rate limiting with in-memory fallback.",
    },
    {
      name: "Socket.IO + Yjs (CRDT) + MediaSoup",
      reason: "Real-time collaborative study rooms, conflict-free shared documents (y-websocket / y-webrtc), and WebRTC SFU.",
    },
  ],
  backlog: [
    "Replace the executeGroundedRag placeholder in tutorController.js with live vector embeddings and cross-encoder re-ranking.",
    "Benchmark real production cache hit rates and token savings across live student cohorts.",
  ],
  whatILearned: {
    heading: "What I Learned",
    content:
      "Architecture-first cost control: caching normalized queries and scoping retrieval by syllabus metadata reduces token burn far more effectively than prompt-engineering alone.",
  },
  order: 1,
};

export const icawCaseStudyFallback = icawCaseStudyContent;
