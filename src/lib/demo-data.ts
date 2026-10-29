import type { Project } from "./db/schema";

export const DEMO_PROJECTS: Project[] = [
  {
    id: 1,
    title: "MedAid",
    slug: "medaid",
    shortDescription:
      "A mobile-first emergency medical assistance platform connecting patients with nearby vetted healthcare responders in real-time.",
    fullDescription:
      "MedAid was architected to bridge the fatal gap in emergency medical dispatch times across urban and semi-rural corridors. By integrating live geolocation streams with nearest-unit proximity algorithms, emergency requests bypass traditional dispatcher latency, pairing callers with authenticated first responders, ambulances, and emergency pharmacies within seconds.",
    problemStatement:
      "Emergency dispatch bottlenecks cause critical delays in acute care. Victims and family members often panic without knowing nearby emergency resources, while responders lack precise GPS coordinates and medical telemetry.",
    technicalApproach:
      "Built with React Native and Expo for multi-platform mobile responsiveness. Backed by high-throughput Node.js microservices utilizing Socket.IO for low-latency bidirectional socket connections. PostgreSQL spatial queries index responder coordinates, while Google Maps Directions Matrix computes instantaneous traffic-aware arrival times.",
    personalContribution:
      "Designed and implemented the core proximity clustering algorithm, architected the WebSocket pub/sub notification pipeline, and built the mobile client telemetry sync.",
    techStack: [
      "React Native",
      "Expo",
      "TypeScript",
      "Node.js",
      "Socket.IO",
      "PostgreSQL",
      "Google Maps API",
      "Docker"
    ],
    githubUrl: "https://github.com/Tejas-H01/medaid",
    liveDemoUrl: "https://medaid-demo.example.com",
    screenshots: [
      {
        key: "medaid-1",
        url: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
        alt: "MedAid Emergency Medical Platform Dashboard"
      },
      {
        key: "medaid-2",
        url: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1200&q=80",
        alt: "MedAid Dispatch Map and Live Telemetry"
      }
    ],
    category: "Mobile & HealthTech",
    completedAt: "2024-04",
    status: "published",
    featured: true,
    displayOrder: 0,
    createdAt: new Date("2024-01-15T10:00:00Z"),
    updatedAt: new Date("2024-04-20T15:30:00Z"),
    publishedAt: new Date("2024-04-21T09:00:00Z"),
  },
  {
    id: 2,
    title: "Distributed Cache Engine",
    slug: "distributed-cache-engine",
    shortDescription:
      "High-performance distributed in-memory key-value cache built in Go with consistent hashing, gossip discovery, and non-blocking rebalancing.",
    fullDescription:
      "A distributed caching cluster engineered from first principles in Go. Implements Ketama consistent hashing with virtual nodes to minimize redistribution during cluster scaling, combined with SWAN gossip-based health checking to detect partitions and failovers gracefully.",
    problemStatement:
      "Commercial caching systems such as Redis or Memcached present operational opacity. Designing a fault-tolerant distributed cache from scratch was undertaken to master cache coherency protocols, network partitioning, and memory management at scale.",
    technicalApproach:
      "Engineered in Go using lock-striped concurrent maps for sub-millisecond thread-safe access. Employs gRPC and Protocol Buffers for fast node-to-node replication. Designed a ring partitioner with 256 virtual vnodes per physical node ensuring even key distribution.",
    personalContribution:
      "Authored the complete virtual node ring topology, TCP gossip failure detection protocol, and benchmarked 120,000 requests/second throughput under simulated network latency.",
    techStack: [
      "Go (Golang)",
      "gRPC",
      "Protocol Buffers",
      "Distributed Systems",
      "Docker",
      "Prometheus"
    ],
    githubUrl: "https://github.com/Tejas-H01/distributed-cache-engine",
    liveDemoUrl: "",
    screenshots: [
      {
        key: "cache-1",
        url: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
        alt: "Distributed Cache Network Topology and Metrics"
      }
    ],
    category: "Systems & Infrastructure",
    completedAt: "2024-07",
    status: "published",
    featured: false,
    displayOrder: 1,
    createdAt: new Date("2024-05-10T11:00:00Z"),
    updatedAt: new Date("2024-07-18T16:00:00Z"),
    publishedAt: new Date("2024-07-20T12:00:00Z"),
  },
  {
    id: 3,
    title: "Hall of Project",
    slug: "hall-of-project",
    shortDescription:
      "An explorable 3D European classical art museum reimagining the software engineer's portfolio as an interactive architectural exhibition.",
    fullDescription:
      "Hall of Project elevates software engineering to curation. Visitors enter a grand, vaulted classical European art museum, choose an explorer avatar, and physically navigate galleries flanked by ornate gilded frames, classical marble columns, and brass commemorative plaques. Powered by React Three Fiber, Rapier physics, and Next.js App Router.",
    problemStatement:
      "Traditional developer portfolios are flat, homogenous resume aggregators. They fail to communicate the tactile craft, spatial discipline, and pride of high-caliber engineering endeavors.",
    technicalApproach:
      "Built with React Three Fiber, Three.js, and Rapier rigid-body character physics. Features custom architectural shaders, dynamic procedural lighting, an integrated Web Audio synthesizer for ambient acoustic resonance, and a complete Next.js 15 administrative curation suite.",
    personalContribution:
      "Conceived the art museum metaphor, authored the 3D gallery layout and collision mesh, integrated third-person camera damping, and built the edge-compatible administrative CMS.",
    techStack: [
      "Next.js 15",
      "React Three Fiber",
      "Three.js",
      "Rapier Physics",
      "TypeScript",
      "Tailwind CSS",
      "Drizzle ORM",
      "PostgreSQL"
    ],
    githubUrl: "https://github.com/Tejas-H01/Hall-of-Project",
    liveDemoUrl: "https://hallofproject.example.com",
    screenshots: [
      {
        key: "hall-1",
        url: "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=1200&q=80",
        alt: "Hall of Project Grand Classical Gallery"
      },
      {
        key: "hall-2",
        url: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&w=1200&q=80",
        alt: "Ornate Gilded Exhibit Frame with Lighting"
      }
    ],
    category: "3D & Creative Engineering",
    completedAt: "2024-10",
    status: "published",
    featured: true,
    displayOrder: 2,
    createdAt: new Date("2024-08-01T08:00:00Z"),
    updatedAt: new Date("2024-10-29T20:00:00Z"),
    publishedAt: new Date("2024-10-29T21:00:00Z"),
  },
  {
    id: 4,
    title: "Sentinels of Code",
    slug: "sentinels-of-code",
    shortDescription:
      "Automated security static analysis engine auditing Abstract Syntax Trees for injection vectors and insecure cryptographic primitives.",
    fullDescription:
      "Sentinels of Code parses multi-language source code into standardized AST representations to detect taint propagation, unsanitized SQL interpolations, hardcoded secrets, and outdated cipher implementations before deployment.",
    problemStatement:
      "Generic linters fail to track data taint flows across function boundaries, leaving subtle injection risks undiscovered until penetrations occur.",
    technicalApproach:
      "Constructed with Rust and Tree-Sitter for blazingly fast incremental syntax tree analysis. Implements source-to-sink graph reachability algorithms with fine-grained rule definitions in YAML.",
    personalContribution:
      "Implemented the AST taint tracer, engineered the parallel file traversal pipeline, and reduced false-positive rates by 42% through contextual boundary heuristics.",
    techStack: [
      "Rust",
      "Tree-Sitter",
      "Security Auditing",
      "AST Analysis",
      "CLI",
      "CI/CD Integration"
    ],
    githubUrl: "https://github.com/Tejas-H01/sentinels-of-code",
    liveDemoUrl: "",
    screenshots: [
      {
        key: "sentinels-1",
        url: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80",
        alt: "Static Security Analysis Output and AST Graph"
      }
    ],
    category: "Security & DevTools",
    completedAt: "2024-06",
    status: "published",
    featured: false,
    displayOrder: 3,
    createdAt: new Date("2024-04-12T10:00:00Z"),
    updatedAt: new Date("2024-06-15T14:00:00Z"),
    publishedAt: new Date("2024-06-16T10:00:00Z"),
  },
  {
    id: 5,
    title: "Aetheria Audio Engine",
    slug: "aetheria-audio-engine",
    shortDescription:
      "Web Audio API procedural sound synthesis environment and reactive WebGL audio visualizer for ambient spatial acoustics.",
    fullDescription:
      "Aetheria explores the intersection of computational acoustics and generative music. Users sculpt multi-oscillator polyphonic soundscapes in real-time, modulated by low-frequency oscillators (LFOs) and algorithmic reverb impulse responses, while an audio-reactive particle field visualizes frequency harmonics in 3D space.",
    problemStatement:
      "Web audio interfaces are frequently constrained to passive sample playback rather than genuine real-time synthesis and physical acoustic modeling.",
    technicalApproach:
      "Synthesizer engine built natively on Web Audio API AudioNodes (BiquadFilter, ConvolverNode, WaveShaper). Particle visualizer rendered in Three.js compute shaders parsing Fast Fourier Transform (FFT) byte frequency arrays at 60 FPS.",
    personalContribution:
      "Authored custom convolution reverb algorithms, built the ADSR envelope generator, and optimized the 30,000-particle WebGL shader pipeline.",
    techStack: [
      "TypeScript",
      "Web Audio API",
      "Three.js",
      "GLSL Shaders",
      "DSP",
      "Canvas API"
    ],
    githubUrl: "https://github.com/Tejas-H01/aetheria-audio-engine",
    liveDemoUrl: "https://aetheria-audio.example.com",
    screenshots: [
      {
        key: "aetheria-1",
        url: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80",
        alt: "Aetheria Generative Soundscape and Audio Spectrum"
      }
    ],
    category: "Creative Tech & DSP",
    completedAt: "2024-09",
    status: "published",
    featured: false,
    displayOrder: 4,
    createdAt: new Date("2024-07-02T12:00:00Z"),
    updatedAt: new Date("2024-09-10T16:00:00Z"),
    publishedAt: new Date("2024-09-12T09:00:00Z"),
  },
  {
    id: 6,
    title: "Chronos Telemetry DB",
    slug: "chronos-telemetry-db",
    shortDescription:
      "Specialized high-throughput time-series metrics aggregator utilizing tiered Log-Structured Merge (LSM) storage and downsampling.",
    fullDescription:
      "Chronos is an embedded time-series storage engine optimized for microservice telemetry and IoT sensor streams. It uses memory-mapped commit logs, sparse index block compression (Gorilla floating-point compression), and automatic background rollups to sustain 500k writes/sec on commodity hardware.",
    problemStatement:
      "General relational databases degrade severely under continuous timestamp-indexed append loads without severe sharding complexity.",
    technicalApproach:
      "Designed with an in-memory MemTable, write-ahead logging (WAL), and tiered SSTable compactions. Implemented Facebook's Gorilla delta-of-delta timestamp and XOR float compression algorithms.",
    personalContribution:
      "Engineered the Gorilla compression codec, tuned the LSM compaction threads to prevent write stalls, and built the HTTP time-range query API.",
    techStack: [
      "Go (Golang)",
      "LSM-Tree",
      "Time-Series",
      "Systems Programming",
      "Gorilla Compression",
      "HTTP/REST"
    ],
    githubUrl: "https://github.com/Tejas-H01/chronos-db",
    liveDemoUrl: "",
    screenshots: [
      {
        key: "chronos-1",
        url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
        alt: "Chronos Telemetry Benchmarking and LSM Compaction Graph"
      }
    ],
    category: "Databases & Storage",
    completedAt: "2024-08",
    status: "published",
    featured: false,
    displayOrder: 5,
    createdAt: new Date("2024-06-01T10:00:00Z"),
    updatedAt: new Date("2024-08-25T11:00:00Z"),
    publishedAt: new Date("2024-08-26T14:00:00Z"),
  }
];
