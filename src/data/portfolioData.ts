export interface Project {
  id: string;
  title: string;
  titleEn: string;
  category: 'saas' | 'ecommerce' | 'health' | 'tooling';
  categoryLabel: string;
  categoryLabelEn: string;
  description: string;
  descriptionEn: string;
  image: string;
  technologies: string[];
  metrics: { label: string; value: string }[];
  metricsEn: { label: string; value: string }[];
  architectureNotes: string;
  architectureNotesEn: string;
  githubUrl: string;
  liveUrl: string;
  featured: boolean;
}

export interface ExperienceItem {
  period: string;
  role: string;
  roleEn: string;
  company: string;
  location: string;
  description: string;
  descriptionEn: string;
  highlights: string[];
  highlightsEn: string[];
  tech: string[];
}

export const HERO_WORKSPACE_IMAGE = '/src/assets/images/hero_developer_workspace_1792501467118.jpg';
export const PROJECT_SAAS_IMAGE = '/src/assets/images/project_saas_platform_1792501468452.jpg';
export const PROJECT_ECOMMERCE_IMAGE = '/src/assets/images/project_ecommerce_app_1792501468830.jpg';
export const DEVELOPER_AVATAR_IMAGE = '/src/assets/images/developer_avatar_portrait_1792501468690.jpg';

