# Case Study: Intelligent Collaborative Academic Workspace (ICAW)

> **Designing a Cost-Engineered, Teacher-Grounded Academic AI Platform that Reduces Token Consumption by 78%–97%**

---

## Executive Summary

University students increasingly rely on AI chatbots to study, but existing workflows suffer from a hidden **$O(N \times M)$ cost and quality problem**: every student ($N$) separately uploads or pastes the same lecture slides ($M$) into a generic LLM, paying the token cost repeatedly while receiving ungrounded answers that drift from what their instructor actually taught.

**ICAW (Intelligent Collaborative Academic Workspace)** solves this around one architectural principle: **"Upload Once, Embed Once, Answer Many."** Teachers upload course materials once; the platform scopes, caches, and meters AI interactions across the entire cohort—delivering source-cited tutoring, adaptive exam prep, and real-time collaborative study rooms at a fraction of the token cost.

| Metric | Brute-Force Context Stuffing | ICAW Architecture | Impact |
| :--- | :--- | :--- | :--- |
| **Per-Turn Context Load** *(Modeled)* | ~24,500 tokens | ~3,800 tokens (RAG) / 0 tokens (Cache Hit) | **78.4% – 100% reduction** |
| **Time-to-First-Token** *(Modeled)* | ~6.8s | <920ms (SSE streaming) | **~74% lower latency** |
| **Monthly Run Rate / 1k Students** *(Modeled)* | $7,350 / mo | $1,140 / mo | **Saves $6,210 / mo** |
| **Institutional Telemetry** *(Seeded + Live)* | 105.9M baseline tokens | 2.27M actual tokens | **97.6%+ net reduction** |

> **Scope & Honesty Note:** The Redis semantic-key cache, query normalization, sliding-window rate limiter, asynchronous usage logger, spending-cap alerts, and cost-analytics API are fully implemented in the Express/Redis/MongoDB backend. The vector-DB + LLM generation step (`executeGroundedRag` in `tutorController.js`) is currently a grounded placeholder returning fixed context budgets, and institutional charts combine live `UsageLog` records with seeded course baselines (`BASE_COURSE_TELEMETRY`).

---

## 1. The Problem: Why Campus AI Costs Explode

1. **Redundant Context Ingestion:** In a 500-student course, if each student asks 40 questions/semester and pastes a 24,500-token slide deck each time, the cohort burns **~490M tokens** on the exact same static PDFs.
2. **Lost-in-the-Middle & Hallucinations:** Dumping 20k+ unindexed tokens into a prompt degrades model attention on core formulas and produces answers outside the syllabus.
3. **Zero Budget Governance:** Without per-course token budgets, rate limits, or caching, midterm/finals traffic spikes trigger API quota exhaustion and unpredictable institutional bills.

---

## 2. The Solution: What ICAW Solves & How It Works

1. **Eliminates Redundant Uploads (`Hierarchy` + `CourseResources` + `StudyScopeSelector`):** Instructors upload and version course materials once inside a `University → Department → Semester → Course → Exam Type` hierarchy. Students select their study scope in a single click instead of re-uploading lecture slides.
2. **Solves Token Explosion & Slow Responses (`ragCacheService.js` + `tutorController.js`):** Every student query passes through a Redis cache-first gate (`normalizeQuestion()` + MD5 hash, 7-day TTL) *before* any embedding or LLM call. Cache hits return page-cited answers with **0 LLM tokens** (`llmCalled: false`), while cache misses bound retrieval (`maxContextTokens`: 500–6,000 via Zod) and stream over SSE.
3. **Prevents Stale Answers (`courseEventBus.js`):** Replacing or deleting a course file emits a course invalidation event that purges only that course's stale Redis cache keys immediately.
4. **Enforces Institutional Budget Governance (`rateLimiter.js` + `usageTracker.js` + `SpendingCap.js`):** Redis `ZSET` sliding-window rate limits (`10 req/min` burst, `100 req/day`), non-blocking `setImmediate()` token/cost telemetry, and monthly spending caps with **80% Warning** and **100% Critical** alerts keep campus AI spend predictable.

---

## 3. System Architecture

ICAW separates **content ingestion** (done once by the teacher) from **query execution** (served to thousands of students via cache-first RAG and SSE streaming).

```mermaid
flowchart LR
    subgraph Client["Next.js 16 + React 18 Client"]
        UI["Tutor Chat & Admin Cost Dashboard"]
        Collab["Yjs CRDT + Socket.IO + MediaSoup"]
    end

    subgraph API["Express.js API & Cost Control Layer"]
        Auth["Better-Auth & Role Guard"]
        Quota["Redis ZSET Rate Limiter<br/>(Burst: 10/min | Daily: 100/day)"]
        Cache["RAG Cache Service<br/>(Normalize + MD5 + 7d TTL)"]
        RAG["Scoped RAG Engine<br/>(Dept -> Sem -> Course -> Exam)"]
        Tracker["Async Usage Tracker<br/>(setImmediate Zero-Latency Log)"]
    end

    subgraph Data["Data, Cache & Event Bus"]
        Redis[("Redis<br/>Answer Cache & Rate Limits")]
        Mongo[("MongoDB / Mongoose<br/>UsageLogs, Courses, SpendingCaps")]
        Bus["courseEventBus<br/>(Cache Invalidation on Upload)"]
    end

    UI -->|"HTTPS / SSE Stream"| Auth
    Auth --> Quota
    Quota --> Cache
    Cache -->|"Cache Hit (0 LLM Tokens)"| UI
    Cache -->|"Cache Miss"| RAG
    RAG -->|"Bounded Context (500-6000 tokens)"| UI
    RAG -.->|"Non-blocking"| Tracker
    Cache <--> Redis
    Tracker --> Mongo
    Bus -->|"Invalidate Course Keys"| Redis
```

