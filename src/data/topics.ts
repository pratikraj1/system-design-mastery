export interface Topic {
  id: string;
  title: string;
  category: "hld" | "lld" | "distributed" | "patterns";
  difficulty: "beginner" | "intermediate" | "advanced";
  description: string;
  keyPoints: string[];
  realWorldExamples: string[];
  interviewTips: string[];
}

export interface Challenge {
  id: string;
  title: string;
  category: "hld" | "lld" | "distributed" | "patterns";
  difficulty: "beginner" | "intermediate" | "advanced";
  timeLimit: number;
  prompt: string;
  hints: string[];
  solutionOutline: string[];
  evaluationCriteria: string[];
}

export interface Flashcard {
  id: string;
  question: string;
  answer: string;
  category: "hld" | "lld" | "distributed" | "patterns";
  difficulty: "beginner" | "intermediate" | "advanced";
}

export const categories = {
  hld: { label: "High-Level Design", color: "blue" },
  lld: { label: "Low-Level Design", color: "purple" },
  distributed: { label: "Distributed Systems", color: "green" },
  patterns: { label: "Architecture Patterns", color: "orange" },
} as const;

export const topics: Topic[] = [
  {
    id: "cap-theorem",
    title: "CAP Theorem",
    category: "distributed",
    difficulty: "beginner",
    description:
      "The CAP theorem states that a distributed system can only guarantee two out of three properties: Consistency, Availability, and Partition Tolerance.",
    keyPoints: [
      "Consistency: Every read receives the most recent write or an error",
      "Availability: Every request receives a non-error response (no guarantee of most recent write)",
      "Partition Tolerance: System continues operating despite network partitions",
      "In practice, P is mandatory — so you choose between CP and AP",
      "PACELC extends CAP: if Partition, choose A or C; Else, choose Latency or Consistency",
    ],
    realWorldExamples: [
      "DynamoDB: AP system (eventually consistent by default, strong consistency optional)",
      "ZooKeeper: CP system (leader election, strong consistency)",
      "Cassandra: AP with tunable consistency (quorum reads/writes)",
      "PostgreSQL with synchronous replication: CP system",
    ],
    interviewTips: [
      "Don't just name the three letters — explain the tradeoff in context of YOUR design",
      "Mention PACELC for extra depth",
      "Show you understand eventual consistency is not 'broken' — it's a valid choice",
      "Relate to real products: 'For a shopping cart, AP makes sense because...'",
    ],
  },
  {
    id: "consistent-hashing",
    title: "Consistent Hashing",
    category: "distributed",
    difficulty: "intermediate",
    description:
      "A hashing technique that minimizes key redistribution when nodes are added/removed from a distributed system.",
    keyPoints: [
      "Maps both keys and nodes onto a circular hash ring",
      "A key is assigned to the first node clockwise from its position on the ring",
      "Adding/removing a node only affects keys between it and its predecessor",
      "Virtual nodes improve load distribution (each physical node gets multiple positions)",
      "Used in load balancing, distributed caches, and database sharding",
    ],
    realWorldExamples: [
      "Amazon DynamoDB: Partition ring with virtual nodes",
      "Apache Cassandra: Token ring for data distribution",
      "Akamai CDN: Content routing to edge servers",
      "Discord: Consistent hashing for guild (server) distribution",
    ],
    interviewTips: [
      "Draw the ring — interviewers love visual explanations",
      "Explain the 'hot spot' problem and how virtual nodes solve it",
      "Mention replication factor (e.g., replicate to next N nodes on ring)",
      "Compare to naive modulo hashing to show why it's better",
    ],
  },
  {
    id: "load-balancing",
    title: "Load Balancing Strategies",
    category: "hld",
    difficulty: "beginner",
    description:
      "Distributing incoming requests across multiple servers to ensure no single server is overwhelmed.",
    keyPoints: [
      "L4 (Transport): Routes based on IP/port, no content inspection — fast but dumb",
      "L7 (Application): Routes based on HTTP headers, URL, cookies — smart but slower",
      "Algorithms: Round Robin, Weighted RR, Least Connections, IP Hash, Random",
      "Health checks: Active (ping) vs Passive (monitor failures)",
      "Global Server Load Balancing (GSLB) uses DNS for geo-routing",
    ],
    realWorldExamples: [
      "AWS ALB: L7 load balancer with path-based routing",
      "Nginx: Reverse proxy with upstream configuration",
      "HAProxy: High-performance L4/L7 load balancer",
      "Envoy: Service mesh sidecar proxy",
    ],
    interviewTips: [
      "Always mention both L4 and L7 — shows depth",
      "Discuss sticky sessions and their tradeoffs",
      "Mention connection draining for graceful shutdown",
      "For global systems, discuss DNS-based routing + regional LBs",
    ],
  },
  {
    id: "database-sharding",
    title: "Database Sharding",
    category: "hld",
    difficulty: "intermediate",
    description:
      "Horizontal partitioning of data across multiple database instances to handle scale beyond a single machine's capacity.",
    keyPoints: [
      "Shard key selection is critical — determines data distribution and query patterns",
      "Range-based: Predictable but can create hotspots",
      "Hash-based: Even distribution but range queries require scatter-gather",
      "Directory-based: Lookup table maps keys to shards — flexible but adds latency",
      "Cross-shard queries and joins are expensive — design to minimize them",
      "Resharding (adding shards) is operationally complex",
    ],
    realWorldExamples: [
      "Instagram: Shards PostgreSQL by user ID",
      "Vitess (YouTube): Transparent sharding layer for MySQL",
      "MongoDB: Auto-sharding with configurable shard keys",
      "CockroachDB: Automatic range-based sharding",
    ],
    interviewTips: [
      "Start with 'Do we actually need sharding?' — vertical scaling first",
      "Explain your shard key choice and WHY",
      "Address hotspots: celebrity problem, time-based skew",
      "Discuss what happens when a shard goes down (replication within shards)",
    ],
  },
  {
    id: "message-queues",
    title: "Message Queues & Event Streaming",
    category: "hld",
    difficulty: "intermediate",
    description:
      "Asynchronous communication patterns for decoupling producers and consumers in distributed systems.",
    keyPoints: [
      "Message Queue (SQS): Point-to-point, message consumed once, at-least-once delivery",
      "Pub/Sub (SNS/Kafka): Fan-out to multiple consumers, topic-based routing",
      "Event Streaming (Kafka): Ordered log, replay capability, consumer groups",
      "Delivery guarantees: At-most-once, At-least-once, Exactly-once (expensive)",
      "Dead Letter Queues (DLQ) for handling poison messages",
      "Backpressure: What happens when consumer is slower than producer",
    ],
    realWorldExamples: [
      "Kafka at LinkedIn: Trillions of messages/day for activity feeds",
      "SQS at Amazon: Decoupling order processing pipeline",
      "RabbitMQ: Complex routing with exchanges and bindings",
      "Temporal: Durable execution (workflow as message passing)",
    ],
    interviewTips: [
      "Choose based on requirements: ordering? replay? fan-out?",
      "Discuss idempotency — at-least-once means your consumer must handle duplicates",
      "Mention consumer lag monitoring and auto-scaling",
      "For event sourcing, explain the append-only log model",
    ],
  },
  {
    id: "caching-strategies",
    title: "Caching Strategies",
    category: "hld",
    difficulty: "beginner",
    description:
      "Storing frequently accessed data in fast storage layers to reduce latency and database load.",
    keyPoints: [
      "Cache-aside (Lazy): App checks cache first, loads from DB on miss",
      "Write-through: Write to cache and DB simultaneously",
      "Write-behind (Write-back): Write to cache, async flush to DB",
      "Read-through: Cache automatically loads from DB on miss",
      "Eviction policies: LRU, LFU, TTL-based, Random",
      "Cache stampede: Multiple requests hit DB simultaneously on cache miss",
    ],
    realWorldExamples: [
      "Redis: In-memory cache with persistence options",
      "Memcached: Simple key-value distributed cache",
      "CDN (CloudFront): Edge caching for static assets",
      "CPU L1/L2/L3: Hardware caching hierarchy",
    ],
    interviewTips: [
      "Always discuss invalidation — 'the two hard problems in CS'",
      "Mention cache warming for cold start scenarios",
      "Discuss thundering herd / stampede prevention (locks, stale-while-revalidate)",
      "Multi-level caching: Browser > CDN > App cache > DB",
    ],
  },
  {
    id: "api-design",
    title: "API Design & Protocols",
    category: "lld",
    difficulty: "beginner",
    description:
      "Designing robust, scalable APIs with appropriate protocol choices for different use cases.",
    keyPoints: [
      "REST: Resource-oriented, stateless, cacheable, widely understood",
      "gRPC: Binary protocol (protobuf), streaming, code generation, internal services",
      "GraphQL: Client-specified queries, reduces over-fetching, complex caching",
      "WebSocket: Full-duplex persistent connection for real-time data",
      "API versioning: URL path (/v2), header, query param",
      "Rate limiting: Token bucket, sliding window, fixed window",
    ],
    realWorldExamples: [
      "Stripe: REST API with excellent developer experience",
      "Google Cloud: gRPC for internal, REST+gRPC for external",
      "GitHub: REST + GraphQL APIs side by side",
      "Slack: WebSocket for real-time messaging events",
    ],
    interviewTips: [
      "Match protocol to use case: REST for CRUD, gRPC for internal, WebSocket for real-time",
      "Discuss pagination: cursor-based vs offset",
      "Mention idempotency keys for safe retries",
      "Show you think about backward compatibility",
    ],
  },
  {
    id: "consensus-algorithms",
    title: "Consensus Algorithms",
    category: "distributed",
    difficulty: "advanced",
    description:
      "Protocols that allow distributed nodes to agree on a single value or state, even in the presence of failures.",
    keyPoints: [
      "Paxos: Theoretical foundation, proposers/acceptors/learners, complex to implement",
      "Raft: Understandable consensus — leader election, log replication, safety",
      "ZAB (ZooKeeper): Leader-based, atomic broadcast, ordered delivery",
      "Byzantine Fault Tolerance (BFT): Handles malicious nodes (3f+1 nodes for f faults)",
      "Leader lease: Time-bounded leadership to prevent split-brain",
      "Quorum: Majority agreement (N/2+1) for reads/writes",
    ],
    realWorldExamples: [
      "etcd (Kubernetes): Raft consensus for cluster state",
      "Apache ZooKeeper: ZAB for coordination services",
      "CockroachDB: Raft per range for distributed SQL",
      "Google Spanner: Paxos + TrueTime for global consistency",
    ],
    interviewTips: [
      "Raft is easier to explain — use it unless asked about Paxos specifically",
      "Draw the leader election timeline",
      "Explain split-brain scenario and how consensus prevents it",
      "Mention the FLP impossibility result for bonus points",
    ],
  },
  {
    id: "microservices",
    title: "Microservices Architecture",
    category: "patterns",
    difficulty: "intermediate",
    description:
      "Architectural style decomposing applications into small, independently deployable services organized around business capabilities.",
    keyPoints: [
      "Single Responsibility: Each service owns one business capability",
      "Independent deployment: Change and deploy without affecting others",
      "Data ownership: Each service owns its database (no shared DB)",
      "Communication: Sync (REST/gRPC) vs Async (events/queues)",
      "Service discovery: Client-side (Eureka) vs Server-side (K8s DNS)",
      "Observability: Distributed tracing, centralized logging, metrics",
    ],
    realWorldExamples: [
      "Netflix: 1000+ microservices with Eureka, Zuul, Hystrix",
      "Uber: Domain-oriented microservice architecture (DOMA)",
      "Salesforce SCRT2: Conversation, Routing, Storage, Messaging services",
      "Amazon: Two-pizza teams each owning services end-to-end",
    ],
    interviewTips: [
      "Don't just say 'microservices are good' — discuss WHEN to use them",
      "Acknowledge the complexity tax: distributed transactions, testing, deployment",
      "Mention the Strangler Fig pattern for migration from monolith",
      "Discuss service boundaries: bounded contexts from DDD",
    ],
  },
  {
    id: "event-driven-architecture",
    title: "Event-Driven Architecture",
    category: "patterns",
    difficulty: "intermediate",
    description:
      "Architecture where state changes produce events that drive system behavior, enabling loose coupling and temporal decoupling.",
    keyPoints: [
      "Event Notification: 'Something happened' — minimal data, consumer fetches details",
      "Event-Carried State Transfer: Event contains all data consumer needs",
      "Event Sourcing: Store events as source of truth, derive state by replay",
      "CQRS: Separate read/write models optimized for their access patterns",
      "Saga Pattern: Distributed transactions via compensating events",
      "Eventual consistency is the norm — design UX around it",
    ],
    realWorldExamples: [
      "Banking: Transaction events sourced, account balance derived",
      "E-commerce: Order placed → Inventory reserved → Payment charged → Shipped",
      "SCRT2 Push-to-Core: ZOS Change Stream events trigger Temporal workflows",
      "Uber: Event-driven trip lifecycle (requested → matched → started → completed)",
    ],
    interviewTips: [
      "Distinguish between events (past tense, immutable) and commands (imperative, may fail)",
      "Explain how sagas handle failures: compensating transactions, not rollback",
      "CQRS doesn't require event sourcing (and vice versa) — know when each applies",
      "Address the 'dual write' problem: outbox pattern or CDC",
    ],
  },
  {
    id: "replication",
    title: "Data Replication Strategies",
    category: "distributed",
    difficulty: "intermediate",
    description:
      "Copying data across multiple nodes for fault tolerance, read scaling, and geographic distribution.",
    keyPoints: [
      "Single-leader: One writer, many readers — simple but write bottleneck",
      "Multi-leader: Multiple writers — higher availability but conflict resolution needed",
      "Leaderless (Dynamo-style): Quorum reads/writes, anti-entropy repair",
      "Synchronous: Strong consistency but higher latency",
      "Asynchronous: Low latency but risk of data loss on leader failure",
      "Semi-synchronous: One sync replica (ensures at least one copy) + async rest",
    ],
    realWorldExamples: [
      "PostgreSQL streaming replication: Single-leader async/sync",
      "DynamoDB: Leaderless with vector clocks for conflict resolution",
      "Google Spanner: Multi-region synchronous replication via TrueTime",
      "MySQL Group Replication: Multi-leader with certification-based conflict detection",
    ],
    interviewTips: [
      "Match replication strategy to requirements: consistency vs latency vs availability",
      "Discuss replication lag and its user-facing effects (read-your-writes)",
      "Explain conflict resolution: Last-Write-Wins, merge, or application-level",
      "Mention the tradeoff: more replicas = more durability but more write overhead",
    ],
  },
  {
    id: "rate-limiting",
    title: "Rate Limiting & Throttling",
    category: "lld",
    difficulty: "intermediate",
    description:
      "Controlling the rate of requests to protect services from overload and ensure fair resource usage.",
    keyPoints: [
      "Token Bucket: Tokens refill at fixed rate, burst allowed up to bucket size",
      "Leaky Bucket: Requests processed at fixed rate, excess queued or dropped",
      "Fixed Window: Count requests per time window — boundary burst problem",
      "Sliding Window Log: Track each request timestamp — accurate but memory-heavy",
      "Sliding Window Counter: Weighted average of current + previous window",
      "Distributed rate limiting: Redis-based counters with Lua scripts for atomicity",
    ],
    realWorldExamples: [
      "GitHub API: 5000 requests/hour per authenticated user",
      "Stripe: Rate limits by API key with graceful degradation",
      "AWS API Gateway: Token bucket per API key/stage",
      "Cloudflare: Edge-based rate limiting by IP/path",
    ],
    interviewTips: [
      "Start with requirements: per-user? per-IP? global?",
      "Discuss where to place the limiter: API gateway, middleware, or service",
      "Mention HTTP 429 response with Retry-After header",
      "For distributed systems, discuss the challenge of syncing counters across nodes",
    ],
  },
  {
    id: "design-patterns-lld",
    title: "Core Design Patterns for LLD",
    category: "lld",
    difficulty: "intermediate",
    description:
      "Essential object-oriented and functional design patterns used in low-level system design interviews.",
    keyPoints: [
      "Strategy: Encapsulate interchangeable algorithms (payment processors, sort algorithms)",
      "Observer: Pub/sub within a process (event listeners, reactive streams)",
      "Factory: Centralized object creation (database connections, API clients)",
      "Builder: Step-by-step construction of complex objects (query builders, config)",
      "Decorator: Wrap objects to add behavior (middleware chains, logging wrappers)",
      "State Machine: Explicit state transitions (order lifecycle, connection states)",
    ],
    realWorldExamples: [
      "Java Streams: Builder + Strategy + Iterator",
      "Express/Koa middleware: Decorator/Chain of Responsibility",
      "React state management: Observer pattern (Redux subscribers)",
      "gRPC interceptors: Decorator pattern for cross-cutting concerns",
    ],
    interviewTips: [
      "In LLD interviews, use patterns to organize your code — but name them explicitly",
      "Don't force patterns — if if/else is simpler, use it",
      "State machines are gold for anything with a lifecycle (orders, connections, workflows)",
      "SOLID principles > pattern memorization",
    ],
  },
  {
    id: "url-shortener",
    title: "Design: URL Shortener",
    category: "hld",
    difficulty: "beginner",
    description:
      "Classic system design interview question covering hashing, storage, caching, and redirection at scale.",
    keyPoints: [
      "Functional: Shorten URL, redirect short→long, optional custom aliases, expiration",
      "Non-functional: Low latency (<100ms), high availability, 100:1 read:write ratio",
      "Short code generation: Base62 encoding of auto-increment ID or MD5 hash truncation",
      "Storage: Key-value store (DynamoDB) or SQL with caching layer",
      "Cache: LRU cache for hot URLs (80/20 rule), CDN for popular redirects",
      "Analytics: Async event pipeline for click tracking",
    ],
    realWorldExamples: [
      "bit.ly: 600M+ new links/month, billions of redirects",
      "TinyURL: Simple architecture, SQL-backed",
      "t.co (Twitter): Inline URL wrapping for link tracking",
    ],
    interviewTips: [
      "Start with traffic estimation: 100M new URLs/day, 10B redirects/day",
      "Discuss collision handling for hash-based approaches",
      "Show caching strategy: most redirects hit same popular URLs",
      "Mention 301 (permanent) vs 302 (temporary) redirect tradeoff",
    ],
  },
  {
    id: "chat-system",
    title: "Design: Real-Time Chat System",
    category: "hld",
    difficulty: "advanced",
    description:
      "Design a scalable messaging system supporting 1:1 chat, group chat, online presence, and message delivery guarantees.",
    keyPoints: [
      "Connection: WebSocket for real-time bidirectional communication",
      "Message flow: Client → Chat Server → Message Queue → Recipient's Chat Server → Client",
      "Storage: Messages in time-series store (Cassandra), metadata in SQL",
      "Presence: Heartbeat-based with fanout optimization (only notify recent contacts)",
      "Group chat: Fan-out on write (small groups) vs Fan-out on read (large groups)",
      "Delivery: Sent → Delivered → Read receipts via separate ack messages",
      "Offline: Store-and-forward — queue messages, deliver on reconnect",
    ],
    realWorldExamples: [
      "WhatsApp: Erlang-based, end-to-end encrypted, 100B+ messages/day",
      "Discord: Elixir for real-time, Cassandra for message storage",
      "Slack: Channel-based, with threads and search",
      "SCRT2: Conversation Service + Event Router SSE for agent desktop",
    ],
    interviewTips: [
      "Clarify: 1:1 only? Group size limits? Message history? Media?",
      "WebSocket connection management is the hard part at scale",
      "Discuss message ordering: per-conversation sequential IDs",
      "Don't forget push notifications for mobile/offline users",
    ],
  },
  {
    id: "distributed-cache",
    title: "Design: Distributed Cache",
    category: "hld",
    difficulty: "advanced",
    description:
      "Design a distributed caching system like Redis/Memcached that provides low-latency access to frequently used data.",
    keyPoints: [
      "Partitioning: Consistent hashing with virtual nodes across cache nodes",
      "Replication: Primary-replica for read scaling and fault tolerance",
      "Eviction: LRU with approximate counting (Redis uses sampling)",
      "Client: Fat client (client-side hashing) vs Proxy (Twemproxy/Envoy)",
      "Failure handling: Failover to replica, or skip cache and hit DB",
      "Memory management: Slab allocation (Memcached) vs jemalloc (Redis)",
    ],
    realWorldExamples: [
      "Redis Cluster: Automatic sharding with 16384 hash slots",
      "Memcached: Simple, multi-threaded, no persistence",
      "Facebook TAO: Graph-aware distributed cache",
      "Salesforce VegaCache: Distributed cache for SCRT2 metadata",
    ],
    interviewTips: [
      "Start with 'what are we caching and why?' — not all data benefits from caching",
      "Discuss cache coherence in multi-node setup",
      "Mention thundering herd on cache miss and solutions (probabilistic early expiry)",
      "Compare embedded (in-process) vs remote (Redis) cache tradeoffs",
    ],
  },
  {
    id: "saga-pattern",
    title: "Saga Pattern",
    category: "patterns",
    difficulty: "advanced",
    description:
      "Managing distributed transactions across multiple services using a sequence of local transactions with compensating actions.",
    keyPoints: [
      "Choreography: Each service publishes events, next service reacts (simple but hard to track)",
      "Orchestration: Central coordinator directs the saga steps (easier to reason about)",
      "Compensating transactions: Undo operations for each forward step",
      "Semantic locks: Prevent concurrent sagas from conflicting",
      "Idempotency: Every step must be safely retriable",
      "Observability: Saga state must be queryable for debugging",
    ],
    realWorldExamples: [
      "Order fulfillment: Reserve inventory → Charge payment → Ship (compensate: refund → release)",
      "Travel booking: Book flight → Book hotel → Book car (compensate: cancel each)",
      "Temporal workflows: Durable saga execution with built-in retry/compensation",
      "SCRT2 AtoZ Migration: Multi-phase migration with rollback capabilities",
    ],
    interviewTips: [
      "Explain why 2PC doesn't work across microservices (blocking, single point of failure)",
      "Choreography for 2-3 services, orchestration for more complex flows",
      "Discuss isolation: other sagas can see intermediate states",
      "Mention the outbox pattern to ensure event publishing is atomic with DB writes",
    ],
  },
  {
    id: "ddd",
    title: "Domain-Driven Design",
    category: "patterns",
    difficulty: "advanced",
    description:
      "Strategic and tactical patterns for modeling complex business domains and defining service boundaries.",
    keyPoints: [
      "Bounded Context: Explicit boundary where a domain model applies",
      "Ubiquitous Language: Shared vocabulary between dev and domain experts",
      "Aggregate: Cluster of entities with one root — consistency boundary",
      "Domain Events: Record of something that happened in the domain",
      "Context Mapping: How bounded contexts relate (shared kernel, anti-corruption layer, etc.)",
      "Strategic: Identify core domain (competitive advantage) vs supporting/generic domains",
    ],
    realWorldExamples: [
      "E-commerce: Separate contexts for Catalog, Order, Shipping, Billing",
      "Banking: Account context vs Loan context vs KYC context",
      "SCRT2: Conversation (CS), Routing (RC), Storage (CSS), Messaging (MCS) as bounded contexts",
      "Uber: Trip, Driver, Rider, Payment as separate domains",
    ],
    interviewTips: [
      "Use DDD language when defining service boundaries — it shows maturity",
      "Aggregates define transaction boundaries — crucial for microservice data ownership",
      "Anti-corruption layer when integrating with legacy systems or third parties",
      "Event storming is a great technique to discover bounded contexts",
    ],
  },
];

