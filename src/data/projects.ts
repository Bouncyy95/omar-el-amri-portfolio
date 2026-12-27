import ecoshareCalendar from '../assets/screens/ecoshare-calendar.webp';
import ecoshareMap from '../assets/screens/ecoshare-map.webp';
import ecoshareWelcome from '../assets/screens/ecoshare-welcome.webp';
import healthcareDoctors from '../assets/screens/healthcare-doctors.webp';
import healthcareHome from '../assets/screens/healthcare-home.webp';
import healthcareRecord from '../assets/screens/healthcare-record.webp';
import itchekAccept from '../assets/screens/itchek-accept.webp';
import itchekChoose from '../assets/screens/itchek-choose.webp';
import itchekIncome from '../assets/screens/itchek-income.webp';
import itchekOrder from '../assets/screens/itchek-order.webp';
import signalsCamera from '../assets/screens/signals-camera.webp';
import signalsRecording from '../assets/screens/signals-recording.webp';
import signalsVitals from '../assets/screens/signals-vitals.webp';
import stayorbAssistant from '../assets/screens/stayorb-assistant.webp';
import stayorbAssistantSmall from '../assets/screens/stayorb-assistant-400.webp';
import stayorbCalendar from '../assets/screens/stayorb-calendar.webp';
import stayorbCalendarSmall from '../assets/screens/stayorb-calendar-400.webp';
import stayorbGuestChat from '../assets/screens/stayorb-guest-chat.webp';
import stayorbGuestChatSmall from '../assets/screens/stayorb-guest-chat-400.webp';
import stayorbInbox from '../assets/screens/stayorb-inbox.webp';
import stayorbInboxSmall from '../assets/screens/stayorb-inbox-400.webp';
import stayorbTickets from '../assets/screens/stayorb-tickets.webp';
import stayorbTicketsSmall from '../assets/screens/stayorb-tickets-400.webp';
import stayorbToday from '../assets/screens/stayorb-today.webp';
import stayorbTodaySmall from '../assets/screens/stayorb-today-400.webp';
import wegestuFilters from '../assets/screens/wegestu-filters.webp';
import wegestuHome from '../assets/screens/wegestu-home.webp';
import wegestuJobs from '../assets/screens/wegestu-jobs.webp';
import wegestuTimesheet from '../assets/screens/wegestu-timesheet.webp';
import { STAYORB_LINKS } from './portfolioData';

export interface AppScreen {
  src: string;
  /** 400px-wide copy, for screens that also exist at 720px. */
  srcSmall?: string;
  alt: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  platform: string;
  /** Left out when the project spans the whole job, whose heading already has the dates. */
  year?: string;
  description: string;
  highlights: string[];
  techStack: string[];
  websiteUrl?: string;
  playStoreUrl?: string;
  appStoreUrl?: string;
  screens: AppScreen[];
  /** Set for store artwork, which is shown as it is. Bare screenshots leave it out and get a phone frame. */
  poster?: { width: number; height: number; /** Join the posters into one continuous picture. */ seamless?: boolean };
  /** Taken from the app itself: `from` and `to` tint the card, `accent` colours small text and the dot in Skills. */
  colors: { from: string; to: string; accent: string; /** Background behind the screens, when it differs. */ stage?: string };
}

