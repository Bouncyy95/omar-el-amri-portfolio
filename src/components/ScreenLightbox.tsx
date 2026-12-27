import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { Project } from '../data/projects';
import { useModalDialog } from '../hooks/useModalDialog';
import { ScreenFrame, screenRatio } from './ScreenFrame';

interface ScreenLightboxProps {
  project: Project;
  startIndex: number;
  onClose: () => void;
}

/** Full-size viewer for a project's screens: swipe, use the arrow keys, or press the buttons. */
export const ScreenLightbox: React.FC<ScreenLightboxProps> = ({ project, startIndex, onClose }) => {
  const dialogRef = useModalDialog();
  const rowRef = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(startIndex);
  const last = project.screens.length - 1;

  // Runs after useModalDialog has opened the dialog, so the row has a width to scroll by
  useEffect(() => {
    const row = rowRef.current;
    row?.scrollTo({ left: startIndex * row.clientWidth, behavior: 'instant' });
  }, [startIndex]);

  const goTo = (next: number) => {
    const row = rowRef.current;
    if (row && next >= 0 && next <= last) row.scrollTo({ left: next * row.clientWidth });
  };

  const close = () => dialogRef.current?.close();

  return createPortal(
    <dialog
      ref={dialogRef}
      aria-label={`${project.title} screens`}
      onClose={onClose}
      onClick={(event) => {
        if (!(event.target as Element).closest('button, img')) close();
      }}
      onKeyDown={(event) => {
        if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
        event.preventDefault();
        goTo(index + (event.key === 'ArrowRight' ? 1 : -1));
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none flex-col border-0 bg-black/95 p-0 text-white open:flex"
      style={{ '--screen-h': `min(100dvh - 9.5rem, (100vw - 3rem) / ${screenRatio(project).toFixed(4)})` } as React.CSSProperties}
    >
      <div className="flex items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <p className="text-[15px] font-medium">{project.title}</p>
        <button type="button" autoFocus onClick={close} className="btn btn-outline">
          Close
        </button>
      </div>

      <ul
        ref={rowRef}
        onScroll={(event) => setIndex(Math.round(event.currentTarget.scrollLeft / event.currentTarget.clientWidth))}
        className="screen-row flex min-h-0 grow snap-x snap-mandatory overflow-x-auto overscroll-x-contain scroll-smooth motion-reduce:scroll-auto"
      >
        {project.screens.map((screen) => (
          <li key={screen.src} className="flex w-full shrink-0 snap-center items-center justify-center">
            <div style={{ width: `calc(var(--screen-h) * ${screenRatio(project).toFixed(4)})` }}>
              <ScreenFrame screen={screen} poster={project.poster} sizes="24rem" />
            </div>
          </li>
        ))}
      </ul>

      <div className="flex items-center justify-center gap-4 py-3">
        <button type="button" aria-disabled={index === 0} onClick={() => goTo(index - 1)} className="btn btn-outline aria-disabled:opacity-40">
          Previous
        </button>
        <p aria-live="polite" className="min-w-16 text-center text-[15px] tabular-nums text-white/80">
          {index + 1} of {last + 1}
        </p>
        <button type="button" aria-disabled={index === last} onClick={() => goTo(index + 1)} className="btn btn-outline aria-disabled:opacity-40">
          Next
        </button>
      </div>
    </dialog>,
    document.body,
  );
};