export const challenges: Challenge[] = [
  {
    id: "design-twitter-feed",
    title: "Design Twitter/X Home Feed",
    category: "hld",
    difficulty: "advanced",
    timeLimit: 45,
    prompt:
      "Design the home timeline feed for a social media platform like Twitter/X. The system should show posts from people a user follows, handle celebrities with millions of followers, and support real-time updates.",
    hints: [
      "Consider fan-out on write vs fan-out on read — when does each work best?",
      "How do you handle users with 50M+ followers differently?",
      "Think about the timeline cache and how it gets populated",
      "What about ranking/relevance vs pure chronological?",
    ],
    solutionOutline: [
      "Fan-out on write for normal users: pre-compute timelines in Redis",
      "Fan-out on read for celebrities: merge at read time to avoid write amplification",
      "Hybrid approach: pre-compute for most, merge celebrity tweets on read",
      "Timeline cache: Redis sorted set per user, score = timestamp",
      "New tweet → post to followers' timeline caches via async workers",
      "Ranking service: ML model scores tweets for relevance before serving",
      "Real-time: WebSocket push for new tweets while user is online",
    ],
    evaluationCriteria: [
      "Identified the fan-out problem and proposed hybrid solution",
      "Discussed storage: tweets (append-only) vs timelines (pre-computed)",
      "Addressed celebrity/hot-partition problem",
      "Mentioned caching, pagination, real-time updates",
      "Back-of-envelope: 500M users, 200M DAU, ~500K tweets/sec peak",
    ],
  },
  {
    id: "design-rate-limiter",
    title: "Design a Distributed Rate Limiter",
    category: "lld",
    difficulty: "intermediate",
    timeLimit: 35,
    prompt:
      "Design a rate limiting service that can handle 1M+ requests/second across multiple data centers. It should support per-user, per-API, and global rate limits with configurable rules.",
    hints: [
      "What data structure holds the counters? Where does it live?",
      "How do you handle the distributed counting problem?",
      "What happens when the rate limiter itself is down?",
      "Think about the difference between exact vs approximate limiting",
    ],
    solutionOutline: [
      "Algorithm: Sliding window counter (balance between accuracy and memory)",
      "Storage: Redis cluster with Lua scripts for atomic increment + check",
      "Rule engine: YAML/JSON config per API/user/tenant, hot-reloaded",
      "Local + global: Each instance has local counter, syncs to Redis periodically",
      "Failure mode: Fail-open (allow traffic) or fail-closed (deny) — configurable",
      "Response: HTTP 429 with Retry-After header, X-RateLimit-* headers",
      "Multi-DC: Eventual consistency across DCs, slightly over-allow is acceptable",
    ],
    evaluationCriteria: [
      "Chose appropriate algorithm with rationale",
      "Addressed distributed counting challenge",
      "Discussed failure modes and graceful degradation",
      "Mentioned the accuracy vs performance tradeoff",
      "API design for the rate limiter itself (rules CRUD, status checks)",
    ],
  },
  {
    id: "design-notification-system",
    title: "Design a Notification System",
    category: "hld",
    difficulty: "intermediate",
    timeLimit: 40,
    prompt:
      "Design a notification system that supports push notifications (iOS/Android), SMS, email, and in-app notifications. It should handle 100M+ notifications/day with priorities, templating, and user preferences.",
    hints: [
      "How do you handle different delivery channels with a unified interface?",
      "What about notification fatigue — how do you prevent spam?",
      "Think about retry and delivery guarantees per channel",
      "How does priority affect processing order?",
    ],
    solutionOutline: [
      "API: POST /notifications with channel, template_id, recipient, priority, payload",
      "Priority queues: Critical (P0) → Marketing (P3), separate queues per priority",
      "Template service: Mustache/Handlebars templates, locale-aware",
      "User preferences: opt-out per channel, quiet hours, frequency caps",
      "Channel adapters: Strategy pattern — each channel (APNS, FCM, Twilio, SendGrid) behind interface",
      "Deduplication: Idempotency key to prevent double-sends",
      "Delivery tracking: Sent → Delivered → Opened/Clicked via callbacks/webhooks",
      "Rate limiting: Per-user and per-channel to prevent notification fatigue",
    ],
    evaluationCriteria: [
      "Clean separation between orchestration and channel delivery",
      "Discussed reliability: retries with exponential backoff, DLQ",
      "User preference system with granular controls",
      "Scalability: partitioned queues, independent channel scaling",
      "Mentioned analytics: delivery rates, open rates, unsubscribe rates",
    ],
  },
  {
    id: "design-parking-lot",
    title: "Design a Parking Lot System (LLD)",
    category: "lld",
    difficulty: "beginner",
    timeLimit: 30,
    prompt:
      "Design the object-oriented model for a multi-floor parking lot system. It should support different vehicle sizes, multiple entry/exit points, and real-time availability tracking.",
    hints: [
      "What are the main entities? How do they relate?",
      "How do you handle different spot sizes for different vehicles?",
      "Think about concurrency — two cars trying to park simultaneously",
      "What pattern helps with the payment calculation?",
    ],
    solutionOutline: [
      "Entities: ParkingLot, Floor, ParkingSpot (Small/Medium/Large), Vehicle, Ticket, Payment",
      "Strategy pattern for pricing: HourlyPricing, FlatRate, WeekendPricing",
      "State pattern for ParkingSpot: Available → Occupied → Reserved",
      "Singleton for ParkingLotManager (or dependency injection)",
      "Observer: Notify display boards when availability changes",
      "Concurrency: Lock per floor/section, not global lock",
      "Entry/exit flow: Vehicle arrives → find nearest spot → issue ticket → park",
    ],
    evaluationCriteria: [
      "Clean class hierarchy with proper use of abstraction",
      "Identified appropriate design patterns (Strategy, Observer, State)",
      "Handled concurrency correctly",
      "Extensible design: easy to add new vehicle types or pricing strategies",
      "Considered edge cases: lot full, lost ticket, EV charging spots",
    ],
  },
  {
    id: "design-key-value-store",
    title: "Design a Distributed Key-Value Store",
    category: "distributed",
    difficulty: "advanced",
    timeLimit: 45,
    prompt:
      "Design a distributed key-value store like DynamoDB or Cassandra. It should support tunable consistency, handle node failures gracefully, and scale to petabytes of data.",
    hints: [
      "How do you partition data across nodes? What about rebalancing?",
      "What consistency model? How does the client choose?",
      "How do you detect and resolve conflicts with concurrent writes?",
      "What happens when a node goes down — how do other nodes detect and respond?",
    ],
    solutionOutline: [
      "Partitioning: Consistent hashing with virtual nodes (256+ per physical node)",
      "Replication: N replicas on next N-1 nodes on ring (configurable N=3)",
      "Consistency: Quorum (W + R > N for strong), tunable per request",
      "Conflict resolution: Vector clocks + last-write-wins or application merge",
      "Failure detection: Gossip protocol for membership, phi accrual for detection",
      "Anti-entropy: Merkle trees for efficient replica synchronization",
      "Hinted handoff: Temporarily store writes for downed nodes",
      "Read repair: Fix stale replicas on read",
    ],
    evaluationCriteria: [
      "Consistent hashing with virtual nodes explained clearly",
      "Tunable consistency model with quorum math",
      "Conflict detection and resolution strategy",
      "Failure handling: hinted handoff, anti-entropy, read repair",
      "Storage engine: LSM tree or B-tree with rationale",
    ],
  },
];

