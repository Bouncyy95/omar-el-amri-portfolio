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
      className="fixed inset-0 m-0 h-dvh w-screen max-h-none max-w-none items-center justify-center border-0 bg-black/90 p-4 pt-20 open:flex sm:p-10 sm:pt-20"
    >
      <button
        type="button"
        autoFocus
        onClick={() => dialogRef.current?.close()}
        aria-label="Close expanded photo"
        className="btn btn-outline absolute right-4 top-4 bg-black/70"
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
