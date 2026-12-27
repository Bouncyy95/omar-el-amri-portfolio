import React from 'react';
import portrait from '../assets/portrait.webp';
import resumeUrl from '../assets/EL_AMRI_OMAR_Resume.pdf';
import resumeDeUrl from '../assets/EL_AMRI_OMAR_Lebenslauf.pdf';
import { DEVELOPER_PROFILE } from '../data/portfolioData';
import { useCopyFeedback } from '../hooks/useCopyFeedback';
import { Reveal } from './Reveal';

interface ContactRow {
  label: string;
  value: string;
  href: string;
  external?: boolean;
  /** An extra link under the value, such as WhatsApp for the phone number. */
  secondary?: { label: string; href: string };
  /** Present when the value is worth a copy button. */
  copyKey?: string;
}

const CONTACT_ROWS: ContactRow[] = [
  {
    label: 'Email',
    value: DEVELOPER_PROFILE.email,
    href: `mailto:${DEVELOPER_PROFILE.email}`,
    copyKey: 'email',
  },
  {
    label: 'Phone',
    value: DEVELOPER_PROFILE.phone,
    href: `tel:${DEVELOPER_PROFILE.phone.replaceAll(' ', '')}`,
    secondary: { label: 'Message on WhatsApp', href: DEVELOPER_PROFILE.whatsapp },
    copyKey: 'phone',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/omar-el-amri',
    href: DEVELOPER_PROFILE.linkedin,
    external: true,
  },
  {
    label: 'GitHub',
    value: 'github.com/OmaarElAmri',
    href: DEVELOPER_PROFILE.github,
    external: true,
  },
];

const DownloadIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 3v12" />
    <path d="m7 10 5 5 5-5" />
    <path d="M5 21h14" />
  </svg>
);

export const Contact: React.FC = () => {
  const { copy, statusOf } = useCopyFeedback();

  const copyLabel = (key: string) => {
    const status = statusOf(key);
    if (status === 'copied') return 'Copied!';
    return status === 'failed' ? "Couldn't copy" : 'Copy';
  };

  return (
    <section id="contact" className="section">
      <Reveal className="grid gap-x-16 gap-y-10 rounded-3xl border border-white/10 bg-panel p-6 sm:p-10 lg:grid-cols-2 lg:p-14">
        <div>
          <img
            src={portrait}
            alt="Omar El Amri"
            width={416}
            height={520}
            loading="lazy"
            className="mb-6 h-auto w-28 rounded-2xl sm:w-36"
          />
          <h2 className="text-balance text-[1.75rem] leading-[1.15] font-semibold tracking-[-0.025em] sm:text-4xl">
            Hiring a mobile engineer in Germany?
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-white/80 sm:text-lg">
            I can start immediately, on-site or remote anywhere in Germany. You can reach me in English, French or Arabic.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <a href={resumeUrl} download="EL_AMRI_OMAR_Resume.pdf" className="btn btn-primary">
              Resume (EN)
              <DownloadIcon />
            </a>
            <a href={resumeDeUrl} download="EL_AMRI_OMAR_Lebenslauf.pdf" className="btn btn-outline">
              <span><span lang="de">Lebenslauf</span> (DE)</span>
              <DownloadIcon />
            </a>
          </div>
        </div>

        <ul className="self-end border-t border-white/10">
          {CONTACT_ROWS.map((row) => (
            <li key={row.label} className="flex items-center justify-between gap-4 border-b border-white/10 py-4">
              <div className="min-w-0">
                <p className="text-sm text-white/65">{row.label}</p>
                <a
                  href={row.href}
                  target={row.external ? '_blank' : undefined}
                  rel={row.external ? 'noopener noreferrer' : undefined}
                  className="break-words text-base font-medium text-white transition-colors hover:text-emerald-300 sm:text-lg"
                >
                  {row.value}
                </a>
                {row.secondary && (
                  <a
                    href={row.secondary.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-8 w-fit items-center text-[15px] text-emerald-400 underline underline-offset-2 transition-colors hover:text-emerald-300 pointer-coarse:min-h-11"
                  >
                    {row.secondary.label}
                  </a>
                )}
              </div>
              {row.copyKey && (
                <button type="button" onClick={() => copy(row.copyKey!, row.value)} className="btn btn-outline shrink-0 px-4 text-sm">
                  <span role="status">{copyLabel(row.copyKey)}</span>
                  <span className="sr-only">{row.label.toLowerCase()}</span>
                </button>
              )}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
};
