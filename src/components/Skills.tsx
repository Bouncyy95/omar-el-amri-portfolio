import React from 'react';
import { PROJECTS } from '../data/projects';
import { Reveal } from './Reveal';

interface SkillGroup {
  title: string;
  skills: string[];
  /** Ids of the projects on this page that used something from the group. */
  usedIn: string[];
}

/** Names match the skills and tech stacks in resume/content.mjs. */
const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Cross-platform',
    skills: ['React Native', 'Expo', 'TypeScript', 'JavaScript', 'React 19', 'TanStack Query', 'Zustand', 'Zod'],
    usedIn: ['stayorb'],
  },
  {
    title: 'Native Android',
    skills: ['Kotlin', 'Java', 'Jetpack Compose', 'Coroutines', 'StateFlow', 'Room', 'Clean Architecture with MVVM'],
    usedIn: ['ecoshare', 'physiological-signals', 'wegestu', 'itchek', 'healthcare-app'],
  },
  {
    title: 'AI, voice and real time',
    skills: ['Streaming AI chat (SSE)', 'voice input', 'WebRTC calls', 'Socket.IO'],
    usedIn: ['stayorb', 'ecoshare', 'physiological-signals', 'wegestu', 'itchek'],
  },
  {
    title: 'Camera, maps and devices',
    skills: ['CameraX', 'OpenCV', 'Google Maps API', 'Bluetooth sockets', 'Raspberry Pi'],
    usedIn: ['physiological-signals', 'ecoshare', 'itchek'],
  },
  {
    title: 'APIs, sign-in and payments',
    skills: ['REST', 'Retrofit', 'Firebase', 'OAuth2/JWT', 'Face ID', 'two-factor sign-in', 'Stripe', 'Konnect'],
    usedIn: ['stayorb', 'ecoshare', 'wegestu', 'itchek', 'healthcare-app'],
  },
  {
    title: 'Swift, testing and release',
    skills: ['Swift widgets and Live Activities', 'unit tests with Jest', 'end-to-end tests with Maestro', 'GitHub Actions'],
    usedIn: ['stayorb'],
  },
];

export const Skills: React.FC = () => (
  <section id="skills" className="section">
    <h2 className="section-title">What I work with, and where I've used it.</h2>

    <Reveal>
      <ul className="grid overflow-hidden rounded-3xl border border-white/10 bg-panel sm:grid-cols-2 lg:grid-cols-3">
        {SKILL_GROUPS.map((group) => (
          <li key={group.title} className="-mt-px -ml-px flex flex-col border-t border-l border-white/10 p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-white">{group.title}</h3>
            <p className="mt-2 mb-4 text-base leading-relaxed text-white/80">{group.skills.join(', ')}</p>
            <ul aria-label="Used in" className="mt-auto flex flex-wrap gap-x-4">
              {PROJECTS.filter((project) => group.usedIn.includes(project.id)).map((project) => (
                <li key={project.id}>
                  <a
                    href={`#${project.id}`}
                    className="inline-flex min-h-8 items-center gap-2 text-sm text-white/70 transition-colors hover:text-white"
                  >
                    <span className="size-2 rounded-full" style={{ backgroundColor: project.colors.accent }} aria-hidden="true" />
                    {project.title}
                  </a>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Reveal>
  </section>
);
