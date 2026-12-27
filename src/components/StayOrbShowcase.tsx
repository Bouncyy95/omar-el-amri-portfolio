import React from 'react';
import assistantPhone from '../assets/images/stayorb-phone-assistant.webp';
import guestChatPhone from '../assets/images/stayorb-phone-guest-chat.webp';
import { STAYORB_LINKS } from '../data/portfolioData';

const STORES = [
  {
    label: 'App Store',
    href: STAYORB_LINKS.appStore,
    icon: 'M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701',
  },
  {
    label: 'Google Play',
    href: STAYORB_LINKS.googlePlay,
    icon: 'M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594zM1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973zm0 2.067l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z',
  },
];

/**
 * The current project: two overlapping phones with store buttons, shown beside the intro on large screens only.
 * Everything scales from --h, the front phone's height. Below lg the figure is hidden, so a
 * <picture> swaps in a 1px placeholder there; on large screens the phones load eagerly, since
 * the front one is the largest thing on the first screen.
 */
const BLANK_PIXEL = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
const SMALL_SCREENS = '(max-width: 1023px)';
export const StayOrbShowcase: React.FC = () => (
  <figure className="hidden lg:flex flex-1 flex-col items-center [--h:max(20rem,min(58svh,39vw,700px,(100svh-20.5rem)*0.96))]">
    <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3.5 min-h-8 text-xs uppercase tracking-[0.18em] font-mono text-emerald-300 whitespace-nowrap">
      <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
      Current project
    </p>
    <div className="relative h-[calc(var(--h)*1.04)] w-[calc(var(--h)*0.9)]">
      <picture>
        <source media={SMALL_SCREENS} srcSet={BLANK_PIXEL} />
        <img
          src={guestChatPhone}
          width={680}
          height={1436}
          alt="StayOrb guest chat: the AI answers a guest and holds back a late checkout reply until the team approves it"
          className="absolute right-[6%] top-[7%] h-[calc(var(--h)*0.88)] w-auto max-w-none rotate-[6deg] drop-shadow-[0_20px_40px_rgba(0,0,0,0.5)]"
        />
      </picture>
      <picture>
        <source media={SMALL_SCREENS} srcSet={BLANK_PIXEL} />
        <img
          src={assistantPhone}
          width={680}
          height={1436}
          fetchPriority="high"
          alt="StayOrb AI assistant answering an occupancy question with a bar chart by property"
          className="absolute left-[4%] top-[2%] h-[var(--h)] w-auto max-w-none -rotate-2 drop-shadow-[0_24px_50px_rgba(0,0,0,0.75)]"
        />
      </picture>
    </div>
    <figcaption className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-3">
      <span className="text-sm text-white font-medium">StayOrb</span>
      <span className="flex gap-2">
        {STORES.map(({ label, href, icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`StayOrb on ${label === 'App Store' ? 'the App Store' : label}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/40 px-3 min-h-8 text-xs text-white whitespace-nowrap hover:bg-white hover:text-black hover:border-white transition-colors"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d={icon} />
            </svg>
            {label}
          </a>
        ))}
      </span>
    </figcaption>
  </figure>
);
