import React from 'react';
import resumeUrl from '../assets/EL_AMRI_OMAR_Resume.pdf';
import resumeDeUrl from '../assets/EL_AMRI_OMAR_Lebenslauf.pdf';
import { Projects } from './Projects';
import { Skills } from './Skills';
import { Education } from './Education';
import { DEVELOPER_PROFILE } from '../data/portfolioData';
import { useCopyFeedback } from '../hooks/useCopyFeedback';

const PHONE_NUMBER = '+49 1520 6952679';

interface ContactRow {
  label: string;
  value: string;
  href: string;
  external?: boolean;
  note: string;
  /** An extra link under the note, such as WhatsApp for the phone number. */
  secondary?: { label: string; href: string };
  /** Present when the value is worth a copy button (email, phone number). */
  copyKey?: string;
}

const CONTACT_ROWS: ContactRow[] = [
  {
    label: 'Email',
    value: DEVELOPER_PROFILE.email,
    href: `mailto:${DEVELOPER_PROFILE.email}`,
    note: 'Best for job offers and anything with an attachment.',
    copyKey: 'email',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/omar-el-amri',
    href: DEVELOPER_PROFILE.linkedin,
    external: true,
    note: 'Work history and recommendations.',
  },
  {
    label: 'Phone',
    value: PHONE_NUMBER,
    href: 'tel:+4915206952679',
    note: 'Call or message, in English, French or Arabic.',
    secondary: { label: 'Message on WhatsApp', href: 'https://wa.me/4915206952679' },
    copyKey: 'phone',
  },
  {
    label: 'GitHub',
    value: 'github.com/OmaarElAmri',
    href: DEVELOPER_PROFILE.github,
    external: true,
    note: 'Side projects and Android samples.',
  },
];

const DownloadIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 3v12" />
    <path d="m7 10 5 5 5-5" />
    <path d="M5 21h14" />
  </svg>
);

export const Sections: React.FC = () => {
  const { copy, statusOf } = useCopyFeedback();

  const copyLabel = (key: string) => {
    const status = statusOf(key);
    if (status === 'copied') return 'Copied!';
    return status === 'failed' ? "Couldn't copy" : 'Copy';
  };

  return (
    <div className="border-t border-white/10 text-white">
      <Projects />
      <Skills />
      <Education />

      <section id="contact" className="mx-auto max-w-7xl border-b border-white/10 px-5 py-24 sm:px-8 sm:py-32 md:px-12">
        <div className="mb-12 flex flex-col justify-between gap-8 sm:mb-16 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-sm text-white/60">Contact</p>
            <h2 className="max-w-2xl text-balance text-3xl font-medium tracking-tight sm:text-5xl">
              Hiring a mobile engineer in Germany?
            </h2>
          </div>
          <div className="flex max-w-sm flex-col gap-4">
            <p className="text-sm text-white/60">
              I can start immediately, on-site or remote anywhere in Germany. Email or WhatsApp both work.
            </p>
            <div className="flex flex-wrap gap-2">
              <a href={resumeUrl} download="EL_AMRI_OMAR_Resume.pdf" className="btn btn-primary">
                Download resume
                <DownloadIcon />
              </a>
              <a href={resumeDeUrl} download="EL_AMRI_OMAR_Lebenslauf.pdf" className="btn btn-outline">
                <span lang="de">Lebenslauf (Deutsch)</span>
                <DownloadIcon />
              </a>
            </div>
          </div>
        </div>

        <ul className="border-t border-white/10">
          {CONTACT_ROWS.map((row) => (
            <li
              key={row.label}
              className="grid gap-x-8 gap-y-2 border-b border-white/10 py-5 sm:grid-cols-[8rem_1fr_auto] sm:items-center sm:py-6"
            >
              <p className="text-sm text-white/60">{row.label}</p>
              <div className="min-w-0">
                <a
                  href={row.href}
                  target={row.external ? '_blank' : undefined}
                  rel={row.external ? 'noopener noreferrer' : undefined}
                  className="break-all text-base font-medium text-white transition-colors hover:text-emerald-300 sm:text-lg"
                >
                  {row.value}
                </a>
                <p className="mt-0.5 text-sm text-white/60">{row.note}</p>
                {row.secondary && (
                  <a
                    href={row.secondary.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex min-h-11 items-center text-sm text-emerald-400 underline underline-offset-2 transition-colors hover:text-emerald-300 sm:min-h-8"
                  >
                    {row.secondary.label}
                  </a>
                )}
              </div>
              {row.copyKey && (
                <button
                  type="button"
                  onClick={() => copy(row.copyKey!, row.value)}
                  className="btn btn-outline justify-self-start px-4 text-xs sm:justify-self-end"
                >
                  <span role="status">{copyLabel(row.copyKey)}</span>
                  <span className="sr-only">{row.label.toLowerCase()}</span>
                </button>
              )}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};