export const PROJECTS_DATA: Project[] = [
  {
    id: 'nexus-cloud',
    title: 'NexusCloud Observability Suite',
    titleEn: 'NexusCloud Observability Suite',
    category: 'saas',
    categoryLabel: 'Enterprise SaaS',
    categoryLabelEn: 'Enterprise SaaS',
    description: 'Platform observabilitas cloud enterprise generasi baru berbasis Next.js 15 App Router dengan streaming server components dan visualisasi metrik real-time.',
    descriptionEn: 'Next-generation enterprise cloud observability platform built on Next.js 15 App Router with streaming server components and real-time metric visualization.',
    image: PROJECT_SAAS_IMAGE,
    technologies: ['Next.js 15', 'React 19', 'TypeScript', 'Server Actions', 'Tailwind CSS', 'PostgreSQL', 'TanStack Query'],
    metrics: [
      { label: 'Latency LCP', value: '0.8s' },
      { label: 'Bundle Reduction', value: '42%' },
      { label: 'Throughput', value: '150k req/m' }
    ],
    metricsEn: [
      { label: 'LCP Latency', value: '0.8s' },
      { label: 'Bundle Reduction', value: '42%' },
      { label: 'Throughput', value: '150k req/m' }
    ],
    architectureNotes: 'Menerapkan arsitektur hybrid Server-Driven UI dengan streaming Suspense chunks untuk memuat grafik telemetri berat tanpa memblokir thread rendering utama.',
    architectureNotesEn: 'Implemented a hybrid Server-Driven UI architecture with streaming Suspense chunks to load heavy telemetry charts without blocking the main render thread.',
    githubUrl: 'https://github.com/didimadat/nexus-cloud-suite',
    liveUrl: 'https://nexus-observability-demo.app',
    featured: true
  },
  {
    id: 'aeterna-commerce',
    title: 'Aeterna Luxury E-Commerce',
    titleEn: 'Aeterna Luxury E-Commerce',
    category: 'ecommerce',
    categoryLabel: 'E-Commerce & Retail',
    categoryLabelEn: 'E-Commerce & Retail',
    description: 'Toko daring busana mewah headless dengan katalog berkecepatan tinggi memanfaatkan Incremental Static Regeneration (ISR) dan checkout aman.',
    descriptionEn: 'Headless luxury fashion store featuring sub-second catalog exploration powered by Incremental Static Regeneration (ISR) and secure checkout.',
    image: PROJECT_ECOMMERCE_IMAGE,
    technologies: ['Next.js App Router', 'TypeScript', 'Stripe API', 'Tailwind CSS', 'Redis Caching', 'Turbopack'],
    metrics: [
      { label: 'Lighthouse Score', value: '99/100' },
      { label: 'Conversion Lift', value: '+34%' },
      { label: 'TTFB Global', value: '45ms' }
    ],
    metricsEn: [
      { label: 'Lighthouse Score', value: '99/100' },
      { label: 'Conversion Lift', value: '+34%' },
      { label: 'Global TTFB', value: '45ms' }
    ],
    architectureNotes: 'Menggunakan Edge Middleware untuk segmentasi mata uang otomatis dan per-product ISR dengan tag on-demand revalidation setiap ada perubahan stok persediaan.',
    architectureNotesEn: 'Utilizes Edge Middleware for automatic currency localization and per-product on-demand ISR revalidation tags triggered via inventory webhooks.',
    githubUrl: 'https://github.com/didimadat/aeterna-luxury-shop',
    liveUrl: 'https://aeterna-luxury-demo.app',
    featured: true
  },
  {
    id: 'nusantara-medika',
    title: 'Nusantara Health AI Portal',
    titleEn: 'Nusantara Health AI Portal',
    category: 'health',
    categoryLabel: 'Healthcare & Portal',
    categoryLabelEn: 'Healthcare & Portal',
    description: 'Sistem portal rekam medis elektronik dan konsultasi telemedicine dengan standar enkripsi end-to-end dan antarmuka ramah dokter.',
    descriptionEn: 'Electronic health record and telemedicine consultation portal built with enterprise encryption standards and intuitive practitioner UX.',
    image: HERO_WORKSPACE_IMAGE,
    technologies: ['Next.js 15', 'TypeScript', 'PostgreSQL', 'Drizzle ORM', 'WebRTC', 'Tailwind CSS'],
    metrics: [
      { label: 'Klinik Terhubung', value: '25+' },
      { label: 'Waktu Konsultasi', value: '<1s init' },
      { label: 'Uptime', value: '99.99%' }
    ],
    metricsEn: [
      { label: 'Connected Clinics', value: '25+' },
      { label: 'Call Init Time', value: '<1s init' },
      { label: 'Uptime', value: '99.99%' }
    ],
    architectureNotes: 'Route Handlers terisolasi dengan proteksi token JWT di Edge Middleware, menjamin kepatuhan privasi data medis pasien HIPAA-ready.',
    architectureNotesEn: 'Isolated Route Handlers with edge JWT validation middleware ensuring HIPAA-compliant patient health information isolation.',
    githubUrl: 'https://github.com/didimadat/nusantara-health-portal',
    liveUrl: 'https://nusantara-medika-demo.app',
    featured: false
  },
  {
    id: 'turbo-analyzer',
    title: 'Next.js Bundle & Cache Inspector',
    titleEn: 'Next.js Bundle & Cache Inspector',
    category: 'tooling',
    categoryLabel: 'Developer Tooling',
    categoryLabelEn: 'Developer Tooling',
    description: 'Alat bantu open-source CLI dan GUI web untuk menganalisis payload Server vs Client Components, efisiensi cache fetch Next.js, dan optimasi import pohon.',
    descriptionEn: 'Open-source CLI and web dashboard to audit Server vs Client Component payload sizes, Next.js fetch cache hit ratios, and bundle bloat.',
    image: PROJECT_SAAS_IMAGE,
    technologies: ['TypeScript', 'Node.js', 'Next.js', 'AST Parser', 'Brotli Compression'],
    metrics: [
      { label: 'GitHub Stars', value: '1.4k+' },
      { label: 'Downloads/bln', value: '28k+' },
      { label: 'Community PRs', value: '45+' }
    ],
    metricsEn: [
      { label: 'GitHub Stars', value: '1.4k+' },
      { label: 'Monthly DLs', value: '28k+' },
      { label: 'Community PRs', value: '45+' }
    ],
    architectureNotes: 'Parsing Next.js `.next/manifest.json` secara statis untuk mendeteksi import pustaka berat yang bocor ke bundle client.',
    architectureNotesEn: 'Statically analyzes `.next/manifest.json` artifacts to catch inadvertent large dependency leaks into client bundle splits.',
    githubUrl: 'https://github.com/didimadat/next-bundle-inspector',
    liveUrl: 'https://bundle-inspector.didimadat.dev',
    featured: false
  }
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    period: '2023 — Sekarang',
    role: 'Lead Frontend & Next.js Architect',
    roleEn: 'Lead Frontend & Next.js Architect',
    company: 'Fintech Nusantara Global',
    location: 'Jakarta (Hybrid)',
    description: 'Memimpin arsitektur web platform merchant dan portal investasi publik. Mentransformasi arsitektur legacy React SPA ke Next.js App Router dengan peningkatan Core Web Vitals signifikan.',
    descriptionEn: 'Leading web architecture for high-volume merchant platforms and investor portals. Migrated legacy React SPA to Next.js App Router, drastically boosting Core Web Vitals.',
    highlights: [
      'Menurunkan First Contentful Paint (FCP) sebesar 65% dan LCP dari 3.2 detik ke 0.9 detik.',
      'Mendesain design system internal dengan 50+ reusable accessible components berbasis Tailwind CSS dan React 19.',
      'Mengurangi biaya server cloud sebesar 30% dengan strategi ISR dan HTTP edge caching.'
    ],
    highlightsEn: [
      'Reduced FCP by 65% and lowered LCP from 3.2s to 0.9s across all core consumer flows.',
      'Architected internal design system with 50+ accessible components built on Tailwind and React 19.',
      'Cut cloud server compute costs by 30% utilizing aggressive ISR and HTTP edge caching.'
    ],
    tech: ['Next.js 15', 'React 19', 'TypeScript', 'Server Actions', 'Tailwind CSS', 'PostgreSQL', 'Docker']
  },
  {
    period: '2021 — 2023',
    role: 'Senior Full-Stack Engineer',
    roleEn: 'Senior Full-Stack Engineer',
    company: 'Digital Studio Kreasi',
    location: 'Bandung & Remote',
    description: 'Mengembangkan aplikasi web berskala enterprise untuk klien tier-1 di sektor e-commerce, media publikasi, dan supply chain.',
    descriptionEn: 'Engineered enterprise web applications for top-tier clients across retail e-commerce, digital publishing, and logistics.',
    highlights: [
      'Membangun platform headless e-commerce dengan integrasi payment gateway Midtrans dan Stripe.',
      'Menerapkan automated testing (Vitest, Playwright) dengan coverage 85%+ untuk alur transaksi kritis.'
    ],
    highlightsEn: [
      'Built multi-tenant headless e-commerce platforms integrated with Midtrans and Stripe APIs.',
      'Established CI/CD automated test suites (Vitest, Playwright) achieving 85%+ coverage on critical transaction loops.'
    ],
    tech: ['Next.js', 'Node.js', 'Express', 'TypeScript', 'GraphQL', 'PostgreSQL', 'Redis']
  },
  {
    period: '2019 — 2021',
    role: 'Frontend Web Developer',
    roleEn: 'Frontend Web Developer',
    company: 'Teknologi Solusi Maju',
    location: 'Jakarta',
    description: 'Fokus pada pengembangan user interface responsif, optimasi performa browser, dan integrasi API RESTful.',
    descriptionEn: 'Focused on responsive UI development, browser performance tuning, and robust RESTful API integrations.',
    highlights: [
      'Mengonversi desain Figma pixel-perfect menjadi antarmuka web interaktif yang mendukung multi-device.',
      'Melakukan audit accessibility WCAG AA di seluruh produk web utama perusahaan.'
    ],
    highlightsEn: [
      'Translated Figma design systems into pixel-perfect, accessible multi-device web interfaces.',
      'Conducted WCAG AA accessibility audits across the flagship client applications.'
    ],
    tech: ['React', 'JavaScript (ES6+)', 'Tailwind CSS', 'Redux Toolkit', 'REST API']
  }
];