export const flashcards: Flashcard[] = [
  { id: "fc-1", question: "What is the CAP theorem?", answer: "A distributed system can guarantee at most 2 of 3 properties: Consistency (every read sees latest write), Availability (every request gets a response), Partition Tolerance (system works despite network splits). Since partitions are inevitable, you choose CP or AP.", category: "distributed", difficulty: "beginner" },
  { id: "fc-2", question: "What is eventual consistency?", answer: "A consistency model where, given no new updates, all replicas will eventually converge to the same value. The system may return stale data temporarily. Used when availability > consistency (shopping carts, social media likes).", category: "distributed", difficulty: "beginner" },
  { id: "fc-3", question: "Explain the difference between horizontal and vertical scaling.", answer: "Vertical (scale up): Add more CPU/RAM to a single machine. Simple but has a ceiling. Horizontal (scale out): Add more machines. Complex (distributed state, load balancing) but theoretically unlimited.", category: "hld", difficulty: "beginner" },
  { id: "fc-4", question: "What is a write-ahead log (WAL)?", answer: "An append-only log where changes are recorded before being applied to the main data structure. Provides durability (replay after crash) and is the basis for replication (ship the log to replicas). Used in PostgreSQL, etcd, Kafka.", category: "distributed", difficulty: "intermediate" },
  { id: "fc-5", question: "What is back-pressure?", answer: "A mechanism where a slow consumer signals the producer to slow down, preventing unbounded queue growth. Implementations: reactive streams (request N items), TCP flow control, queue size limits with rejection.", category: "hld", difficulty: "intermediate" },
  { id: "fc-6", question: "What is the Saga pattern?", answer: "A pattern for managing distributed transactions as a sequence of local transactions. Each step has a compensating action. If step N fails, compensating actions for steps N-1...1 are executed. Two types: choreography (event-driven) and orchestration (central coordinator).", category: "patterns", difficulty: "intermediate" },
  { id: "fc-7", question: "What is CQRS?", answer: "Command Query Responsibility Segregation: separate models for reads (queries) and writes (commands). Write model is normalized for consistency; read model is denormalized for performance. Connected via events. Useful when read/write patterns differ significantly.", category: "patterns", difficulty: "intermediate" },
  { id: "fc-8", question: "What is a bloom filter?", answer: "A probabilistic data structure that tests whether an element is a member of a set. Can have false positives (says 'maybe yes') but never false negatives (if it says 'no', it's definitely no). Space-efficient. Used for: cache miss avoidance, spam detection, database lookups.", category: "distributed", difficulty: "intermediate" },
  { id: "fc-9", question: "What is the circuit breaker pattern?", answer: "A fault-tolerance pattern with 3 states: Closed (requests flow normally), Open (requests fail fast without calling downstream), Half-Open (limited requests test if downstream recovered). Prevents cascade failures when a dependency is down.", category: "patterns", difficulty: "intermediate" },
  { id: "fc-10", question: "What is the difference between optimistic and pessimistic locking?", answer: "Pessimistic: Lock the resource before modifying (SELECT FOR UPDATE). Safe but reduces concurrency. Optimistic: Read with version, write only if version unchanged (CAS). Better concurrency but retries on conflict. Choose based on contention level.", category: "lld", difficulty: "intermediate" },
  { id: "fc-11", question: "What is consistent hashing?", answer: "A hashing technique where both keys and nodes are mapped onto a circular ring. Keys are assigned to the next clockwise node. Adding/removing a node only redistributes ~1/N keys instead of all keys. Virtual nodes improve balance.", category: "distributed", difficulty: "intermediate" },
  { id: "fc-12", question: "What is the outbox pattern?", answer: "A pattern ensuring atomicity between database writes and event publishing. Write the event to an 'outbox' table in the same transaction as the business data. A separate process reads the outbox and publishes to the message broker. Solves the dual-write problem.", category: "patterns", difficulty: "advanced" },
  { id: "fc-13", question: "What is a leader election algorithm?", answer: "A protocol for distributed nodes to agree on one 'leader' that coordinates work. Common approaches: Raft (log-based), Bully algorithm (highest ID wins), ZooKeeper ephemeral nodes. Leader maintains leadership via heartbeats/leases.", category: "distributed", difficulty: "advanced" },
  { id: "fc-14", question: "What is the SOLID principle?", answer: "S: Single Responsibility (one reason to change). O: Open/Closed (extend without modifying). L: Liskov Substitution (subtypes replaceable for base). I: Interface Segregation (small, specific interfaces). D: Dependency Inversion (depend on abstractions, not concretions).", category: "lld", difficulty: "beginner" },
  { id: "fc-15", question: "What is a CDN and when would you use one?", answer: "Content Delivery Network: geographically distributed cache servers that serve content from the nearest location. Use for: static assets, streaming media, API responses that are cacheable. Reduces latency and origin server load. Examples: CloudFront, Akamai, Cloudflare.", category: "hld", difficulty: "beginner" },
  { id: "fc-16", question: "What is event sourcing?", answer: "Storing all state changes as an immutable sequence of events rather than current state. Current state is derived by replaying events. Benefits: complete audit trail, temporal queries, easy debugging. Challenges: event schema evolution, read performance (need projections).", category: "patterns", difficulty: "advanced" },
  { id: "fc-17", question: "What is the difference between a message queue and an event stream?", answer: "Message queue (SQS): Point-to-point, message consumed once and deleted, no ordering guarantee. Event stream (Kafka): Ordered log, multiple consumers via consumer groups, messages retained, replay possible. Use queue for tasks, stream for events.", category: "hld", difficulty: "intermediate" },
  { id: "fc-18", question: "What is database denormalization?", answer: "Deliberately adding redundant data to avoid expensive joins at read time. Trades storage space and write complexity for read performance. Common in: read-heavy systems, NoSQL databases, CQRS read models. Must handle update propagation.", category: "hld", difficulty: "beginner" },
  { id: "fc-19", question: "What is the two-phase commit (2PC) protocol?", answer: "A distributed transaction protocol: Phase 1 (Prepare): Coordinator asks all participants to vote commit/abort. Phase 2 (Commit): If all vote commit, coordinator tells all to commit; otherwise abort. Problems: blocking (if coordinator fails), not partition-tolerant.", category: "distributed", difficulty: "advanced" },
  { id: "fc-20", question: "What is a service mesh?", answer: "Infrastructure layer handling service-to-service communication via sidecar proxies (e.g., Envoy). Provides: mTLS, load balancing, retries, circuit breaking, observability — without application code changes. Examples: Istio, Linkerd, Consul Connect.", category: "patterns", difficulty: "advanced" },
];
