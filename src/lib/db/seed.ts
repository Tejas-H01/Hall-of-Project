/**
 * Development seed script — populates the database with demo projects
 * and creates the initial admin user.
 *
 * Run: npm run db:seed
 *
 * WARNING: This is for local development only.
 * Do NOT run against a production database without review.
 */
import * as dotenv from "dotenv";
import { resolve } from "path";

// Load .env.local
dotenv.config({ path: resolve(process.cwd(), ".env.local") });

import bcrypt from "bcryptjs";
import { getDb } from "./index";
import { users, projects } from "./schema";
import { eq } from "drizzle-orm";

const DEMO_PROJECTS = [
  {
    title: "MedAid",
    slug: "medaid",
    shortDescription:
      "A mobile-first emergency medical assistance application that connects patients with nearby healthcare providers in real time.",
    fullDescription:
      "MedAid was built to address the critical gap in emergency medical response times, particularly in underserved urban areas. The application provides a real-time map of nearby medical professionals, ambulances, and pharmacies, and enables one-tap emergency calls with automatic location sharing.",
    problemStatement:
      "Emergency response times in many cities are dangerously high. Patients often do not know the nearest available resource, and dispatchers lack real-time data about responder locations.",
    technicalApproach:
      "React Native frontend with real-time location tracking via Expo Location. Node.js backend with Socket.IO for live updates. PostgreSQL for persistent storage. Google Maps Platform for routing and proximity queries.",
    personalContribution:
      "Architected the full application from scratch. Designed the real-time dispatch system, implemented the responder proximity algorithm, and built the patient-facing mobile interface.",
    techStack: [
      "React Native",
      "Expo",
      "Node.js",
      "Socket.IO",
      "PostgreSQL",
      "Google Maps Platform",
    ],
    githubUrl: "https://github.com/example/medaid",
    category: "Mobile",
    status: "published" as const,
    featured: true,
    displayOrder: 0,
    publishedAt: new Date(),
  },
  {
    title: "Distributed Cache Engine",
    slug: "distributed-cache-engine",
    shortDescription:
      "A custom distributed in-memory cache built from scratch in Go, supporting consistent hashing and automatic node rebalancing.",
    fullDescription:
      "This project implements a distributed key-value cache with consistent hashing for data distribution across nodes, automatic node failure detection via heartbeat, and zero-downtime rebalancing when nodes join or leave the cluster.",
    problemStatement:
      "Commercial distributed caches are opaque. Understanding their internals requires building one from first principles.",
    technicalApproach:
      "Go with goroutines for concurrent request handling. A consistent hash ring with virtual nodes for balanced key distribution. TCP-based gossip protocol for cluster membership. gRPC for inter-node communication.",
    personalContribution:
      "Complete implementation including the hash ring, gossip protocol, client library, and benchmark suite.",
    techStack: ["Go", "gRPC", "Protocol Buffers", "Docker"],
    githubUrl: "https://github.com/example/distributed-cache",
    category: "Systems",
    status: "published" as const,
    featured: false,
    displayOrder: 1,
    publishedAt: new Date(),
  },
  {
    title: "Hall of Project",
    slug: "hall-of-project",
    shortDescription:
      "An immersive 3D European classical art museum built as an interactive portfolio — this application.",
    fullDescription:
      "Hall of Project reimagines the developer portfolio as a navigable museum. Visitors select a character, walk through classically styled galleries, and inspect project exhibits. Each exhibit is driven by a database record managed through a private admin panel.",
    problemStatement:
      "Traditional developer portfolios are lists or cards. They do not convey the scale, atmosphere, or craft of the work they represent.",
    technicalApproach:
      "Next.js App Router with React Three Fiber and Three.js for the 3D museum. Rapier physics for collision detection. Drizzle ORM + Neon PostgreSQL for the data layer. Auth.js for owner-only authentication. Cloudflare R2 for media.",
    personalContribution:
      "Full-stack design and implementation from database schema to 3D character controller.",
    techStack: [
      "Next.js",
      "TypeScript",
      "React Three Fiber",
      "Three.js",
      "Rapier",
      "PostgreSQL",
      "Drizzle ORM",
      "Cloudflare R2",
    ],
    githubUrl: "https://github.com/Tejas-H01/Hall-of-Project",
    category: "Full Stack",
    status: "published" as const,
    featured: true,
    displayOrder: 2,
    publishedAt: new Date(),
  },
];

async function seed() {
  console.log("🌱 Starting development seed...");
  const db = getDb();

  // ── Admin user ────────────────────────────────────────────────────────────
  const adminEmail =
    process.env.ADMIN_EMAIL ?? "admin@hallofproject.local";
  const adminPassword =
    process.env.ADMIN_PASSWORD ?? "dev-admin-password-change-me";

  const existingAdmin = await db
    .select()
    .from(users)
    .where(eq(users.email, adminEmail.toLowerCase()))
    .limit(1);

  if (existingAdmin.length === 0) {
    const passwordHash = await bcrypt.hash(adminPassword, 12);
    await db.insert(users).values({
      email: adminEmail.toLowerCase(),
      passwordHash,
      role: "admin",
    });
    console.log(`✅ Admin user created: ${adminEmail}`);
  } else {
    console.log(`ℹ️  Admin user already exists: ${adminEmail}`);
  }

  // ── Demo projects ─────────────────────────────────────────────────────────
  for (const project of DEMO_PROJECTS) {
    const existing = await db
      .select()
      .from(projects)
      .where(eq(projects.slug, project.slug))
      .limit(1);

    if (existing.length === 0) {
      await db.insert(projects).values(project);
      console.log(`✅ Project created: "${project.title}"`);
    } else {
      console.log(`ℹ️  Project already exists: "${project.title}"`);
    }
  }

  console.log("🎉 Seed complete.");
  process.exit(0);
}

seed().catch((err) => {
  console.error("❌ Seed failed:", err);
  process.exit(1);
});