export const SKILLS_DATA = [
  {
    category: 'Frameworks & Core',
    items: [
      { name: 'Next.js 15 / App Router', level: 'Expert', levelEn: 'Expert', desc: 'Server Components, Server Actions, Route Handlers, Parallel Routes' },
      { name: 'React 19 & TypeScript', level: 'Expert', levelEn: 'Expert', desc: 'Concurrent Features, Hooks, strict typing, generic interfaces' },
      { name: 'Modern CSS & Tailwind CSS v4', level: 'Expert', levelEn: 'Expert', desc: 'Tailwind v4, Responsive layout, animations, zero-clutter styling' },
      { name: 'Turbopack & Vite', level: 'Advanced', levelEn: 'Advanced', desc: 'Bundler configuration, lightning HMR, monorepo tooling' }
    ]
  },
  {
    category: 'Backend & Data Layer',
    items: [
      { name: 'Node.js & Express', level: 'Advanced', levelEn: 'Advanced', desc: 'RESTful microservices, middleware security, file streaming' },
      { name: 'PostgreSQL & Drizzle ORM', level: 'Advanced', levelEn: 'Advanced', desc: 'Schema design, indexing, migrations, type-safe queries' },
      { name: 'Redis & Edge Caching', level: 'Proficient', levelEn: 'Proficient', desc: 'Key-value session stores, rate limiting, stale-while-revalidate' },
      { name: 'Supabase & Firebase', level: 'Advanced', levelEn: 'Advanced', desc: 'Auth, Row-Level Security, real-time database synchronizations' }
    ]
  },
  {
    category: 'Architecture & DevOps',
    items: [
      { name: 'Core Web Vitals & SEO', level: 'Expert', levelEn: 'Expert', desc: 'LCP/FID/CLS optimization, structured JSON-LD, OpenGraph' },
      { name: 'Vercel & Cloud Run', level: 'Advanced', levelEn: 'Advanced', desc: 'Edge middleware, environment management, preview deployments' },
      { name: 'Testing (Playwright/Vitest)', level: 'Advanced', levelEn: 'Advanced', desc: 'End-to-End testing, unit testing, regression prevention' },
      { name: 'Git & Monorepo (Turborepo)', level: 'Advanced', levelEn: 'Advanced', desc: 'Branching strategies, CI/CD GitHub Actions, packages sharing' }
    ]
  }
];

