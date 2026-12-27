import React, { useState } from 'react';
import { ProjectCard } from './ProjectCard';
import { CompactProjectCard } from './CompactProjectCard';
import { ProjectImageLightbox } from './ProjectImageLightbox';
import ecoshareImage from '../assets/images/ecoshare.webp';
import itchekImage from '../assets/images/itchek.webp';
import physiologicalSignalsImage from '../assets/images/physiological-signals.webp';
import wegestuImage from '../assets/images/wegestu.webp';
import healthcareImage from '../assets/images/healthcare-app.webp';
import wegestuSmall from '../assets/images/wegestu-1200.webp';
import itchekSmall from '../assets/images/itchek-1200.webp';
import healthcareSmall from '../assets/images/healthcare-app-1200.webp';
import stayorbImage from '../assets/images/stayorb.webp';
import { STAYORB_LINKS } from '../data/portfolioData';

export interface Project {
  id: string;
  title: string;
  category: string;
  platform: string;
  year: string;
  description: string;
  highlights: string[];
  image: string;
  /** 1200px-wide copy for the compact cards, which never show the picture larger than that. */
  imageSmall?: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  url?: string;
  playStoreUrl?: string;
  appStoreUrl?: string;
  techStack: string[];
}

const PROJECTS_DATA: Project[] = [
  {
    "id": "stayorb",
    "url": "https://stayorb.com",
    "playStoreUrl": STAYORB_LINKS.googlePlay,
    "appStoreUrl": STAYORB_LINKS.appStore,
    "title": "StayOrb",
    "category": "Property management with an AI assistant",
    "platform": "React Native · iOS & Android",
    "year": "Aug 2026 – Present",
    "description": "AI-powered property-management app for iOS and Android that I lead for a Montreal startup: 100+ screens in six languages, including German.",
    "highlights": [
      "Streaming AI assistant with voice input, WebRTC calls, and file and photo understanding, with answers that act through charts and confirmation cards",
      "Cleaning jobs with before-and-after photos, dispatch planning, and a booking calendar",
      "Offline-first app with native Swift and Kotlin widgets, Live Activities in the Dynamic Island, and an Android Quick Settings tile",
      "Launched on the App Store and Google Play in under five months, with Jest unit tests and Maestro end-to-end flows running in GitHub Actions"
    ],
    "image": stayorbImage,
    "imageAlt": "Two StayOrb screens on either side of the logo: a guest inbox with unread messages, and the AI assistant answering an occupancy question with a bar chart",
    "imageWidth": 2400,
    "imageHeight": 1029,
    "techStack": [
      "Expo",
      "React Native",
      "TypeScript",
      "React 19",
      "TanStack Query",
      "Zustand",
      "Zod",
      "Swift",
      "Kotlin",
      "WebRTC",
      "SSE",
      "Jest",
      "Maestro",
      "GitHub Actions"
    ]
  },
  {
    "id": "ecoshare",
    "url": "https://myecoshare.com",
    "playStoreUrl": "https://play.google.com/store/apps/details?id=com.ecoshare",
    "title": "Ecoshare",
    "category": "Ride sharing for school transport",
    "platform": "Android · iOS",
    "year": "Jan 2024 – Jul 2024",
    "description": "Ride-sharing app for school transport: parents find a driver and follow the ride live.",
    "highlights": [
      "Real-time route tracking on Google Maps",
      "QR validation and in-app chat",
      "Subscription payments through Konnect"
    ],
    "image": ecoshareImage,
    "imageAlt": "Three Ecoshare screens: the welcome screen, a ride-planning calendar, and a map with school and distance filters for finding a driver",
    "imageWidth": 2404,
    "imageHeight": 1400,
    "techStack": [
      "Kotlin",
      "MVVM",
      "Jetpack Compose",
      "Room",
      "Retrofit",
      "Firebase",
      "Konnect",
      "Socket.IO"
    ]
  },
  {
    "id": "physiological-signals",
    "title": "Physiological Signals App",
    "category": "Health tech: vital signs from video",
    "platform": "Android · Kotlin",
    "year": "Aug 2024 – Sep 2025",
    "description": "Real-time rPPG app that estimates heart rate, SpO₂, and blood pressure from facial video.",
    "highlights": [
      "Signal processing with CameraX, including FFT, filtering, and interpolation",
      "On-device processing with server-side aggregation",
      "Bluetooth link to Raspberry Pi devices for Wi-Fi setup, app updates, and camera images"
    ],
    "image": physiologicalSignalsImage,
    "imageAlt": "Three Physiological Signals screens: live vital signs with waveform charts, camera settings around a face preview, and a recording session with signal quality readings",
    "imageWidth": 1774,
    "imageHeight": 887,
    "techStack": [
      "Kotlin",
      "OpenCV",
      "CameraX",
      "Socket.IO",
      "Threads",
      "Bluetooth Sockets",
      "Retrofit",
      "Room",
      "Raspberry Pi"
    ]
  },
  {
    "id": "wegestu",
    "title": "Wegestu",
    "category": "Job search and recruiting",
    "platform": "Android · Kotlin",
    "year": "Jul 2023 – Dec 2023",
    "description": "LinkedIn-style recruitment app where users create profiles, search for jobs, and connect with employers.",
    "highlights": [
      "Real-time chat",
      "Job search with filters",
      "Push notifications through Firebase"
    ],
    "image": wegestuImage,
    "imageSmall": wegestuSmall,
    "imageAlt": "Four Wegestu screens: a home feed of popular jobs, a list of archived jobs, application filters, and a monthly timesheet calendar",
    "imageWidth": 1774,
    "imageHeight": 887,
    "techStack": [
      "Kotlin",
      "MVVM",
      "Jetpack Compose",
      "Retrofit",
      "Room",
      "Firebase",
      "Socket.IO"
    ]
  },
  {
    "id": "itchek",
    "playStoreUrl": "https://play.google.com/store/apps/details?id=com.itchek",
    "title": "ITCHEK",
    "category": "Marketplace for hiring local professionals",
    "platform": "Android · iOS",
    "year": "Jan 2023 – Jul 2023",
    "description": "Marketplace for finding and paying verified professionals nearby.",
    "highlights": [
      "Cut app crashes by 90% after adding Firebase Crashlytics monitoring and fixing the top reported crashes",
      "Stripe payments and Google Maps location services",
      "Real-time alerts over Socket.IO"
    ],
    "image": itchekImage,
    "imageSmall": itchekSmall,
    "imageAlt": "Four ITCHEK screens: choosing a plumber on a map, accepting a job request, ordering and paying for a service, and a professional's weekly income chart",
    "imageWidth": 2402,
    "imageHeight": 1242,
    "techStack": [
      "Kotlin",
      "MVVM",
      "Google Maps API",
      "Stripe",
      "Socket.IO",
      "Firebase"
    ]
  },
  {
    "id": "healthcare-app",
    "title": "Healthcare App",
    "category": "Appointments and health records",
    "platform": "Android · Kotlin",
    "year": "Apr 2022 – Dec 2022",
    "description": "App for patients to browse a clinic's services, book appointments, and keep their health records.",
    "highlights": [
      "Secure report and e-prescription exchange with role-based access",
      "GDPR-compliant data handling",
      "Subscription plans and reminder notifications for follow-ups"
    ],
    "image": healthcareImage,
    "imageSmall": healthcareSmall,
    "imageAlt": "Three Healthcare App screens: a home dashboard with upcoming appointments, a doctor search with available dates, and a medical record with documents",
    "imageWidth": 1536,
    "imageHeight": 1024,
    "techStack": [
      "Kotlin",
      "MVVM",
      "Room",
      "Retrofit",
      "Firebase Auth",
      "FCM",
      "PDF Viewer",
      "REST APIs",
      "OAuth2/JWT"
    ]
  }
];

