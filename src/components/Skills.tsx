import React, { useState } from 'react';
import { flushSync } from 'react-dom';
import { SkillDialog } from './SkillDialog';

export interface SkillItem {
  name: string;
  level: string;
  experience: string;
  highlight: string;
  ecosystem: string[];
}

export interface SkillCategory {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  leadTech: string;
  accentColor: string;
  summary: string;
  skills: SkillItem[];
  architecturalPillars: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'mobile-dev',
    number: '01',
    title: 'Mobile Development',
    subtitle: 'Native Android, React Native & Cross-Platform Systems',
    leadTech: 'Jetpack Compose & React Native',
    accentColor: 'text-emerald-400',
    summary:
      'Engineering high-performance mobile applications: native Android with Jetpack Compose, CameraX and OpenCV real-time image processing, and production React Native / Expo apps with native Swift and Kotlin modules.',
    skills: [
      {
        name: 'Android SDK & Jetpack Compose',
        level: 'Expert',
        experience: 'Production Core',
        highlight: 'Declarative UI, StateFlow, Coroutines, Custom Layouts, Lifecycle Management & Modern UI Patterns',
        ecosystem: ['Jetpack Compose', 'Android SDK', 'StateFlow', 'Coroutines', 'Material 3'],
      },
      {
        name: 'CameraX & OpenCV Image Processing',
        level: 'Advanced',
        experience: 'Specialized Hardware',
        highlight: 'Real-time rPPG physiological signal extraction (heart rate, SpO₂, BP), FFT signal filtering, frame interpolation',
        ecosystem: ['CameraX', 'OpenCV', 'FFT Signal Processing', 'Threads & Filters', 'On-Device Processing'],
      },
      {
        name: 'Google Maps API & Location Engine',
        level: 'Advanced',
        experience: 'Production Scaled',
        highlight: 'Real-time GPS route tracking, geofencing, turn-by-turn navigation, and interactive marker clustering',
        ecosystem: ['Google Maps API', 'Location Services', 'Real-Time Tracking', 'Route Optimization'],
      },
      {
        name: 'React Native & Expo',
        level: 'Expert',
        experience: 'Production Core',
        highlight: 'Lead developer of a production Expo / React Native app: 100+ offline-first screens, iPad layouts, six languages, strict TypeScript with TanStack Query, Zustand, and Zod',
        ecosystem: ['Expo', 'React Native', 'TanStack Query', 'Zustand', 'Zod'],
      },
      {
        name: 'Native Modules & IoT (Swift, Kotlin, Bluetooth)',
        level: 'Advanced',
        experience: 'Platform Integration',
        highlight: 'Swift and Kotlin modules for home widgets, Live Activities, share extension, Handoff, and Control Center; Bluetooth sockets communication with Raspberry Pi devices',
        ecosystem: ['Swift', 'Kotlin', 'Live Activities', 'Home Widgets', 'Bluetooth / Raspberry Pi'],
      },
    ],
    architecturalPillars: [
      'Android SDK & Jetpack Compose Lifecycle',
      'React Native & Expo Offline-First Delivery',
      'OpenCV & CameraX Real-Time Processing',
      'Native Swift / Kotlin Modules & IoT Hardware',
    ],
  },
  {
    id: 'languages-arch',
    number: '02',
    title: 'Languages & Architecture',
    subtitle: 'Core Languages & Scalable Design Patterns',
    leadTech: 'Kotlin & Clean MVVM',
    accentColor: 'text-amber-300',
    summary:
      'Applying strict Clean Architecture with MVVM, decoupled layers, deterministic state management, and idiomatic Kotlin, strict TypeScript, and Java for scalable production codebases.',
    skills: [
      {
        name: 'Kotlin & Java',
        level: 'Expert',
        experience: 'Core Languages',
        highlight: 'Modern Kotlin idioms, Coroutines, Flow, StateFlow, Sealed Classes, and Type-Safe Builders, on a strong Java foundation: OOP, concurrency primitives, and Android framework internals',
        ecosystem: ['Coroutines', 'StateFlow', 'Kotlin DSL', 'Java OOP', 'Multi-Threading'],
      },
      {
        name: 'Clean Architecture (MVVM)',
        level: 'Expert',
        experience: 'Production Methodology',
        highlight: 'Strict separation of concerns, Repository Pattern, UseCases/Interactors, decoupled Domain & Presentation layers',
        ecosystem: ['MVVM Pattern', 'Repository Pattern', 'Use Cases', 'Unidirectional Data Flow'],
      },
      {
        name: 'TypeScript & JavaScript',
        level: 'Expert',
        experience: 'Cross-Platform Core',
        highlight: 'Strict TypeScript across a production React Native codebase with React 19, Zod schema validation, and modern ES6+ asynchronous patterns',
        ecosystem: ['TypeScript (strict)', 'React 19', 'Zod Schemas', 'ES6+', 'Async Patterns'],
      },
    ],
    architecturalPillars: [
      'Clean Architecture Separation of Concerns',
      'Model-View-ViewModel (MVVM) Patterns',
      'Coroutines & StateFlow Concurrency',
      'Strict Layer Isolation & Testability',
    ],
  },
  {
    id: 'networking-apis',
    number: '03',
    title: 'Networking, AI & APIs',
    subtitle: 'Real-Time Streams, AI Assistants & Cloud Infrastructure',
    leadTech: 'SSE, Socket.IO & Retrofit',
    accentColor: 'text-cyan-400',
    summary:
      'AI assistant integration with streaming SSE chat and WebRTC voice, real-time duplex communication via Socket.IO, resilient HTTP layers with Retrofit, and comprehensive Firebase cloud suite integration.',
    skills: [
      {
        name: 'AI Assistant & Voice Integration',
        level: 'Expert',
        experience: 'Production Core',
        highlight: 'Streaming SSE chat with reply recovery, Whisper voice input, WebRTC assistant calls (Vapi + Daily), and answers that act through charts, deep links, and tap-to-confirm cards',
        ecosystem: ['SSE Streaming', 'Whisper Voice', 'WebRTC (Vapi + Daily)', 'LLM Tool Use', 'Deep Links'],
      },
      {
        name: 'Socket.IO Real-Time Engine',
        level: 'Advanced',
        experience: 'Duplex WebSockets',
        highlight: 'Bidirectional events, live in-app messaging, real-time dispatch alerts, and live GPS coordinate streaming',
        ecosystem: ['Socket.IO Client', 'Real-Time Events', 'WebSocket Protocol', 'Instant Chat & Alerts'],
      },
      {
        name: 'Retrofit & RESTful APIs',
        level: 'Expert',
        experience: 'Production Standard',
        highlight: 'Type-safe HTTP requests, OkHttp interceptors, error handling, JSON serialization, and dynamic headers',
        ecosystem: ['Retrofit 2', 'OkHttp Interceptors', 'RESTful Endpoints', 'JSON Parsers'],
      },
      {
        name: 'Firebase Suite (Auth, Firestore, FCM, Crashlytics)',
        level: 'Advanced',
        experience: 'Full Stack BaaS',
        highlight: 'User authentication, real-time Firestore database, targeted push notifications with FCM, and 99%+ crash monitoring',
        ecosystem: ['Firebase Auth', 'Cloud Firestore', 'Firebase Cloud Messaging (FCM)', 'Crashlytics Monitoring'],
      },
      {
        name: 'Auth & Mobile Security',
        level: 'Advanced',
        experience: 'Enterprise Auth',
        highlight: 'OAuth2/JWT token lifecycles with refreshing interceptors, Face ID step-up, two-factor sign-in, SecureStore encrypted storage, role-based access control, and GDPR compliance',
        ecosystem: ['OAuth2 / JWT', 'Face ID Step-Up', 'Two-Factor Auth', 'SecureStore', 'RBAC'],
      },
    ],
    architecturalPillars: [
      'AI Streaming (SSE) & WebRTC Voice Pipelines',
      'Low-Latency Socket.IO Event Pipelines',
      'Type-Safe Retrofit REST Services',
      'Biometric & Two-Factor Auth Flows',
    ],
  },
  {
    id: 'payments-storage',
    number: '04',
    title: 'Payments, Quality & Delivery',
    subtitle: 'Monetization, Persistence, Testing & CI/CD',
    leadTech: 'Stripe & GitHub Actions',
    accentColor: 'text-purple-400',
    summary:
      'Multi-gateway payment processing across Stripe, PayPal, and Konnect, offline-first Room persistence, and production quality engineering: Jest/RNTL suites, Maestro end-to-end flows, and GitHub Actions CI.',
    skills: [
      {
        name: 'Stripe Payment Gateway',
        level: 'Proficient',
        experience: 'Global Checkout',
        highlight: 'Credit card tokenization, PaymentIntents, secure client-side element checkout, and Webhook verification',
        ecosystem: ['Stripe SDK', 'PaymentIntents', 'Card Processing', 'PCI Compliance'],
      },
      {
        name: 'PayPal & Konnect Gateways',
        level: 'Proficient',
        experience: 'Digital Wallets',
        highlight: 'One-touch PayPal checkout with subscription agreements and multi-currency handling, plus Konnect regional payment integration with webhook transaction verification',
        ecosystem: ['PayPal SDK', 'Konnect Gateway', 'Recurring Billing', 'Webhooks'],
      },
      {
        name: 'Room Database & Offline Persistence',
        level: 'Expert',
        experience: 'Local-First Data',
        highlight: 'SQLite object mapping, DAOs, reactive Flow queries, database migrations, and offline cache synchronization',
        ecosystem: ['Room ORM', 'SQLite DAOs', 'Flow Queries', 'Schema Migrations', 'Offline Sync'],
      },
      {
        name: 'Testing & CI/CD',
        level: 'Advanced',
        experience: 'Quality Engineering',
        highlight: '375 Jest/RNTL test files, Maestro end-to-end flows, Firebase Test Lab device runs, GitHub Actions CI with secret scanning, Crashlytics monitoring, and k6 load testing',
        ecosystem: ['Jest / RNTL', 'Maestro', 'Firebase Test Lab', 'GitHub Actions', 'k6 Load Testing'],
      },
    ],
    architecturalPillars: [
      'Multi-Gateway Payment Orchestration',
      'Room Database Offline-First Synchronization',
      'Jest / RNTL & Maestro Test Suites',
      'GitHub Actions CI with Secret Scanning',
    ],
  },
];

