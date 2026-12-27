import React from 'react';
import type { Project } from './Projects';

interface ProjectCardProps {
  project: Project;
  onExpandImage: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onExpandImage }) => (
  <article className="card flex flex-col overflow-hidden">
    <div className="p-6 pb-5 sm:p-8 sm:pb-6 md:p-10 md:pb-6">
      <p className="mb-2 text-xs leading-relaxed text-white/60">
        {project.category} · <span className="font-mono">{project.platform} · {project.year}</span>
      </p>

      <h4 className="mb-4 text-2xl font-medium text-white sm:text-3xl">
        {project.url ? (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white/80"
          >
            {project.title}
          </a>
        ) : (
          project.title
        )}
      </h4>

      <p className="max-w-3xl text-sm leading-relaxed text-white/70 sm:text-base">{project.description}</p>
      <ul className="mt-3 max-w-3xl list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-white/70 marker:text-white/40 sm:text-base">
        {project.highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>

      {(project.playStoreUrl || project.appStoreUrl) && (
        <div className="mt-4 flex flex-wrap items-center gap-x-4 text-sm">
          {project.playStoreUrl && (
            <a
              href={project.playStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} on Google Play`}
              className="inline-flex min-h-11 items-center text-emerald-400 underline underline-offset-2 transition-colors hover:text-emerald-300 md:min-h-8"
            >
              Google Play
            </a>
          )}
          {project.appStoreUrl && (
            <a
              href={project.appStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} on the App Store`}
              className="inline-flex min-h-11 items-center text-emerald-400 underline underline-offset-2 transition-colors hover:text-emerald-300 md:min-h-8"
            >
              App Store
            </a>
          )}
        </div>
      )}
    </div>

    {/* The whole screenshot opens the larger view; the corner icon shows that it can */}
    <div className="group/photo relative w-full overflow-hidden border-y border-white/10 bg-neutral-950">
      <img
        src={project.image}
        alt={project.imageAlt}
        width={project.imageWidth}
        height={project.imageHeight}
        loading="lazy"
        className="block h-auto w-full"
      />
      <button
        type="button"
        onClick={() => onExpandImage(project)}
        aria-label={`Expand ${project.title} photo`}
        title="Expand photo"
        className="absolute inset-0 cursor-zoom-in focus-visible:-outline-offset-2"
      >
        <span className="absolute bottom-2 right-2 flex size-7 items-center justify-center rounded-full border border-white/25 bg-black/60 text-white transition-colors group-hover/photo:bg-white group-hover/photo:text-black sm:bottom-3 sm:right-3 sm:size-8">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M7.5 1.5h3v3M10.5 1.5 7 5M4.5 10.5h-3v-3M1.5 10.5 5 7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </button>
    </div>

    <p className="p-6 pt-5 font-mono text-[11px] leading-relaxed text-white/60 sm:p-8 sm:pt-6 sm:text-xs md:p-10 md:pt-6">
      {project.techStack.join(' · ')}
    </p>
  </article>
);
