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
    <div className="rounded-2xl card-pop overflow-hidden flex flex-col">
      <div className="group/photo relative aspect-[2/1] overflow-hidden bg-neutral-950 border-b border-white/10">
        <img
          src={project.image}
          alt={project.imageAlt}
          width={project.imageWidth}
          height={project.imageHeight}
          loading="lazy"
          className="block w-full h-full object-cover object-top"
        />
        <button
          type="button"
          onClick={() => onExpandImage(project)}
          aria-label={`Expand ${project.title} photo`}
          title="Expand photo"
          className="absolute inset-0 cursor-zoom-in focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white"
        >
          <span className="absolute bottom-2 right-2 flex items-center justify-center size-7 rounded-full bg-black/60 border border-white/25 text-white group-hover/photo:bg-white group-hover/photo:text-black transition-colors">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M7.5 1.5h3v3M10.5 1.5 7 5M4.5 10.5h-3v-3M1.5 10.5 5 7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </button>
      </div>

      <div className="p-6 flex flex-col grow">
        <div className="text-xs text-white/60 leading-relaxed mb-1.5">
          {project.platform} · {project.year}
        </div>
        <h3 className="text-xl sm:text-2xl font-medium text-white mb-2">{project.title}</h3>
        <p className="text-white/70 text-sm leading-relaxed">{project.description}</p>
        <p className={`${showDetails ? 'hidden' : ''} lg:hidden mt-2 text-xs font-mono text-white/60`}>{project.metrics}</p>

        <div id={detailsId} className={`${showDetails ? 'flex' : 'hidden'} lg:flex flex-col grow`}>
          <ul className="mt-3 space-y-1 list-disc pl-5 marker:text-white/40 text-white/70 text-sm leading-relaxed">
            {project.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
          <div className="mt-auto pt-4 text-white/60 text-xs leading-relaxed font-mono">
            {project.techStack.join(' · ')}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 mt-2 text-sm lg:min-h-8">
          {project.playStoreUrl && (
            <a
              href={project.playStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} on Google Play`}
              className="inline-flex items-center min-h-11 lg:min-h-8 text-emerald-400 hover:text-emerald-300 underline underline-offset-2 transition-colors focus-visible:outline-2 focus-visible:outline-white"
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
            className="lg:hidden inline-flex items-center min-h-11 text-white/80 underline underline-offset-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
          >
            {showDetails ? 'Hide details' : 'Show details'}
          </button>
        </div>
      </div>
    </div>
  );
};
