import React, { useState } from 'react';
import { ProjectCard } from './ProjectCard';
import { CompactProjectCard } from './CompactProjectCard';
import { ProjectImageLightbox } from './ProjectImageLightbox';
import ecoshareImage from '../assets/images/ecoshare.webp';
import itchekImage from '../assets/images/itchek.webp';
import physiologicalSignalsImage from '../assets/images/physiological-signals.webp';
import wegestuImage from '../assets/images/wegestu.webp';
import healthcareImage from '../assets/images/healthcare-app.webp';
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
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  url?: string;
  playStoreUrl?: string;
  appStoreUrl?: string;
  metrics: string;
  techStack: string[];
}

const PROJECTS_DATA: Project[] = [
  {
    "id": "stayorb",
    "url": "https://stayorb.com",
    "playStoreUrl": STAYORB_LINKS.googlePlay,
    "appStoreUrl": STAYORB_LINKS.appStore,
    "title": "StayOrb",
    "category": "AI Assistant & Property Management",
    "platform": "React Native · iOS & Android",
    "year": "Aug 2026 – Present",
    "description": "AI-powered property-management app for iOS and Android that I lead for a Montreal-based startup.",
    "highlights": [
      "Streaming AI assistant with voice input, WebRTC calls, and file and photo understanding, with answers that act through charts and confirmation cards",
      "Cleaning jobs with before-and-after photos, dispatch planning, and a booking calendar in one app",
      "Offline-first app with native Swift and Kotlin widgets, Live Activities in the Dynamic Island, and an Android Quick Settings tile",
      "Launched on the App Store and Google Play in under five months, backed by 375 test files in CI and end-to-end tests"
    ],
    "image": stayorbImage,
    "imageAlt": "Two StayOrb screens on either side of the logo: a guest inbox with unread messages, and the AI assistant answering an occupancy question with a bar chart",
    "imageWidth": 2400,
    "imageHeight": 1029,
    "metrics": "100+ screens · 6 languages",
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
    "category": "School Transport & Ride Sharing",
    "platform": "Android · iOS",
    "year": "Jan 2024 – Jul 2024",
    "description": "Ride-sharing platform that optimizes school transport.",
    "highlights": [
      "Real-time route tracking on Google Maps",
      "QR validation and in-app chat",
      "Subscription payments to support retention and monetization"
    ],
    "image": ecoshareImage,
    "imageAlt": "Three Ecoshare screens: the welcome screen, a ride-planning calendar, and a map with school and distance filters for finding a driver",
    "imageWidth": 2404,
    "imageHeight": 1400,
    "metrics": "Live route tracking",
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
    "category": "Health & Image Processing",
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
    "metrics": "Real-time rPPG",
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
    "category": "Recruitment & Professional Networking",
    "platform": "Android · Kotlin",
    "year": "Jul 2023 – Dec 2023",
    "description": "LinkedIn-style recruitment app where users create profiles, search for jobs, and connect with employers.",
    "highlights": [
      "Real-time chat",
      "Job search with filters",
      "Push notifications to improve engagement and retention"
    ],
    "image": wegestuImage,
    "imageAlt": "Four Wegestu screens: a home feed of popular jobs, a list of archived jobs, application filters, and a monthly timesheet calendar",
    "imageWidth": 1774,
    "imageHeight": 887,
    "metrics": "Real-time chat",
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
    "category": "Professional Services Marketplace",
    "platform": "Android · iOS",
    "year": "Jan 2023 – Jul 2023",
    "description": "Service marketplace connecting users with verified professionals across multiple fields.",
    "highlights": [
      "20% fewer app crashes through Firebase monitoring",
      "Stripe payments and Google Maps location services",
      "Real-time Socket.IO alerts on a scalable backend communication layer"
    ],
    "image": itchekImage,
    "imageAlt": "Four ITCHEK screens: choosing a plumber on a map, accepting a job request, ordering and paying for a service, and a professional's weekly income chart",
    "imageWidth": 2402,
    "imageHeight": 1242,
    "metrics": "20% fewer crashes",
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
    "category": "Patient & Clinic Services",
    "platform": "Android · Kotlin",
    "year": "Apr 2022 – Dec 2022",
    "description": "Patient–clinic app for browsing services, booking appointments, and managing digital health records.",
    "highlights": [
      "Secure report and e-prescription exchange with role-based access",
      "GDPR-compliant data handling",
      "Subscription plans, plus notifications for patient follow-ups and reminders"
    ],
    "image": healthcareImage,
    "imageAlt": "Three Healthcare App screens: a home dashboard with upcoming appointments, a doctor search with available dates, and a medical record with documents",
    "imageWidth": 1536,
    "imageHeight": 1024,
    "metrics": "Digital health records",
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

/** The first projects get full-size cards; the older ones after them get compact cards. */
const FEATURED_COUNT = 3;

export const Projects: React.FC = () => {
  const [expandedProject, setExpandedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-24 sm:py-32 px-5 sm:px-8 md:px-12 max-w-7xl mx-auto border-b border-white/10">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
        <div>
          <div className="text-xs uppercase tracking-[0.25em] text-white/60 font-mono mb-3">
            01 · Mobile Engineering & Applications
          </div>
          <h2 className="text-3xl sm:text-5xl font-medium tracking-tight max-w-2xl text-balance">
            Selected work.
          </h2>
        </div>
        <p className="text-sm text-white/60 max-w-sm">
          Six production apps built at StayOrb and ITGate Group · 2022 – Present
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 gap-10 sm:gap-14 lg:gap-16">
        {PROJECTS_DATA.slice(0, FEATURED_COUNT).map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onExpandImage={setExpandedProject}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-10 sm:mt-14 lg:mt-16">
        {PROJECTS_DATA.slice(FEATURED_COUNT).map((project) => (
          <CompactProjectCard key={project.id} project={project} onExpandImage={setExpandedProject} />
        ))}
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