export const PROJECTS: Project[] = [
  {
    id: 'stayorb',
    title: 'StayOrb',
    category: 'Property management with an AI assistant',
    platform: 'iOS and Android, React Native',
    description:
      'The AI property-management app I lead for a Montreal startup. It has 100+ screens in six languages, including German.',
    highlights: [
      'AI assistant with streaming answers, voice input and WebRTC calls, which replies with charts and cards you can act on',
      'Booking calendar, dispatch planning, and cleaning jobs with before-and-after photos',
      'Works offline, with home-screen widgets and Live Activities written in Swift and Kotlin',
      'On the App Store and Google Play in under five months, tested with Jest and Maestro',
    ],
    techStack: [
      'Expo', 'React Native', 'TypeScript', 'React 19', 'TanStack Query', 'Zustand', 'Zod', 'Swift', 'Kotlin',
      'WebRTC', 'SSE', 'Jest', 'Maestro', 'GitHub Actions',
    ],
    websiteUrl: 'https://stayorb.com',
    playStoreUrl: STAYORB_LINKS.googlePlay,
    appStoreUrl: STAYORB_LINKS.appStore,
    screens: [
      {
        src: stayorbAssistant,
        srcSmall: stayorbAssistantSmall,
        alt: 'StayOrb AI assistant answering an occupancy question with a bar chart by property',
      },
      {
        src: stayorbGuestChat,
        srcSmall: stayorbGuestChatSmall,
        alt: 'StayOrb guest chat: the AI answers a guest and holds back a late checkout reply until the team approves it',
      },
      {
        src: stayorbCalendar,
        srcSmall: stayorbCalendarSmall,
        alt: 'StayOrb booking calendar with the stays of eight properties on one timeline',
      },
      {
        src: stayorbInbox,
        srcSmall: stayorbInboxSmall,
        alt: 'StayOrb guest inbox, with the two conversations that need a reply highlighted at the top',
      },
      {
        src: stayorbTickets,
        srcSmall: stayorbTicketsSmall,
        alt: 'StayOrb tickets list with open maintenance issues, such as a dishwasher leaking under the sink',
      },
      {
        src: stayorbToday,
        srcSmall: stayorbTodaySmall,
        alt: 'StayOrb today screen with arrivals, departures, guests waiting, open issues and a daily briefing',
      },
    ],
    colors: { from: '#5f1e2e', to: '#260d14', accent: '#f4a9b1' },
  },
  {
    id: 'ecoshare',
    title: 'Ecoshare',
    category: 'Ride sharing for school transport',
    platform: 'Android, iOS',
    year: 'Jan 2024 – Jul 2024',
    description: 'Parents find a driver for the school run and follow the ride live.',
    highlights: [
      'Real-time route tracking on Google Maps',
      'QR validation and in-app chat',
      'Subscription payments through Konnect',
    ],
    techStack: ['Kotlin', 'MVVM', 'Jetpack Compose', 'Room', 'Retrofit', 'Firebase', 'Konnect', 'Socket.IO'],
    websiteUrl: 'https://myecoshare.com',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.ecoshare',
    screens: [
      { src: ecoshareMap, alt: 'Ecoshare map with school, class and distance filters for finding a driver' },
      { src: ecoshareCalendar, alt: 'Ecoshare calendar for planning rides, with two events and a button to confirm the dates' },
      { src: ecoshareWelcome, alt: 'Ecoshare welcome screen inviting parents to join their school ride-sharing community' },
    ],
    poster: { width: 785, height: 1396 },
    colors: { from: '#0b3f76', to: '#06203c', accent: '#a9e58c' },
  },
  {
    id: 'physiological-signals',
    title: 'Physiological Signals',
    category: 'Health tech: vital signs from video',
    platform: 'Android, Kotlin',
    year: 'Aug 2024 – Sep 2025',
    description: 'Estimates heart rate, SpO₂ and blood pressure from a video of the face, in real time (rPPG).',
    highlights: [
      'Signal processing on CameraX frames, with FFT, filtering and interpolation',
      'On-device processing with server-side aggregation',
      'Bluetooth link to Raspberry Pi devices for Wi-Fi setup, app updates and camera images',
    ],
    techStack: [
      'Kotlin', 'OpenCV', 'CameraX', 'Socket.IO', 'Threads', 'Bluetooth sockets', 'Retrofit', 'Room', 'Raspberry Pi',
    ],
    screens: [
      { src: signalsVitals, alt: 'Physiological Signals app showing live heart rate, blood pressure and SpO₂ with waveform charts' },
      { src: signalsCamera, alt: 'Physiological Signals camera settings around a live preview of a face' },
      { src: signalsRecording, alt: 'Physiological Signals recording session with signal quality readings and a low-light warning' },
    ],
    colors: { from: '#0f4a52', to: '#08191d', accent: '#5fe0e6' },
  },
  {
    id: 'wegestu',
    title: 'Wegestu',
    category: 'Job search and recruiting',
    platform: 'Android, Kotlin',
    year: 'Jul 2023 – Dec 2023',
    description: 'LinkedIn-style app where people create a profile, search for jobs and connect with employers.',
    highlights: ['Real-time chat', 'Job search with filters', 'Push notifications through Firebase'],
    techStack: ['Kotlin', 'MVVM', 'Jetpack Compose', 'Retrofit', 'Room', 'Firebase', 'Socket.IO'],
    screens: [
      { src: wegestuHome, alt: 'Wegestu home feed with popular jobs and recent posts' },
      { src: wegestuFilters, alt: 'Wegestu application filters for experience, contract type and work mode' },
      { src: wegestuTimesheet, alt: 'Wegestu monthly timesheet calendar with daily totals' },
      { src: wegestuJobs, alt: 'Wegestu list of archived jobs, marked active or inactive' },
    ],
    colors: { from: '#175480', to: '#0e2c49', accent: '#7fd3f7' },
  },
  {
    id: 'itchek',
    title: 'ITCHEK',
    category: 'Marketplace for hiring local professionals',
    platform: 'Android, iOS',
    year: 'Jan 2023 – Jul 2023',
    description: 'Find a verified professional nearby, book the job and pay in the app.',
    highlights: [
      '90% fewer app crashes through Firebase monitoring',
      'Stripe payments and Google Maps location services',
      'Real-time alerts over Socket.IO',
    ],
    techStack: ['Kotlin', 'MVVM', 'Google Maps API', 'Stripe', 'Socket.IO', 'Firebase'],
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.itchek',
    screens: [
      { src: itchekChoose, alt: 'ITCHEK map with nearby professionals and a plumber selected' },
      { src: itchekAccept, alt: 'ITCHEK job request with the route, a countdown and an accept button' },
      { src: itchekOrder, alt: 'ITCHEK order screen with the service, the price and a choice of bank card or cash' },
      { src: itchekIncome, alt: "ITCHEK weekly income chart in the professional's view" },
    ],
    poster: { width: 564, height: 1230, seamless: true },
    colors: { from: '#295e33', to: '#15331c', accent: '#b4eaae', stage: '#e4fde0' },
  },
  {
    id: 'healthcare-app',
    title: 'Healthcare App',
    category: 'Appointments and health records',
    platform: 'Android, Kotlin',
    year: 'Apr 2022 – Dec 2022',
    description: "Patients browse a clinic's services, book appointments and keep their health records in one place.",
    highlights: [
      'Secure report and e-prescription exchange with role-based access',
      'GDPR-compliant data handling',
      'Subscription plans and reminder notifications for follow-ups',
    ],
    techStack: ['Kotlin', 'MVVM', 'Room', 'Retrofit', 'Firebase Auth', 'FCM', 'PDF Viewer', 'REST APIs', 'OAuth2/JWT'],
    screens: [
      { src: healthcareHome, alt: 'Healthcare App home screen with specialties, an upcoming appointment and the latest results' },
      { src: healthcareDoctors, alt: 'Healthcare App doctor search with ratings, distance and available dates' },
      { src: healthcareRecord, alt: 'Healthcare App medical record with test results, prescriptions and reports' },
    ],
    colors: { from: '#0a6044', to: '#073524', accent: '#7ee7b8' },
  },
];

export interface Employer {
  name: string;
  role: string;
  place: string;
  period: string;
  projects: Project[];
}

const byId = (...ids: string[]) => PROJECTS.filter((project) => ids.includes(project.id));

/** Work history, newest first. Dates and roles match the CV in resume/content.mjs. */
export const EMPLOYERS: Employer[] = [
  {
    name: 'StayOrb',
    role: 'Lead developer',
    place: 'Montreal, remote',
    period: 'Aug 2026 – present',
    projects: byId('stayorb'),
  },
  {
    name: 'ITGate Group',
    role: 'Mobile application developer',
    place: 'Sousse, Tunisia',
    period: 'Apr 2022 – Sep 2025',
    projects: byId('ecoshare', 'physiological-signals', 'wegestu', 'itchek', 'healthcare-app'),
  },
];
