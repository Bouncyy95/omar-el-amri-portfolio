import React, { useState } from 'react';
import { createPortal } from 'react-dom';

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
        name: 'Kotlin',
        level: 'Expert',
        experience: 'Core Language',
        highlight: 'Modern idioms, Coroutines, Flow, StateFlow, Sealed Classes, Type-Safe Builders & Extensions',
        ecosystem: ['Coroutines', 'StateFlow', 'Kotlin DSL', 'Functional Idioms', 'Asynchronous Pipelines'],
      },
      {
        name: 'Clean Architecture (MVVM)',
        level: 'Expert',
        experience: 'Production Methodology',
        highlight: 'Strict separation of concerns, Repository Pattern, UseCases/Interactors, decoupled Domain & Presentation layers',
        ecosystem: ['MVVM Pattern', 'Repository Pattern', 'Use Cases', 'Unidirectional Data Flow'],
      },
      {
        name: 'Java',
        level: 'Advanced',
        experience: 'Native Android',
        highlight: 'Object-oriented architecture, concurrency primitives, Android framework internals, multi-threading',
        ecosystem: ['Java OOP', 'Android Runtime', 'Multi-Threading', 'Collections Framework'],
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

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="skills" className="py-24 sm:py-32 px-5 sm:px-8 md:px-12 max-w-7xl mx-auto border-b border-white/10">
      {/* SECTION HEADER */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
        <div>
          <div className="text-xs uppercase tracking-[0.25em] text-white/50 font-mono mb-3">
            02 · Technical Proficiencies & Core Competencies
          </div>
          <h2 className="text-3xl sm:text-5xl font-medium tracking-tight max-w-3xl text-balance">
            Mobile engineering depth across Android, React Native, AI integration, and real-time systems.
          </h2>
        </div>
        <p className="text-sm text-white/50 max-w-sm">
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
              <div className="flex items-start justify-between mb-5">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono text-white/40 uppercase tracking-widest mb-1.5">
                    <span>{cat.number}</span>
                    <span aria-hidden="true">·</span>
                    <span>{cat.subtitle}</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-white flex items-center gap-3">
                    {cat.title}
                  </h3>
                </div>
                <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-white/80 shrink-0">
                  {cat.leadTech}
                </span>
              </div>

              {/* Category Narrative Summary */}
              <p className="text-sm text-white/60 leading-relaxed mb-7 pb-6 border-b border-white/10">
                {cat.summary}
              </p>

              {/* Individual Skill Items within Category */}
              <div className="space-y-4 mb-8">
                <div className="text-xs font-mono uppercase tracking-wider text-white/40 flex items-center justify-between">
                  <span>Core Proficiencies from CV</span>
                  <span>Category Status</span>
                </div>

                {cat.skills.map((skill) => (
                  <div
                    key={skill.name}
                    onClick={() => setSelectedSkill({ category: cat.title, skill })}
                    className="p-3.5 rounded-xl bg-black/40 border border-white/5 hover:border-white/20 transition-all cursor-pointer group/skill"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <div className="text-sm font-medium text-white group-hover/skill:text-emerald-300 transition-colors flex items-center gap-2">
                        <span>{skill.name}</span>
                        <svg
                          className="w-3 h-3 text-white/30 group-hover/skill:text-white/80 transition-colors inline-block"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                      <div className="text-xs font-mono text-white/60 text-right">
                        <span>{skill.level}</span>
                      </div>
                    </div>

                    <p className="text-xs text-white/50 leading-relaxed mb-2.5">
                      {skill.highlight}
                    </p>

                    {/* Unboxed Ecosystem / Framework Markers */}
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-mono text-white/40">
                      {skill.ecosystem.map((item, idx) => (
                        <React.Fragment key={item}>
                          <span className="hover:text-white/80 transition-colors">{item}</span>
                          {idx < skill.ecosystem.length - 1 && (
                            <span className="text-white/20" aria-hidden="true">
                              ·
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Architectural Pillars Footer */}
            <div className="pt-6 border-t border-white/10">
              <div className="text-xs font-mono uppercase tracking-widest text-white/40 mb-3">
                Key Production Technologies & Standards
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono text-white/70">
                {cat.architecturalPillars.map((pillar) => (
                  <div key={pillar} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
                    <span>{pillar}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL / DETAIL DRAWER POPUP FOR SPECIFIC SKILL (portaled to body so it centers on the viewport) */}
      {selectedSkill && createPortal(
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          onClick={() => setSelectedSkill(null)}
        >
          <div
            className="relative w-full max-w-xl max-h-[85vh] overflow-y-auto rounded-2xl bg-zinc-950 border border-white/20 p-6 sm:p-8 shadow-2xl text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="text-xs font-mono uppercase tracking-widest text-white/40 mb-1">
                  {selectedSkill.category}
                </div>
                <h3 className="text-2xl font-medium tracking-tight">
                  {selectedSkill.skill.name}
                </h3>
              </div>
              <button
                onClick={() => setSelectedSkill(null)}
                className="w-8 h-8 rounded-full border border-white/20 hover:border-white/50 flex items-center justify-center text-white/60 hover:text-white transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 py-4 my-4 border-y border-white/10 text-xs font-mono">
              <div>
                <span className="text-white/40 block mb-1">Proficiency Level</span>
                <span className="text-white font-medium">{selectedSkill.skill.level}</span>
              </div>
              <div>
                <span className="text-white/40 block mb-1">Domain Focus</span>
                <span className="text-white font-medium">{selectedSkill.skill.experience}</span>
              </div>
            </div>

            <div className="mb-6">
              <span className="text-xs font-mono uppercase tracking-wider text-white/40 block mb-2">
                CV Experience & Application
              </span>
              <p className="text-sm text-white/80 leading-relaxed">
                {selectedSkill.skill.highlight}
              </p>
            </div>

            <div className="mb-6">
              <span className="text-xs font-mono uppercase tracking-wider text-white/40 block mb-2">
                Technologies & Modules
              </span>
              <div className="flex flex-wrap gap-2">
                {selectedSkill.skill.ecosystem.map((eco) => (
                  <span
                    key={eco}
                    className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-xs font-mono text-white/80"
                  >
                    {eco}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
              <button
                onClick={() => setSelectedSkill(null)}
                className="px-4 py-2 rounded-full border border-white/20 text-xs font-medium hover:border-white/40 transition-colors cursor-pointer"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setSelectedSkill(null);
                  scrollToContact();
                }}
                className="px-5 py-2 rounded-full bg-white text-black text-xs font-medium hover:bg-white/90 transition-colors cursor-pointer"
              >
                Get in touch
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </section>
  );
};
