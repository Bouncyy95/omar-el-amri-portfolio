import React, { useRef } from 'react';
import { createPortal } from 'react-dom';
import { useModalDialog } from '../hooks/useModalDialog';
import type { SkillItem } from './Skills';

interface SkillDialogProps {
  category: string;
  skill: SkillItem;
  /** Runs once the dialog has closed; `contact` is true when "Get in touch" closed it. */
  onClose: (contact: boolean) => void;
}

export const SkillDialog: React.FC<SkillDialogProps> = ({ category, skill, onClose }) => {
  const dialogRef = useModalDialog();
  const contactRef = useRef(false);
  const close = () => dialogRef.current?.close();

  return createPortal(
    <dialog
      ref={dialogRef}
      aria-labelledby="skill-dialog-title"
      onClose={() => onClose(contactRef.current)}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      className="fixed inset-0 m-0 h-dvh w-screen max-h-none max-w-none border-0 bg-black/80 backdrop-blur-md p-4 text-white open:flex items-center justify-center"
    >
      <div className="relative w-full max-w-xl max-h-[85dvh] overflow-y-auto rounded-2xl bg-zinc-950 border border-white/20 p-6 sm:p-8 shadow-2xl">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-white/60 mb-1">{category}</div>
            <h3 id="skill-dialog-title" className="text-2xl font-medium tracking-tight">
              {skill.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="w-11 h-11 shrink-0 -mt-2 -mr-2 rounded-full border border-white/20 hover:border-white/50 flex items-center justify-center text-white/70 hover:text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
          >
            ✕
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4 py-4 my-4 border-y border-white/10 text-xs font-mono">
          <div>
            <span className="text-white/60 block mb-1">Proficiency Level</span>
            <span className="text-white font-medium">{skill.level}</span>
          </div>
          <div>
            <span className="text-white/60 block mb-1">Domain Focus</span>
            <span className="text-white font-medium">{skill.experience}</span>
          </div>
        </div>

        <div className="mb-6">
          <span className="text-xs font-mono uppercase tracking-wider text-white/60 block mb-2">Experience</span>
          <p className="text-sm text-white/80 leading-relaxed">{skill.highlight}</p>
        </div>

        <div className="mb-6">
          <span className="text-xs font-mono uppercase tracking-wider text-white/60 block mb-2">
            Technologies & Modules
          </span>
          <div className="flex flex-wrap gap-2">
            {skill.ecosystem.map((eco) => (
              <span
                key={eco}
                className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-xs font-mono text-white/80"
              >
                {eco}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
          <button
            type="button"
            onClick={close}
            className="min-h-11 px-5 rounded-full border border-white/20 text-sm font-medium hover:border-white/40 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              contactRef.current = true;
              close();
            }}
            className="min-h-11 px-5 rounded-full bg-white text-black text-sm font-medium hover:bg-white/90 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Get in touch
          </button>
        </div>
      </div>
    </dialog>,
    document.body,
  );
};
