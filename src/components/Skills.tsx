import React, { useState } from 'react';
import { flushSync } from 'react-dom';
import { SkillDialog } from './SkillDialog';

export interface SkillItem {
  name: string;
  /** Short line for the card; the dialog shows the longer `highlight`. */
  summary: string;
  /** Projects on this page that used the skill. */
  usedIn: string[];
  highlight: string;
  ecosystem: string[];
}

interface SkillCategory {
  id: string;
  title: string;
  skills: SkillItem[];
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'mobile-dev',
    title: 'Mobile Development',
    skills: [
      {
        name: 'Android SDK & Jetpack Compose',
        summary: 'Declarative UI, custom layouts, Coroutines, and StateFlow.',
        usedIn: ['Ecoshare', 'Wegestu'],
        highlight: 'Declarative UI, StateFlow, Coroutines, Custom Layouts, Lifecycle Management & Modern UI Patterns',
        ecosystem: ['Jetpack Compose', 'Android SDK', 'StateFlow', 'Coroutines', 'Material 3'],
      },
      {
        name: 'CameraX & OpenCV Image Processing',
        summary: 'Vital signs from facial video, with FFT filtering and interpolation.',
        usedIn: ['Physiological Signals'],
        highlight: 'Real-time rPPG physiological signal extraction (heart rate, SpO₂, BP), FFT signal filtering, frame interpolation',
        ecosystem: ['CameraX', 'OpenCV', 'FFT Signal Processing', 'Threads & Filters', 'On-Device Processing'],
      },
      {
        name: 'Google Maps API & Location Engine',
        summary: 'Live route tracking, geofencing, navigation, and marker clustering.',
        usedIn: ['Ecoshare', 'ITCHEK'],
        highlight: 'Real-time GPS route tracking, geofencing, turn-by-turn navigation, and interactive marker clustering',
        ecosystem: ['Google Maps API', 'Location Services', 'Real-Time Tracking', 'Route Optimization'],
      },
      {
        name: 'React Native & Expo',
        summary: '100+ offline-first screens in six languages, with iPad layouts.',
        usedIn: ['StayOrb'],
        highlight: 'Lead developer of a production Expo / React Native app: 100+ offline-first screens, iPad layouts, six languages, strict TypeScript with TanStack Query, Zustand, and Zod',
        ecosystem: ['Expo', 'React Native', 'TanStack Query', 'Zustand', 'Zod'],
      },
      {
        name: 'Native Modules & IoT (Swift, Kotlin, Bluetooth)',
        summary: 'Widgets, Live Activities, and Bluetooth links to Raspberry Pi.',
        usedIn: ['StayOrb', 'Physiological Signals'],
        highlight: 'Swift and Kotlin modules for home widgets, Live Activities, share extension, Handoff, and Control Center; Bluetooth sockets communication with Raspberry Pi devices',
        ecosystem: ['Swift', 'Kotlin', 'Live Activities', 'Home Widgets', 'Bluetooth / Raspberry Pi'],
      },
    ],
  },
  {
    id: 'languages-arch',
    title: 'Languages & Architecture',
    skills: [
      {
        name: 'Kotlin & Java',
        summary: 'Coroutines, Flow, and sealed classes, on a strong Java foundation.',
        usedIn: ['All six apps (Kotlin)'],
        highlight: 'Modern Kotlin idioms, Coroutines, Flow, StateFlow, Sealed Classes, and Type-Safe Builders, on a strong Java foundation: OOP, concurrency primitives, and Android framework internals',
        ecosystem: ['Coroutines', 'StateFlow', 'Kotlin DSL', 'Java OOP', 'Multi-Threading'],
      },
      {
        name: 'Clean Architecture (MVVM)',
        summary: 'Repositories, use cases, and separate domain and presentation layers.',
        usedIn: ['Ecoshare', 'Wegestu', 'ITCHEK', 'Healthcare App'],
        highlight: 'Strict separation of concerns, Repository Pattern, UseCases/Interactors, decoupled Domain & Presentation layers',
        ecosystem: ['MVVM Pattern', 'Repository Pattern', 'Use Cases', 'Unidirectional Data Flow'],
      },
      {
        name: 'TypeScript & JavaScript',
        summary: 'Strict TypeScript with React 19 and Zod validation.',
        usedIn: ['StayOrb'],
        highlight: 'Strict TypeScript across a production React Native codebase with React 19, Zod schema validation, and modern ES6+ asynchronous patterns',
        ecosystem: ['TypeScript (strict)', 'React 19', 'Zod Schemas', 'ES6+', 'Async Patterns'],
      },
    ],
  },
  {
    id: 'networking-apis',
    title: 'Networking, AI & APIs',
    skills: [
      {
        name: 'AI Assistant & Voice Integration',
        summary: 'Streaming chat, Whisper voice input, and WebRTC calls (Vapi + Daily).',
        usedIn: ['StayOrb'],
        highlight: 'Streaming SSE chat with reply recovery, Whisper voice input, WebRTC assistant calls (Vapi + Daily), and answers that act through charts, deep links, and tap-to-confirm cards',
        ecosystem: ['SSE Streaming', 'Whisper Voice', 'WebRTC (Vapi + Daily)', 'LLM Tool Use', 'Deep Links'],
      },
      {
        name: 'Socket.IO Real-Time Engine',
        summary: 'In-app chat, dispatch alerts, and live GPS streaming.',
        usedIn: ['Ecoshare', 'Physiological Signals', 'Wegestu', 'ITCHEK'],
        highlight: 'Bidirectional events, live in-app messaging, real-time dispatch alerts, and live GPS coordinate streaming',
        ecosystem: ['Socket.IO Client', 'Real-Time Events', 'WebSocket Protocol', 'Instant Chat & Alerts'],
      },
      {
        name: 'Retrofit & RESTful APIs',
        summary: 'Type-safe requests, OkHttp interceptors, and error handling.',
        usedIn: ['Ecoshare', 'Physiological Signals', 'Wegestu', 'Healthcare App'],
        highlight: 'Type-safe HTTP requests, OkHttp interceptors, error handling, JSON serialization, and dynamic headers',
        ecosystem: ['Retrofit 2', 'OkHttp Interceptors', 'RESTful Endpoints', 'JSON Parsers'],
      },
      {
        name: 'Firebase Suite (Auth, Firestore, FCM, Crashlytics)',
        summary: 'Sign-in, real-time database, push notifications, and crash monitoring.',
        usedIn: ['Ecoshare', 'Wegestu', 'ITCHEK', 'Healthcare App'],
        highlight: 'User authentication, real-time Firestore database, targeted push notifications with FCM, and 99%+ crash monitoring',
        ecosystem: ['Firebase Auth', 'Cloud Firestore', 'Firebase Cloud Messaging (FCM)', 'Crashlytics Monitoring'],
      },
      {
        name: 'Auth & Mobile Security',
        summary: 'OAuth2/JWT, Face ID, two-factor sign-in, and role-based access.',
        usedIn: ['StayOrb', 'Healthcare App'],
        highlight: 'OAuth2/JWT token lifecycles with refreshing interceptors, Face ID step-up, two-factor sign-in, SecureStore encrypted storage, role-based access control, and GDPR compliance',
        ecosystem: ['OAuth2 / JWT', 'Face ID Step-Up', 'Two-Factor Auth', 'SecureStore', 'RBAC'],
      },
    ],
  },
  {
    id: 'payments-storage',
    title: 'Payments, Quality & Delivery',
    skills: [
      {
        name: 'Payments (Stripe, PayPal, Konnect)',
        summary: 'Card payments, subscriptions, and webhook verification.',
        usedIn: ['ITCHEK (Stripe)', 'Ecoshare (Konnect)'],
        highlight: 'Stripe: credit card tokenization, PaymentIntents, secure client-side element checkout, and webhook verification. PayPal and Konnect: one-touch PayPal checkout with subscription agreements and multi-currency handling, plus Konnect regional payment integration with webhook transaction verification.',
        ecosystem: ['Stripe SDK', 'PaymentIntents', 'Card Processing', 'PCI Compliance', 'PayPal SDK', 'Konnect Gateway', 'Recurring Billing', 'Webhooks'],
      },
      {
        name: 'Room Database & Offline Persistence',
        summary: 'Reactive queries, migrations, and offline sync.',
        usedIn: ['Ecoshare', 'Physiological Signals', 'Wegestu', 'Healthcare App'],
        highlight: 'SQLite object mapping, DAOs, reactive Flow queries, database migrations, and offline cache synchronization',
        ecosystem: ['Room ORM', 'SQLite DAOs', 'Flow Queries', 'Schema Migrations', 'Offline Sync'],
      },
      {
        name: 'Testing & CI/CD',
        summary: '375 test files, Maestro end-to-end flows, and GitHub Actions.',
        usedIn: ['StayOrb'],
        highlight: '375 Jest/RNTL test files, Maestro end-to-end flows, Firebase Test Lab device runs, GitHub Actions CI with secret scanning, Crashlytics monitoring, and k6 load testing',
        ecosystem: ['Jest / RNTL', 'Maestro', 'Firebase Test Lab', 'GitHub Actions', 'k6 Load Testing'],
      },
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
            02 · Skills
          </div>
          <h2 className="text-3xl sm:text-5xl font-medium tracking-tight max-w-2xl text-balance">
            What I work with, and where I've used it.
          </h2>
        </div>
        <p className="text-sm text-white/60 max-w-sm">Select a skill for more detail.</p>
      </div>

      {/* Two columns of cards, so categories with few skills don't leave empty space */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
        {[SKILL_CATEGORIES.slice(0, 2), SKILL_CATEGORIES.slice(2)].map((column) => (
          <div key={column[0].id} className="flex flex-col gap-6 sm:gap-8">
            {column.map((cat) => (
              <div key={cat.id} className="rounded-2xl card-pop p-6 sm:p-8 last:grow">
                <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-white mb-5">
                  {cat.title}
                </h3>
                <div className="space-y-2 md:space-y-3">
                  {cat.skills.map((skill) => (
                    <button
                      key={skill.name}
                      type="button"
                      aria-haspopup="dialog"
                      onClick={() => setSelectedSkill({ category: cat.title, skill })}
                      className="block w-full min-h-11 text-left px-3.5 py-3 rounded-xl bg-black/40 border border-white/5 hover:border-white/20 transition-all cursor-pointer group/skill focus-visible:outline-2 focus-visible:outline-indigo-300"
                    >
                      <span className="flex items-center justify-between gap-3">
                        <span className="text-sm sm:text-base font-medium text-white group-hover/skill:text-emerald-300 transition-colors">
                          {skill.name}
                        </span>
                        <svg
                          className="w-3 h-3 shrink-0 text-white/50 group-hover/skill:text-white/80 transition-colors"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          aria-hidden="true"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                        </svg>
                      </span>
                      <span className="hidden md:block text-sm text-white/70 leading-relaxed mt-0.5">
                        {skill.summary}
                      </span>
                      <span className="block text-xs text-white/60 leading-relaxed mt-0.5 md:mt-1">
                        Used in <span className="text-emerald-300/90">{skill.usedIn.join(', ')}</span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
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