export const NEXT_LAB_EXPERIMENTS = [
  {
    id: 'rsc',
    title: 'Server vs Client Components',
    titleEn: 'Server vs Client Components',
    summary: 'Bagaimana Next.js memisahkan bundle JavaScript untuk performa kilat.',
    summaryEn: 'How Next.js isolates zero-bundle server logic from interactive client hydration.',
    codeSnippet: `// app/dashboard/page.tsx (Server Component by default)
import { db } from '@/lib/db';
import { MetricsView } from './MetricsView'; // Client Component

export default async function DashboardPage() {
  // Database query directly on the server - ZERO client bundle footprint!
  const serverStats = await db.metrics.findMany();
  
  return (
    <main className="p-6">
      <h1 className="text-xl font-bold">Live Dashboard</h1>
      {/* Hydrated on the client only where interactivity is needed */}
      <MetricsView initialData={serverStats} />
    </main>
  );
}`,
    serverBenefits: ['0 KB Client Bundle overhead', 'Direct access to backend resources', 'Automatic code splitting'],
    serverBenefitsEn: ['0 KB Client Bundle overhead', 'Direct backend resource access', 'Automatic code splitting']
  },
  {
    id: 'actions',
    title: 'Server Actions & Mutations',
    titleEn: 'Server Actions & Mutations',
    summary: 'Mutasi data type-safe tanpa perlu boilerplate REST endpoint manual.',
    summaryEn: 'Type-safe data mutations without writing repetitive REST endpoints.',
    codeSnippet: `// app/actions/subscribe.ts
'use server'

import { revalidatePath } from 'next/cache';
import { z } from 'zod';

const schema = z.object({ email: z.string().email() });

export async function subscribeNewsletter(formData: FormData) {
  const result = schema.safeParse({ email: formData.get('email') });
  if (!result.success) return { error: 'Format email tidak valid' };
  
  await saveSubscriber(result.data.email);
  revalidatePath('/blog'); // Revalidate cached static pages instantly!
  return { success: true };
}`,
    serverBenefits: ['End-to-end type safety', 'Progressive enhancement ready', 'Automated cache revalidation'],
    serverBenefitsEn: ['End-to-end type safety', 'Progressive enhancement ready', 'Automated cache revalidation']
  },
  {
    id: 'rendering',
    title: 'Rendering Strategies (SSR / ISR / PPR)',
    titleEn: 'Rendering Strategies (SSR / ISR / PPR)',
    summary: 'Memilih strategi rendering yang tepat untuk kebutuhan latency dan freshness.',
    summaryEn: 'Selecting the optimal rendering strategy for latency versus content freshness.',
    codeSnippet: `// Next.js 15 Partial Prerendering (PPR)
export const experimental_ppr = true;

export default function ProductPage({ params }) {
  return (
    <div className="product-layout">
      {/* 1. Static Shell (Instant Edge Cache delivery) */}
      <ProductHeader id={params.id} />
      
      {/* 2. Dynamic Streaming Content (PPR Suspense) */}
      <Suspense fallback={<PriceSkeleton />}>
        <DynamicRealTimePricing productId={params.id} />
      </Suspense>
    </div>
  );
}`,
    serverBenefits: ['Instant TTFB via static edge shell', 'No whole-page waterfalls', 'Best of SSG and SSR combined'],
    serverBenefitsEn: ['Instant TTFB via static edge shell', 'No whole-page waterfalls', 'Best of SSG and SSR combined']
  }
];
