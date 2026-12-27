import React from 'react';
import { PROJECTS, type AppScreen } from '../data/projects';
import { StoreLinks } from './StoreLinks';

const stayorb = PROJECTS[0];
const [assistant, guestChat, calendar] = stayorb.screens;

/** Shown at up to 19rem wide beside the intro on large screens, and at 54% of the screen width below it on small ones. */
const PHONE_SIZES = '(min-width: 64rem) 19rem, 54vw';

const Phone: React.FC<{ screen: AppScreen; className: string; priority?: boolean }> = ({ screen, className, priority }) => (
  <div className={`absolute top-0 left-1/2 w-(--w) ${className}`}>
    <div className="phone">
      <img
        src={screen.src}
        srcSet={`${screen.srcSmall} 400w, ${screen.src} 720w`}
        sizes={PHONE_SIZES}
        width={720}
        height={1565}
        alt={screen.alt}
        fetchPriority={priority ? 'high' : 'auto'}
      />
    </div>
  </div>
);

/**
 * The current project: a fan of three StayOrb screens. Everything scales from --w, the width of one phone.
 * On large screens it sits beside the intro with store links. Below lg it fills what is left of the
 * first screen and runs off the bottom edge.
 */
export const StayOrbShowcase: React.FC = () => (
  <figure className="relative mt-6 min-h-28 grow [--w:min(54vw,19rem)] lg:mt-0 lg:flex lg:min-h-0 lg:min-w-0 lg:flex-1 lg:flex-col lg:items-center lg:[--w:min(17.5vw,19rem,calc((100svh-20rem)*0.4722))]">
    {/* One still glow in StayOrb's burgundy */}
    <div
      className="pointer-events-none absolute top-1/2 left-1/2 h-[180%] w-[max(150%,40rem)] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgb(148_38_66/0.55),rgb(148_38_66/0.18)_55%,transparent)]"
      aria-hidden="true"
    />

    <p className="relative mb-5 hidden min-h-8 items-center gap-2 whitespace-nowrap rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3.5 font-mono text-xs uppercase tracking-[0.18em] text-emerald-300 lg:inline-flex">
      <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
      Current project
    </p>

    <div className="absolute inset-x-0 top-0 h-[calc(var(--w)/0.4722)] lg:relative lg:inset-auto lg:w-full">
      <Phone screen={guestChat} className="origin-bottom -translate-x-[108%] -rotate-6 scale-[0.88]" />
      <Phone screen={calendar} className="origin-bottom translate-x-[8%] rotate-6 scale-[0.88]" />
      <Phone screen={assistant} className="-translate-x-1/2" priority />
    </div>

    <figcaption className="relative mt-8 hidden flex-wrap items-center justify-center gap-x-4 gap-y-3 lg:flex">
      <span className="text-base font-medium text-white">StayOrb</span>
      <StoreLinks name="StayOrb" appStoreUrl={stayorb.appStoreUrl} playStoreUrl={stayorb.playStoreUrl} />
    </figcaption>
  </figure>
);
