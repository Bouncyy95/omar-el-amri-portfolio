import React from 'react';

export interface SkillItem {
  name: string;
  summary: string;
  /** Projects on this page that used the skill. */
  usedIn: string[];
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
        summary: 'Compose screens backed by ViewModels, StateFlow and Coroutines.',
        usedIn: ['Ecoshare', 'Wegestu'],
      },
      {
        name: 'CameraX & OpenCV',
        summary: 'Heart rate, SpO₂ and blood pressure estimated from facial video.',
        usedIn: ['Physiological Signals'],
      },
      {
        name: 'Google Maps & location services',
        summary: 'Live route tracking, geofencing, navigation, and marker clustering.',
        usedIn: ['Ecoshare', 'ITCHEK'],
      },
      {
        name: 'React Native & Expo',
        summary: '100+ offline-first screens in six languages, with iPad layouts.',
        usedIn: ['StayOrb'],
      },
      {
        name: 'Native modules: Swift, Kotlin & Bluetooth',
        summary: 'Widgets, Live Activities, and Bluetooth links to Raspberry Pi.',
        usedIn: ['StayOrb', 'Physiological Signals'],
      },
    ],
  },
  {
    id: 'languages-arch',
    title: 'Languages & Architecture',
    skills: [
      {
        name: 'Kotlin & Java',
        summary: 'Kotlin with Coroutines, Flow and sealed classes; Java as well.',
        usedIn: ['All six apps (Kotlin)'],
      },
      {
        name: 'Clean Architecture (MVVM)',
        summary: 'Repositories, use cases, and separate domain and presentation layers.',
        usedIn: ['Ecoshare', 'Physiological Signals', 'Wegestu', 'ITCHEK', 'Healthcare App'],
      },
      {
        name: 'TypeScript & JavaScript',
        summary: 'Strict TypeScript with React 19 and Zod validation.',
        usedIn: ['StayOrb'],
      },
    ],
  },
  {
    id: 'networking-apis',
    title: 'Networking, AI & APIs',
    skills: [
      {
        name: 'AI assistant & voice',
        summary: 'Streaming chat, Whisper voice input, and WebRTC calls (Vapi + Daily).',
        usedIn: ['StayOrb'],
      },
      {
        name: 'Socket.IO',
        summary: 'In-app chat, dispatch alerts, and live GPS streaming.',
        usedIn: ['Ecoshare', 'Physiological Signals', 'Wegestu', 'ITCHEK'],
      },
      {
        name: 'Retrofit & REST APIs',
        summary: 'Type-safe requests, OkHttp interceptors, and error handling.',
        usedIn: ['Ecoshare', 'Physiological Signals', 'Wegestu', 'Healthcare App'],
      },
      {
        name: 'Firebase (Auth, Firestore, FCM, Crashlytics)',
        summary: 'Sign-in, real-time database, push notifications, and crash monitoring.',
        usedIn: ['Ecoshare', 'Wegestu', 'ITCHEK', 'Healthcare App'],
      },
      {
        name: 'Authentication & security',
        summary: 'OAuth2/JWT, Face ID, two-factor sign-in, and role-based access.',
        usedIn: ['StayOrb', 'Healthcare App'],
      },
    ],
  },
  {
    id: 'payments-storage',
    title: 'Payments, Storage & Testing',
    skills: [
      {
        name: 'Payments (Stripe, PayPal, Konnect)',
        summary: 'Card payments, subscriptions, and webhook verification.',
        usedIn: ['ITCHEK (Stripe)', 'Ecoshare (Konnect)'],
      },
      {
        name: 'Room & offline storage',
        summary: 'Reactive queries, migrations, and offline sync.',
        usedIn: ['Ecoshare', 'Physiological Signals', 'Wegestu', 'Healthcare App'],
      },
      {
        name: 'Testing & CI/CD',
        summary: 'Jest and React Native Testing Library, Maestro end-to-end flows, GitHub Actions.',
        usedIn: ['StayOrb'],
      },
    ],
  },
];

export const Skills: React.FC = () => (
  <section id="skills" className="mx-auto max-w-7xl border-b border-white/10 px-5 py-24 sm:px-8 sm:py-32 md:px-12">
    <div className="mb-12 sm:mb-16">
      <p className="mb-3 text-sm text-white/60">Skills</p>
      <h2 className="max-w-2xl text-balance text-3xl font-medium tracking-tight sm:text-5xl">
        What I work with, and where I've used it.
      </h2>
    </div>

    {/* Two columns, so categories with few skills don't leave empty space */}
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-x-16">
      {[SKILL_CATEGORIES.slice(0, 2), SKILL_CATEGORIES.slice(2)].map((column) => (
        <div key={column[0].id} className="flex flex-col gap-12">
          {column.map((cat) => (
            <div key={cat.id}>
              <h3 className="mb-3 text-lg font-medium text-white sm:text-xl">{cat.title}</h3>
              <ul className="border-t border-white/10">
                {cat.skills.map((skill) => (
                  <li key={skill.name} className="border-b border-white/10 py-3.5 sm:py-4">
                    <p className="text-sm font-medium text-white sm:text-base">{skill.name}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-white/70">{skill.summary}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-white/60">
                      Used in <span className="text-emerald-300/90">{skill.usedIn.join(', ')}</span>
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ))}
    </div>
  </section>
);
