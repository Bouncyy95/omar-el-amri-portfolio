import React from 'react';
import type { AppScreen, Project } from '../data/projects';

/** Width divided by height of the phone frame drawn by `.phone` in index.css. */
const PHONE_RATIO = 0.4722;

export const screenRatio = (project: Project) =>
  project.poster ? project.poster.width / project.poster.height : PHONE_RATIO;

interface ScreenFrameProps {
  screen: AppScreen;
  poster?: Project['poster'];
  /** Displayed width, so the browser can pick the smaller file where there is one. */
  sizes: string;
  className?: string;
}

/** One app screen as wide as its parent: in a phone frame, or as it is when it is store artwork. */
export const ScreenFrame: React.FC<ScreenFrameProps> = ({ screen, poster, sizes, className = '' }) => {
  const image = (
    <img
      src={screen.src}
      srcSet={screen.srcSmall ? `${screen.srcSmall} 400w, ${screen.src} 720w` : undefined}
      sizes={screen.srcSmall ? sizes : undefined}
      alt={screen.alt}
      width={poster?.width ?? 720}
      height={poster?.height ?? 1565}
      loading="lazy"
      draggable={false}
      className={poster ? `block h-auto w-full ${poster.seamless ? '' : 'rounded-[1.1rem]'}` : undefined}
    />
  );
  return poster ? <div className={className}>{image}</div> : <div className={`phone ${className}`}>{image}</div>;
};
