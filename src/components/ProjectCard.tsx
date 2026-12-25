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
    <div className="group relative rounded-2xl card-pop duration-500 overflow-hidden flex flex-col">
      {/* Card Content & Metadata (above the picture) */}
      <div className="p-6 sm:p-8 md:p-10 pb-5 sm:pb-6">
        <div className="text-xs text-white/60 leading-relaxed mb-2">
          {project.category} · <span className="font-mono">{project.platform} · {project.year}</span>
        </div>

        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2 mb-4">
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-medium text-white transition-colors">
            {project.url ? (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="outline-none hover:text-white/80 transition-colors focus-visible:underline focus-visible:underline-offset-4"
              >
                {project.title}
              </a>
            ) : (
              project.title
            )}
          </h3>
          <span className="text-xs font-mono text-white/60 shrink-0">{project.metrics}</span>
        </div>

        <p className="text-white/70 text-sm sm:text-base leading-relaxed font-light max-w-3xl">
          {project.description}
        </p>
        <ul className="mt-3 space-y-1.5 list-disc pl-5 marker:text-white/40 text-white/70 text-sm sm:text-base leading-relaxed font-light max-w-3xl">
          {project.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>

        {(project.playStoreUrl || project.appStoreUrl) && (
          <div className="relative z-10 flex flex-wrap items-center gap-x-4 mt-4 text-sm">
            {project.playStoreUrl && (
              <a
                href={project.playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} on Google Play`}
                className="inline-flex items-center min-h-11 md:min-h-8 text-emerald-400 hover:text-emerald-300 underline underline-offset-2 transition-colors focus-visible:outline-2 focus-visible:outline-white"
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
                className="inline-flex items-center min-h-11 md:min-h-8 text-emerald-400 hover:text-emerald-300 underline underline-offset-2 transition-colors focus-visible:outline-2 focus-visible:outline-white"
              >
                App Store
              </a>
            )}
          </div>
        )}
      </div>

      {/* Visual Preview Slot with Parallax Canvas */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="group/photo relative w-full overflow-hidden bg-neutral-950 border-y border-white/10 select-none"
      >
        {/* Parallax Container: Slightly scaled up (1.08x to 1.15x) to allow fluid translations without exposing clipping boundaries */}
        <div
          className="pointer-events-none will-change-transform"
          style={{
            transform: isHovered
              ? `scale(1.12) translate3d(${offset.x}px, ${offset.y}px, 0)`
              : 'none',
            transition: isHovered
              ? 'transform 0.15s cubic-bezier(0.2, 0, 0.2, 1)'
              : 'transform 0.65s cubic-bezier(0.25, 1, 0.5, 1)',
          }}
        >
          <img
            src={project.image}
            alt={project.imageAlt}
            width={project.imageWidth}
            height={project.imageHeight}
            referrerPolicy="no-referrer"
            loading="lazy"
            className="block w-full h-auto"
          />
        </div>

        {/* The whole photo opens the larger view; the corner icon shows that it can */}
        <button
          type="button"
          onClick={() => onExpandImage(project)}
          aria-label={`Expand ${project.title} photo`}
          title="Expand photo"
          className="absolute inset-0 z-20 cursor-zoom-in focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white"
        >
          <span className="absolute bottom-2 right-2 sm:bottom-3 sm:right-3 flex items-center justify-center size-7 sm:size-8 rounded-full bg-black/60 border border-white/25 text-white group-hover/photo:bg-white group-hover/photo:text-black transition-colors">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M7.5 1.5h3v3M10.5 1.5 7 5M4.5 10.5h-3v-3M1.5 10.5 5 7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </button>
      </div>

      {/* Tech stack */}
      <div className="p-6 sm:p-8 md:p-10 pt-5 sm:pt-6 md:pt-6 text-white/60 text-[11px] sm:text-xs leading-relaxed font-mono">
        {project.techStack.join(' · ')}
      </div>
    </div>
  );
};