/** The first projects in PROJECTS_DATA get full-size cards; the older ones get compact cards. */
const FEATURED_COUNT = 3;

/** Work history, newest first. Dates and roles match the CV in resume/content.mjs. */
const EMPLOYERS = [
  {
    name: 'StayOrb',
    role: 'Lead developer',
    place: 'Montreal, remote',
    period: 'Aug 2026 – present',
    projectIds: ['stayorb'],
  },
  {
    name: 'ITGate Group',
    role: 'Mobile application developer',
    place: 'Sousse, Tunisia',
    period: 'Apr 2022 – Sep 2025',
    projectIds: ['ecoshare', 'physiological-signals', 'wegestu', 'itchek', 'healthcare-app'],
  },
];

export const Projects: React.FC = () => {
  const [expandedProject, setExpandedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="mx-auto max-w-7xl border-b border-white/10 px-5 py-24 sm:px-8 sm:py-32 md:px-12">
      <div className="mb-12 sm:mb-16">
        <p className="mb-3 text-sm text-white/60">Projects</p>
        <h2 className="max-w-2xl text-balance text-3xl font-medium tracking-tight sm:text-5xl">
          Six apps shipped since 2022, in Kotlin and React Native.
        </h2>
      </div>

      <div className="space-y-16 sm:space-y-20">
        {EMPLOYERS.map((employer) => {
          const projects = PROJECTS_DATA.filter((project) => employer.projectIds.includes(project.id));
          const featured = projects.filter((project) => PROJECTS_DATA.indexOf(project) < FEATURED_COUNT);
          const compact = projects.filter((project) => PROJECTS_DATA.indexOf(project) >= FEATURED_COUNT);

          return (
            <div key={employer.name}>
              <div className="mb-8 flex flex-col gap-1 border-t border-white/10 pt-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <h3 className="text-lg font-medium text-white sm:text-xl">
                  {employer.role} · {employer.name}
                </h3>
                <p className="font-mono text-sm text-white/60">
                  {employer.place} · {employer.period}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-10 sm:gap-14 lg:gap-16">
                {featured.map((project) => (
                  <ProjectCard key={project.id} project={project} onExpandImage={setExpandedProject} />
                ))}
              </div>

              {compact.length > 0 && (
                <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-14 lg:mt-16 lg:grid-cols-3">
                  {compact.map((project) => (
                    <CompactProjectCard key={project.id} project={project} onExpandImage={setExpandedProject} />
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {expandedProject && (
        <ProjectImageLightbox
          project={expandedProject}
          onClose={() => setExpandedProject(null)}
        />
      )}
    </section>
  );
};
