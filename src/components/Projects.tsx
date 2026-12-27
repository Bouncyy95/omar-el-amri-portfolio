import React, { useState } from 'react';
import { EMPLOYERS, type Project } from '../data/projects';
import { ProjectCard } from './ProjectCard';
import { Reveal } from './Reveal';
import { ScreenLightbox } from './ScreenLightbox';

export const Projects: React.FC = () => {
  const [viewer, setViewer] = useState<{ project: Project; index: number } | null>(null);

  return (
    <section id="projects" className="section">
      <h2 className="section-title">Six apps shipped since 2022, in Kotlin and React Native.</h2>

      <div className="space-y-14 sm:space-y-20">
        {EMPLOYERS.map((employer) => (
          <div key={employer.name}>
            <div className="mb-5 flex flex-col gap-x-6 gap-y-0.5 sm:mb-6 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="text-lg font-medium text-white sm:text-xl">
                {employer.role} · {employer.name}
              </h3>
              <p className="text-[15px] text-white/65 sm:text-base">
                {employer.place} · {employer.period}
              </p>
            </div>

            <div className="grid gap-5 sm:gap-6 lg:grid-cols-2">
              {employer.projects.map((project, position) => {
                const wide = position === 0;
                return (
                  <Reveal
                    key={project.id}
                    className={`min-w-0 ${wide ? 'lg:col-span-2' : 'lg:row-span-3 lg:grid lg:grid-cols-[minmax(0,1fr)] lg:grid-rows-subgrid'}`}
                  >
                    <ProjectCard project={project} wide={wide} onOpenScreen={(index) => setViewer({ project, index })} />
                  </Reveal>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {viewer && <ScreenLightbox project={viewer.project} startIndex={viewer.index} onClose={() => setViewer(null)} />}
    </section>
  );
};
