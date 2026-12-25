import React from 'react';
import { createPortal } from 'react-dom';
import { useModalDialog } from '../hooks/useModalDialog';
import type { Project } from './Projects';

export function ProjectImageLightbox({ project, onClose }: {
  project: Project;
  onClose: () => void;
}) {
  const dialogRef = useModalDialog();

  return createPortal(
    <dialog
      ref={dialogRef}
      aria-label={`${project.title} photo`}
      onClose={onClose}
      onClick={event => {
        if (event.target === event.currentTarget) dialogRef.current?.close();
      }}
      className="project-image-dialog fixed inset-0 m-0 h-dvh w-screen max-h-none max-w-none border-0 bg-black/90 p-4 pt-20 sm:p-10 sm:pt-20 backdrop:bg-black/80 open:flex items-center justify-center"
    >
      <button
        type="button"
        autoFocus
        onClick={() => dialogRef.current?.close()}
        aria-label="Close expanded photo"
        className="absolute right-4 top-4 rounded-full border border-white/30 bg-black/70 min-h-11 px-4 text-white hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white"
      >
        Close ✕
      </button>
      <img
        src={project.image}
        alt={project.imageAlt}
        className="max-h-full max-w-full object-contain"
      />
    </dialog>,
    document.body,
  );
}
