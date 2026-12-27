import React, { useState } from 'react';
import type { Project } from './Projects';

interface CompactProjectCardProps {
  project: Project;
  onExpandImage: (project: Project) => void;
}

/** Smaller card for older projects. Below lg, the highlights and tech stack sit behind a button. */
export const CompactProjectCard: React.FC<CompactProjectCardProps> = ({ project, onExpandImage }) => {
  const [showDetails, setShowDetails] = useState(false);
  const detailsId = `${project.id}-details`;

  return (
    <article className="card flex flex-col overflow-hidden">
      <div className="group/photo relative aspect-[2/1] overflow-hidden border-b border-white/10 bg-neutral-950">
        <img
          src={project.image}
          srcSet={project.imageSmall ? `${project.imageSmall} 1200w, ${project.image} ${project.imageWidth}w` : undefined}
          sizes="(min-width: 1024px) 30vw, 100vw"
          alt={project.imageAlt}
          width={project.imageWidth}
          height={project.imageHeight}
          loading="lazy"
          className="block h-full w-full object-cover object-top"
        />
        <button
          type="button"
          onClick={() => onExpandImage(project)}
          aria-label={`Expand ${project.title} photo`}
          title="Expand photo"
          className="absolute inset-0 cursor-zoom-in focus-visible:-outline-offset-2"
        >
          <span className="absolute bottom-2 right-2 flex size-7 items-center justify-center rounded-full border border-white/25 bg-black/60 text-white transition-colors group-hover/photo:bg-white group-hover/photo:text-black">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M7.5 1.5h3v3M10.5 1.5 7 5M4.5 10.5h-3v-3M1.5 10.5 5 7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </button>
      </div>

      <div className="flex grow flex-col p-6">
        <p className="mb-1.5 text-xs leading-relaxed text-white/60">
          {project.category} · <span className="font-mono">{project.year}</span>
        </p>
        <h4 className="mb-2 text-xl font-medium text-white sm:text-2xl">{project.title}</h4>
        <p className="text-sm leading-relaxed text-white/70">{project.description}</p>

        <div id={detailsId} className={`${showDetails ? 'flex' : 'hidden'} grow flex-col lg:flex`}>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-relaxed text-white/70 marker:text-white/40">
            {project.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
          <p className="mt-auto pt-4 font-mono text-xs leading-relaxed text-white/60">
            {project.techStack.join(' · ')}
          </p>
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-x-5 text-sm lg:min-h-8">
          {project.playStoreUrl && (
            <a
              href={project.playStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} on Google Play`}
              className="inline-flex min-h-11 items-center text-emerald-400 underline underline-offset-2 transition-colors hover:text-emerald-300 lg:min-h-8"
            >
              Google Play
            </a>
          )}
          <button
            type="button"
            onClick={() => setShowDetails(!showDetails)}
            aria-expanded={showDetails}
            aria-controls={detailsId}
            aria-label={`${showDetails ? 'Hide' : 'Show'} details for ${project.title}`}
            className="inline-flex min-h-11 cursor-pointer items-center text-white/80 underline underline-offset-2 lg:hidden"
          >
            {showDetails ? 'Hide details' : 'Show details'}
          </button>
        </div>
      </div>
    </article>
  );
};