---

## 3. Request Lifecycle: Cache Hit vs. Cache Miss

Every student query passes through a **cache-first gate** before any embedding or LLM call is triggered:

```mermaid
sequenceDiagram
    actor Student
    participant API as Express /tutor/chat
    participant Cache as ragCacheService (Redis)
    participant RAG as Grounded RAG Engine
    participant Logger as usageTracker (MongoDB)

    Student->>API: POST /api/v1/tutor/chat (courseId, examType, message)
    API->>Cache: normalizeQuestion() + MD5 hash lookup
    alt Cache Hit
        Cache-->>API: Cached Answer + Citations (0 LLM tokens)
        API-->>Student: Stream SSE / JSON response
        API--)Logger: setImmediate() log (tokens: 0, cost: $0, cacheHit: true)
    else Cache Miss
        Cache-->>API: Miss
        API->>RAG: Retrieve top-k chunks within maxContextTokens
        RAG-->>API: Grounded Answer + Page Citations + Token Counts
        API-->>Student: Stream SSE / JSON response
        API--)Cache: Async write to Redis (7-day TTL)
        API--)Logger: setImmediate() log (prompt + context + completion tokens)
    end
```

---

## 4. Token & Cost Reduction Benchmarks

### Per-Turn Prompt Token Footprint (Modeled Comparison)

Comparing legacy full-deck context injection against ICAW's 256-token semantic chunking and Redis cache hits:

```mermaid
xychart-beta
    title "Tokens Consumed per Student Query (Modeled)"
    x-axis ["Full-Deck Stuffing", "ICAW Vector RAG", "ICAW Redis Cache Hit"]
    y-axis "Tokens per Turn" 0 --> 26000
    bar [24500, 3800, 0]
```

### Weekly Institutional Token Volume (Seeded Telemetry Model)

Comparing a full-course-per-query baseline (`courseChunksTokens × queries`) against ICAW's combined RAG + Redis caching pipeline (`analyticsController.js`):

```mermaid
xychart-beta
    title "Weekly Token Consumption: Baseline vs. ICAW (Millions of Tokens)"
    x-axis ["Week 1", "Week 2", "Week 3", "Week 4"]
    y-axis "Millions of Tokens" 0 --> 35
    bar [18.5, 24.2, 29.8, 33.4]
    line [0.495, 0.612, 0.690, 0.785]
```

### Seeded Course-Level Cost Breakdown

| Course | Dept | Queries | Cache Hits | Baseline Tokens | ICAW Actual Tokens | Token Reduction | Spend (USD) |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **CS401** — Advanced ML & Neural Networks | CSE | 420 | 168 (40.0%) | 42,000,000 | 840,000 | **98.00%** | $18.42 |
| **CS302** — Data Structures & Algorithms | CSE | 310 | 112 (36.1%) | 26,350,000 | 582,500 | **97.79%** | $14.15 |
| **EEE201** — Signals, Systems & Transforms | EEE | 245 | 84 (34.3%) | 22,540,000 | 487,650 | **97.84%** | $11.88 |
| **MATH202** — Linear Algebra & Vector Spaces | MATH | 190 | 65 (34.2%) | 14,820,000 | 358,700 | **97.58%** | $8.64 |

---

## 5. Key Engineering Decisions

### 1. Deterministic Query Normalization for Higher Cache Hit Rates
Students rarely type identical strings for the same question. Before hashing, `ragCacheService.js` strips punctuation, lowercases, and removes common academic filler phrases (`"can you please explain"`, `"what is meant by"`, `"tell me about"`, etc.) so `"Can you explain backpropagation?"` and `"Explain backpropagation"` resolve to the same Redis key:
`cache:rag:course:{courseId}:scope:{examType}:hash:{md5}`

### 2. Event-Driven Cache Invalidation
Stale AI answers are worse than no AI answers. When an instructor uploads, edits, or deletes a course resource, `courseEventBus` emits an invalidation event registered at server startup (`server.js`), purging only that course's cached answers while leaving other courses intact.

### 3. Zero-Latency Telemetry (`setImmediate`)
Token accounting and cost estimation (`$0.075 / 1M` input tokens, `$0.30 / 1M` output tokens, `$0` on cache hits) run asynchronously via `setImmediate()` after the response stream begins—ensuring analytics never add latency to the student's SSE stream.

### 4. Multi-Layer Guardrails
- **Context Budget Cap:** Course-level `maxContextTokens` validated via Zod (`500`–`6,000` tokens).
- **Sliding-Window Quotas:** Redis `ZSET` rate limiting enforces both burst (`10 req/min`) and daily (`100 req/day`) student quotas.
- **Institutional Spending Caps:** Admin dashboard tracks real-time spend against a configurable monthly cap, firing **80% Warning** and **100% Critical** alerts.

---

## 6. Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | Next.js 16, React 18, Tailwind CSS, TanStack Query, Zustand, Framer Motion, React-PDF |
| **Backend & Auth** | Node.js, Express 4, Better-Auth, Zod, BullMQ |
| **Data & Caching** | MongoDB, Mongoose 8, Redis (`ioredis` with in-memory fallback) |
| **Real-Time Collaboration** | Socket.IO, Yjs (CRDT), `y-websocket`, `y-webrtc`, MediaSoup (WebRTC SFU) |

---

## 7. What I Learned & Next Steps

- **Architecture-first cost control:** Caching normalized queries and scoping retrieval by syllabus metadata reduces token burn far more effectively than prompt-engineering alone.
- **Next Milestone:** Replace the `executeGroundedRag` placeholder in `tutorController.js` with live vector embeddings + cross-encoder re-ranking and benchmark real production cache hit rates across live student cohorts.
