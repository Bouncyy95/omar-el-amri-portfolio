import React from 'react';
import { Reveal } from './Reveal';

const DEGREES = [
  {
    degree: 'Engineering degree in software engineering',
    school: 'EPI – International Multidisciplinary School',
    schoolUrl: 'https://www.episup.com/',
    place: 'Sousse, Tunisia',
    period: '2018 – 2021',
    detail: 'Object-oriented design, design patterns, mobile systems, concurrent programming and networking.',
  },
  {
    degree: 'Bachelor of computer science',
    school: 'School of Sciences and Technology',
    place: 'Hammam Sousse, Tunisia',
    period: '2015 – 2018',
    detail: 'Final-year project: Blasa, an Android ride-sharing app with live location and Firebase sync.',
  },
];

const LANGUAGES = [
  { name: 'Arabic', level: 'Native' },
  { name: 'French', level: 'C1' },
  { name: 'English', level: 'C1' },
  { name: 'German', level: 'A2, B1 course in progress' },
  { name: 'Spanish', level: 'A1' },
];

export const Education: React.FC = () => (
  <section id="education" className="section">
    <h2 className="section-title">A software engineering degree and five languages.</h2>

    <Reveal className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
      <ul className="space-y-8">
        {DEGREES.map((item) => (
          <li key={item.degree}>
            <h3 className="text-xl font-semibold text-white">{item.degree}</h3>
            <p className="mt-1 text-base text-white/70">
              {item.schoolUrl ? (
                <a
                  href={item.schoolUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2 transition-colors hover:text-emerald-300"
                >
                  {item.school}
                </a>
              ) : (
                item.school
              )}
              , {item.place}, {item.period}
            </p>
            <p className="mt-2 max-w-2xl text-base leading-relaxed text-white/85">{item.detail}</p>
          </li>
        ))}
      </ul>

      <dl aria-label="Languages" className="self-start border-t border-white/10">
        {LANGUAGES.map((language) => (
          <div key={language.name} className="flex items-baseline justify-between gap-6 border-b border-white/10 py-3">
            <dt className="text-base font-medium text-white">{language.name}</dt>
            <dd className="text-right text-base text-white/70">{language.level}</dd>
          </div>
        ))}
      </dl>
    </Reveal>
  </section>
);
