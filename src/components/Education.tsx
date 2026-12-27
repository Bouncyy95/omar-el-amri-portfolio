import React from 'react';

interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  institutionUrl?: string;
  location: string;
  period: string;
  description: string;
  skillsAcquired: string[];
}

interface LanguageItem {
  language: string;
  level: string;
}

const ACADEMIC_DATA: EducationItem[] = [
  {
    id: 'software-engineer-epi',
    degree: 'Engineering degree in software engineering',
    institution: 'EPI – International Multidisciplinary School',
    institutionUrl: 'https://www.episup.com/',
    location: 'Sousse, Tunisia',
    period: '2018 – 2021',
    description:
      'Three-year engineering programme after the bachelor\'s. Coursework in object-oriented design, design patterns, mobile systems, concurrent programming and networking.',
    skillsAcquired: [
      'MVVM',
      'Distributed systems',
      'Java',
      'Mobile apps',
      'Scrum',
      'SQL',
    ],
  },
  {
    id: 'bachelor-cs',
    degree: 'Bachelor of computer science',
    institution: 'School of Sciences and Technology',
    location: 'Hammam Sousse, Tunisia',
    period: '2015 – 2018',
    description:
      'Algorithms, data structures, operating systems, relational databases and network protocols, in Java and C. Final-year project: Blasa, an Android ride-sharing app with live location and Firebase sync.',
    skillsAcquired: [
      'Data structures and algorithms',
      'Operating systems',
      'Java and C',
      'Relational databases',
      'Network protocols',
    ],
  },
];

const LANGUAGES_DATA: LanguageItem[] = [
  { language: 'Arabic', level: 'Native' },
  { language: 'French', level: 'C1' },
  { language: 'English', level: 'C1' },
  { language: 'German', level: 'A2, B1 course in progress' },
  { language: 'Spanish', level: 'A1' },
];

export const Education: React.FC = () => (
  <section id="education" className="mx-auto max-w-7xl border-b border-white/10 px-5 py-24 sm:px-8 sm:py-32 md:px-12">
    <div className="mb-12 sm:mb-16">
      <p className="mb-3 text-sm text-white/60">Education</p>
      <h2 className="max-w-2xl text-balance text-3xl font-medium tracking-tight sm:text-5xl">
        An engineering degree, a bachelor's in computer science, and five languages.
      </h2>
    </div>

    <div className="space-y-16">
      <div>
        <p className="mb-3 text-sm text-white/60">Degrees</p>
        <ul className="border-t border-white/10">
          {ACADEMIC_DATA.map((item) => (
            <li key={item.id} className="grid gap-x-10 gap-y-2 border-b border-white/10 py-8 sm:grid-cols-[9rem_1fr]">
              <p className="font-mono text-sm text-white/60">{item.period}</p>
              <div>
                <h3 className="text-xl font-medium text-white sm:text-2xl">{item.degree}</h3>
                <p className="mt-1 text-sm text-white/70">
                  {item.institutionUrl ? (
                    <a
                      href={item.institutionUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-2 transition-colors hover:text-emerald-300"
                    >
                      {item.institution}
                    </a>
                  ) : (
                    item.institution
                  )}
                  {' · '}
                  {item.location}
                </p>
                <p className="mt-4 max-w-3xl text-sm leading-relaxed text-white/70 sm:text-base">{item.description}</p>
                <p className="mt-4 font-mono text-xs leading-relaxed text-white/60">{item.skillsAcquired.join(' · ')}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <p className="mb-3 text-sm text-white/60">Languages</p>
        <ul className="grid grid-cols-2 gap-x-8 border-t border-white/10 sm:grid-cols-3 xl:grid-cols-5">
          {LANGUAGES_DATA.map((lang) => (
            <li key={lang.language} className="border-b border-white/10 py-5">
              <span className="block text-base font-medium text-white">{lang.language}</span>
              <span className="mt-0.5 block text-sm text-white/60">{lang.level}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);
