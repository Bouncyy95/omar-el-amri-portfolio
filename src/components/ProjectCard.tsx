import React, { useState } from 'react';
import type { Project } from '../data/projects';
import { ScreenRow } from './ScreenRow';
import { StoreLinks } from './StoreLinks';

interface ProjectCardProps {
  project: Project;
  /** Puts the text beside the screens on large displays. The other cards sit two to a row. */
  wide: boolean;
  onOpenScreen: (index: number) => void;
}

/** One project in its app's own colours: what it is, its screens, and what I built. */
export const ProjectCard: React.FC<ProjectCardProps> = ({ project, wide, onOpenScreen }) => {
  const [showDetails, setShowDetails] = useState(false);
  const { from, to, accent, stage } = project.colors;
  const detailsId = `${project.id}-details`;

  return (
    <article
      id={project.id}
      style={{ '--from': from, '--to': to, '--accent': accent } as React.CSSProperties}
      className={`flex scroll-mt-20 flex-col transition-transform duration-300 hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 overflow-hidden rounded-3xl border border-white/10 bg-linear-to-br from-(--from) to-(--to) [--pad:1.5rem] sm:[--pad:2rem] lg:grid lg:[--pad:2.5rem] ${
        wide
          ? 'lg:grid-cols-[minmax(0,28rem)_minmax(0,1fr)] lg:grid-rows-[auto_1fr]'
          : 'lg:row-span-3 lg:grid-cols-[minmax(0,1fr)] lg:grid-rows-subgrid lg:gap-y-0'
      }`}
    >
      <div className="px-(--pad) pt-(--pad)">
        <h4 className="text-3xl font-semibold tracking-[-0.025em] text-white sm:text-4xl">{project.title}</h4>
        <p className="mt-1.5 text-base font-medium text-(--accent)">{project.category}</p>
        <p className="mt-0.5 text-[15px] text-white/80">
          {[project.platform, project.year].filter(Boolean).join(' · ')}
        </p>
        <p className="mt-4 text-base leading-relaxed text-white/90">{project.description}</p>
      </div>

      <div
        style={{ backgroundColor: stage }}
        className={`${stage ? 'my-6' : ''} ${
          wide
            ? '[--row-pad:var(--pad)] [--screen-h:21rem] sm:[--screen-h:25rem] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center lg:[--row-pad:1rem] lg:[--screen-h:30rem]'
            : '[--row-pad:var(--pad)] [--screen-h:20rem] sm:[--screen-h:24rem]'
        }`}
      >
        <ScreenRow project={project} onOpen={onOpenScreen} />
      </div>

      <div className="flex flex-col px-(--pad) pb-(--pad)">
        <div id={detailsId} className={wide || showDetails ? 'mb-5' : 'hidden lg:mb-5 lg:block'}>
          <ul className="list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-white/85 marker:text-(--accent) lg:mt-4">
            {project.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
          <p className="mt-4 text-sm leading-relaxed text-white/80">{project.techStack.join(', ')}</p>
        </div>

        <div className="mt-auto flex flex-wrap gap-2">
          <StoreLinks
            name={project.title}
            appStoreUrl={project.appStoreUrl}
            playStoreUrl={project.playStoreUrl}
            websiteUrl={project.websiteUrl}
          />
          {!wide && (
            <button
              type="button"
              onClick={() => setShowDetails(!showDetails)}
              aria-expanded={showDetails}
              aria-controls={detailsId}
              aria-label={`${showDetails ? 'Hide' : 'Show'} details for ${project.title}`}
              className="inline-flex min-h-11 cursor-pointer items-center rounded-full border border-white/25 bg-white/10 px-4 text-sm font-medium text-white lg:hidden"
            >
              {showDetails ? 'Hide details' : 'Show details'}
            </button>
          )}
        </div>
      </div>
    </article>
  );
};
