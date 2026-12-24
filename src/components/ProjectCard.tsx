import React, { useState, useRef } from 'react';
import type { Project } from './Projects';

interface ProjectCardProps {
  project: Project;
  onExpandImage: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onExpandImage }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState<boolean>(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    
    // Calculate normalized cursor coordinates (-1 to 1) relative to center of preview slot
    const xRatio = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const yRatio = ((e.clientY - rect.top) / rect.height) * 2 - 1;

    // Apply subtle parallax translation: max 12px shift in opposite/matching direction
    const parallaxStrength = 14;
    setOffset({
      x: Math.max(-1, Math.min(1, xRatio)) * parallaxStrength,
      y: Math.max(-1, Math.min(1, yRatio)) * parallaxStrength,
    });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    // Smoothly return to center
    setOffset({ x: 0, y: 0 });
  };

  return (
    <div className="group relative rounded-2xl card-pop duration-500 overflow-hidden flex flex-col justify-between">
      {/* Visual Preview Slot with Parallax Canvas */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-950 border-b border-white/10 select-none"
      >
        {/* Parallax Container: Slightly scaled up (1.08x to 1.15x) to allow fluid translations without exposing clipping boundaries */}
        <div
          className="absolute inset-0 w-full h-full pointer-events-none will-change-transform"
          style={{
            transform: isHovered
              ? `scale(1.12) translate3d(${offset.x}px, ${offset.y}px, 0)`
              : project.imageFit === 'contain' ? 'none' : 'scale(1.04) translate3d(0px, 0px, 0)',
            transition: isHovered
              ? 'transform 0.15s cubic-bezier(0.2, 0, 0.2, 1)'
              : 'transform 0.65s cubic-bezier(0.25, 1, 0.5, 1)',
          }}
        >
          <img
            src={project.image}
            alt={project.title}
            referrerPolicy="no-referrer"
            loading="lazy"
            className={`w-full h-full object-center ${project.imageFit === 'contain' ? 'object-contain' : 'object-cover filter grayscale-[0.25] group-hover:grayscale-0 transition-[filter] duration-700'}`}
          />
        </div>

        {/* Contrast Scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300 pointer-events-none" />

        {/* Floating Quick Indicators */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-xs pointer-events-none z-10">
          <span className="px-2.5 py-1 rounded-md bg-black/70 backdrop-blur-md border border-white/15 text-white/90 font-mono text-[11px]">
            {project.year}
          </span>
          <span className="px-2.5 py-1 rounded-md bg-black/70 backdrop-blur-md border border-white/15 text-white/90 text-[11px]">
            {project.platform.split('·')[0].trim()}
          </span>
        </div>

        {/* Website link preview */}
        {project.url && <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/35 backdrop-blur-[1px] pointer-events-none z-10">
          <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black text-xs font-medium shadow-xl transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
            Visit {project.title} ↗
          </span>
        </div>}
        {/* Click target over the whole photo. Duplicates the title link / expand button, so it's mouse and touch only. */}
        {project.url ? (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={-1}
            aria-hidden="true"
            className="absolute inset-0 z-20"
          />
        ) : (
          <button
            type="button"
            onClick={() => onExpandImage(project)}
            tabIndex={-1}
            aria-hidden="true"
            className="absolute inset-0 z-20 cursor-zoom-in"
          />
        )}
        <button
          type="button"
          onClick={() => onExpandImage(project)}
          aria-label={`Expand ${project.title} photo`}
          className="absolute bottom-4 right-4 z-30 rounded-full bg-black/70 backdrop-blur-md border border-white/20 min-h-11 md:min-h-8 px-4 md:px-3 text-xs text-white hover:bg-white hover:text-black hover:border-white transition-colors cursor-zoom-in focus-visible:outline-2 focus-visible:outline-white"
        >
          Expand photo ↗
        </button>
      </div>

      {/* Card Content & Metadata */}
      <div className="p-6 sm:p-8 flex flex-col flex-1 justify-between">
        <div>
          <div className="text-xs text-white/60 leading-relaxed mb-2">
            {project.category} · <span className="font-mono">{project.platform}</span>
          </div>

          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2 mb-3">
            <h3 className="text-2xl font-medium text-white group-hover:text-white transition-colors">
              {project.url ? (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="outline-none after:absolute after:inset-0 after:rounded-2xl after:content-[''] focus-visible:after:outline-2 focus-visible:after:outline-white focus-visible:after:-outline-offset-4"
                >
                  {project.title} <span aria-hidden="true">↗</span>
                </a>
              ) : (
                project.title
              )}
            </h3>
            <span className="text-xs font-mono text-white/60 shrink-0">{project.metrics}</span>
          </div>

          <p className="text-white/60 text-sm leading-relaxed mb-6 font-light">
            {project.description}
          </p>

          {(project.playStoreUrl || project.appStoreUrl) && (
            <div className="relative z-10 flex flex-wrap items-center gap-x-4 -mt-3 mb-3 text-sm">
              {project.playStoreUrl && (
                <a
                  href={project.playStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} on Google Play`}
                  className="inline-flex items-center min-h-11 md:min-h-8 text-emerald-400 hover:text-emerald-300 underline underline-offset-2 transition-colors focus-visible:outline-2 focus-visible:outline-white"
                >
                  Google Play ↗
                </a>
              )}
              {project.appStoreUrl && (
                <a
                  href={project.appStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} on the App Store`}
                  className="inline-flex items-center min-h-11 md:min-h-8 text-emerald-400 hover:text-emerald-300 underline underline-offset-2 transition-colors focus-visible:outline-2 focus-visible:outline-white"
                >
                  App Store ↗
                </a>
              )}
            </div>
          )}
        </div>

        {/* Tech stack */}
        <div className="pt-4 border-t border-white/10 text-white/60 text-[11px] leading-relaxed font-mono">
          {project.techStack.join(' · ')}
        </div>
      </div>
    </div>
  );
};
