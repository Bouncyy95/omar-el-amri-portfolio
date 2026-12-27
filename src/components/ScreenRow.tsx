import React, { useEffect, useRef, useState } from 'react';
import type { Project } from '../data/projects';
import { ScreenFrame, screenRatio } from './ScreenFrame';

interface ScreenRowProps {
  project: Project;
  onOpen: (index: number) => void;
}

const ArrowButton: React.FC<{ direction: 'back' | 'forward'; label: string; enabled: boolean; onClick: () => void }> = ({
  direction,
  label,
  enabled,
  onClick,
}) => (
  <button
    type="button"
    aria-label={label}
    onClick={onClick}
    disabled={!enabled}
    className={`absolute top-1/2 z-10 hidden size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-ink/85 text-white shadow-lg transition-[opacity,background-color,color] hover:bg-white hover:text-ink disabled:pointer-events-none disabled:opacity-0 pointer-fine:flex ${
      direction === 'back' ? 'left-3' : 'right-3'
    }`}
  >
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className={direction === 'back' ? 'rotate-180' : ''}>
      <path d="m6 3 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </button>
);

/**
 * App screens in a row to swipe through, like a store listing. With a mouse, arrow buttons do the same.
 * The card sets `--screen-h`, the height of a screen, and `--row-pad`, the space before the first one.
 * Each screen opens the full-size viewer.
 */
export const ScreenRow: React.FC<ScreenRowProps> = ({ project, onOpen }) => {
  const rowRef = useRef<HTMLUListElement>(null);
  const [more, setMore] = useState({ back: false, forward: false });
  const seamless = project.poster?.seamless;

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const update = () => {
      const back = row.scrollLeft > 4;
      const forward = row.scrollLeft + row.clientWidth < row.scrollWidth - 4;
      setMore((current) => (current.back === back && current.forward === forward ? current : { back, forward }));
    };
    update();
    row.addEventListener('scroll', update, { passive: true });
    const resize = new ResizeObserver(update);
    resize.observe(row);
    return () => {
      row.removeEventListener('scroll', update);
      resize.disconnect();
    };
  }, []);

  const step = (direction: 1 | -1) => {
    const row = rowRef.current;
    row?.scrollBy({ left: direction * row.clientWidth * 0.75 });
  };

  return (
    <div className="relative min-w-0">
      <ul
        ref={rowRef}
        aria-label={`${project.title} screens`}
        className={`screen-row flex snap-x overflow-x-auto overscroll-x-contain scroll-smooth motion-reduce:scroll-auto ${
          seamless ? '' : 'gap-3 px-(--row-pad) py-7 scroll-px-(--row-pad) sm:gap-4'
        }`}
      >
        {project.screens.map((screen, index) => (
          <li
            key={screen.src}
            className="shrink-0 snap-start"
            style={{ width: `calc(var(--screen-h) * ${screenRatio(project).toFixed(4)})` }}
          >
            <button
              type="button"
              onClick={() => onOpen(index)}
              title="View full size"
              className={`block w-full cursor-zoom-in transition-transform duration-300 motion-reduce:transition-none ${
                seamless ? 'focus-visible:-outline-offset-4 focus-visible:outline-ink' : 'rounded-[1.25rem] hover:-translate-y-1.5 motion-reduce:hover:translate-y-0'
              }`}
            >
              <ScreenFrame screen={screen} poster={project.poster} sizes="(min-width: 64rem) 15rem, 11rem" />
              <span className="sr-only">View full size</span>
            </button>
          </li>
        ))}
      </ul>

      {(more.back || more.forward) && (
        <>
          <ArrowButton direction="back" label={`Previous ${project.title} screens`} enabled={more.back} onClick={() => step(-1)} />
          <ArrowButton direction="forward" label={`More ${project.title} screens`} enabled={more.forward} onClick={() => step(1)} />
        </>
      )}
    </div>
  );
};