export const Skills: React.FC = () => {
  const [selectedSkill, setSelectedSkill] = useState<{ category: string; skill: SkillItem } | null>(null);

  const handleDialogClose = (contact: boolean) => {
    // Unmount first so the page scroll lock is released before scrolling
    flushSync(() => setSelectedSkill(null));
    if (contact) document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="skills" className="py-24 sm:py-32 px-5 sm:px-8 md:px-12 max-w-7xl mx-auto border-b border-white/10">
      {/* SECTION HEADER */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
        <div>
          <div className="text-xs uppercase tracking-[0.25em] text-white/60 font-mono mb-3">
            02 · Technical Proficiencies & Core Competencies
          </div>
          <h2 className="text-3xl sm:text-5xl font-medium tracking-tight max-w-3xl text-balance">
            Mobile engineering depth across Android, React Native, AI integration, and real-time systems.
          </h2>
        </div>
        <p className="text-sm text-white/60 max-w-sm">
          Proven record delivering high-performance, real-time map, camera, and payment solutions.
        </p>
      </div>

      {/* 4 CATEGORY CARDS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {SKILL_CATEGORIES.map((cat) => (
          <div
            key={cat.id}
            className="flex flex-col justify-between rounded-2xl card-pop p-7 sm:p-9 transition-all duration-300 relative group overflow-hidden"
          >
            {/* Top Atmospheric Ambient Glow Line */}
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div>
              {/* Card Category Header */}
              <div className="mb-5">
                <div className="text-xs font-mono text-white/60 uppercase tracking-widest leading-relaxed mb-1.5">
                  {cat.number} · {cat.subtitle}
                </div>
                <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-white mb-3">
                  {cat.title}
                </h3>
                <span className="inline-block text-xs font-mono px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-white/80">
                  {cat.leadTech}
                </span>
              </div>

              {/* Category Narrative Summary */}
              <p className="hidden md:block text-sm text-white/60 leading-relaxed mb-7 pb-6 border-b border-white/10">
                {cat.summary}
              </p>

              {/* Skills: name and level on phones, full detail from md up (the dialog always has it) */}
              <p className="md:hidden text-xs text-white/60 mb-3">Tap a skill for details</p>
              <div className="space-y-2 md:space-y-4 md:mb-8">
                {cat.skills.map((skill) => (
                  <button
                    key={skill.name}
                    type="button"
                    aria-haspopup="dialog"
                    onClick={() => setSelectedSkill({ category: cat.title, skill })}
                    className="block w-full min-h-11 text-left px-3.5 py-3 md:p-3.5 rounded-xl bg-black/40 border border-white/5 hover:border-white/20 transition-all cursor-pointer group/skill focus-visible:outline-2 focus-visible:outline-indigo-300"
                  >
                    <span className="flex items-center justify-between gap-3">
                      <span className="text-sm font-medium text-white group-hover/skill:text-emerald-300 transition-colors">
                        {skill.name}
                      </span>
                      <span className="flex items-center gap-2 shrink-0 text-xs font-mono text-white/60">
                        {skill.level}
                        <svg
                          className="w-3 h-3 text-white/50 group-hover/skill:text-white/80 transition-colors"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          aria-hidden="true"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                        </svg>
                      </span>
                    </span>

                    <span className="hidden md:block text-xs text-white/60 leading-relaxed mt-1.5 mb-2.5">
                      {skill.highlight}
                    </span>
                    <span className="hidden md:block text-[11px] leading-relaxed font-mono text-white/60">
                      {skill.ecosystem.join(' · ')}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Architectural Pillars Footer */}
            <div className="hidden md:block pt-6 border-t border-white/10">
              <div className="text-xs font-mono uppercase tracking-widest text-white/60 mb-3">
                Key Production Technologies & Standards
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono text-white/70">
                {cat.architecturalPillars.map((pillar) => (
                  <div key={pillar} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 shrink-0 rounded-full bg-white/40" />
                    <span>{pillar}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedSkill && (
        <SkillDialog
          category={selectedSkill.category}
          skill={selectedSkill.skill}
          onClose={handleDialogClose}
        />
      )}
    </section>
  );
};
