"use client";

import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement> & { size?: number };

const base = (p: P) => {
  const { size = 20, ...rest } = p;
  return {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "currentColor",
    xmlns: "http://www.w3.org/2000/svg",
    "aria-hidden": true,
    ...rest,
  } as SVGProps<SVGSVGElement>;
};

const stroke = (p: P) => {
  const { size = 20, ...rest } = p;
  return {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    xmlns: "http://www.w3.org/2000/svg",
    "aria-hidden": true,
    ...rest,
  } as SVGProps<SVGSVGElement>;
};

export const IconPlay = (p: P) => (
  <svg {...base(p)}>
    <path d="M7.5 4.6c0-.9 1-1.4 1.7-.9l9 6.5c.7.5.7 1.6 0 2.1l-9 6.5c-.7.5-1.7 0-1.7-.9V4.6z" />
  </svg>
);
export const IconPause = (p: P) => (
  <svg {...base(p)}>
    <rect x="6" y="4" width="4" height="16" rx="1" />
    <rect x="14" y="4" width="4" height="16" rx="1" />
  </svg>
);
export const IconPrev = (p: P) => (
  <svg {...base(p)}>
    <rect x="4" y="4" width="3" height="16" rx="1" />
    <path d="M20 5.3c0-.9-1-1.4-1.7-.9l-9.1 6.2c-.6.4-.6 1.3 0 1.7l9.1 6.2c.7.5 1.7 0 1.7-.9V5.3z" />
  </svg>
);
export const IconNext = (p: P) => (
  <svg {...base(p)}>
    <rect x="17" y="4" width="3" height="16" rx="1" />
    <path d="M4 5.3c0-.9 1-1.4 1.7-.9l9.1 6.2c.6.4.6 1.3 0 1.7L5.7 18.5c-.7.5-1.7 0-1.7-.9V5.3z" />
  </svg>
);
export const IconShuffle = (p: P) => (
  <svg {...stroke(p)}>
    <path d="M16 3h5v5" />
    <path d="M4 20 21 3" />
    <path d="M21 16v5h-5" />
    <path d="M15 15l6 6" />
    <path d="M4 4l5 5" />
  </svg>
);
export const IconRepeat = (p: P) => (
  <svg {...stroke(p)}>
    <path d="m17 2 4 4-4 4" />
    <path d="M3 11v-1a4 4 0 0 1 4-4h14" />
    <path d="m7 22-4-4 4-4" />
    <path d="M21 13v1a4 4 0 0 1-4 4H3" />
  </svg>
);
export const IconRepeatOne = (p: P) => (
  <svg {...stroke(p)}>
    <path d="m17 2 4 4-4 4" />
    <path d="M3 11v-1a4 4 0 0 1 4-4h14" />
    <path d="m7 22-4-4 4-4" />
    <path d="M21 13v1a4 4 0 0 1-4 4H3" />
    <path d="M11 10h1v5" strokeWidth={1.6} />
  </svg>
);
export const IconHeart = (p: P) => (
  <svg {...stroke(p)}>
    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
  </svg>
);
export const IconHeartFill = (p: P) => (
  <svg {...base(p)}>
    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
  </svg>
);
export const IconVolume = (p: P) => (
  <svg {...stroke(p)}>
    <path d="M11 5 6 9H2v6h4l5 4V5z" />
    <path d="M15.5 8.5a5 5 0 0 1 0 7" />
    <path d="M18.5 5.5a9 9 0 0 1 0 13" />
  </svg>
);
export const IconVolumeLow = (p: P) => (
  <svg {...stroke(p)}>
    <path d="M11 5 6 9H2v6h4l5 4V5z" />
    <path d="M15.5 8.5a5 5 0 0 1 0 7" />
  </svg>
);
export const IconMute = (p: P) => (
  <svg {...stroke(p)}>
    <path d="M11 5 6 9H2v6h4l5 4V5z" />
    <path d="m16 9 5 6" />
    <path d="m21 9-5 6" />
  </svg>
);
export const IconHome = (p: P) => (
  <svg {...base(p)}>
    <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5z" />
  </svg>
);
export const IconSearch = (p: P) => (
  <svg {...stroke(p)}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);
export const IconLibrary = (p: P) => (
  <svg {...base(p)}>
    <rect x="3" y="4" width="4" height="16" rx="1" />
    <rect x="9" y="4" width="4" height="16" rx="1" />
    <rect x="15" y="4" width="6" height="16" rx="1" transform="rotate(6 18 12)" />
  </svg>
);
export const IconPlus = (p: P) => (
  <svg {...stroke(p)}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);
export const IconArrowLeft = (p: P) => (
  <svg {...stroke(p)}>
    <path d="m15 18-6-6 6-6" />
  </svg>
);
export const IconArrowRight = (p: P) => (
  <svg {...stroke(p)}>
    <path d="m9 18 6-6-6-6" />
  </svg>
);
export const IconMore = (p: P) => (
  <svg {...base(p)}>
    <circle cx="5" cy="12" r="1.7" />
    <circle cx="12" cy="12" r="1.7" />
    <circle cx="19" cy="12" r="1.7" />
  </svg>
);
export const IconQueue = (p: P) => (
  <svg {...stroke(p)}>
    <path d="M4 6h11M4 12h11M4 18h7" />
    <path d="M18 10v8" />
    <circle cx="18" cy="19.5" r="1.5" />
  </svg>
);
export const IconClock = (p: P) => (
  <svg {...stroke(p)}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);
export const IconDevice = (p: P) => (
  <svg {...stroke(p)}>
    <rect x="3" y="4" width="18" height="12" rx="2" />
    <path d="M8 20h8M12 16v4" />
  </svg>
);
export const IconExpand = (p: P) => (
  <svg {...stroke(p)}>
    <path d="M4 9V4h5M20 15v5h-5M15 4h5v5M9 20H4v-5" />
  </svg>
);
export const IconMic = (p: P) => (
  <svg {...stroke(p)}>
    <rect x="9" y="2" width="6" height="12" rx="3" />
    <path d="M5 11a7 7 0 0 0 14 0M12 18v4" />
  </svg>
);
export const IconMusic = (p: P) => (
  <svg {...base(p)}>
    <path d="M9 18.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0zm0 0V6l11-2v11.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0" />
  </svg>
);
export const IconCheck = (p: P) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="10" />
    <path
      d="m7.5 12.2 3 3 6-6.4"
      fill="none"
      stroke="var(--bg, #000)"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
export const IconClose = (p: P) => (
  <svg {...stroke(p)}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);
export const IconTrend = (p: P) => (
  <svg {...base(p)}>
    <path d="M3 17 9 11l4 4 8-8v5h-2V9.4l-6 6-4-4-5.4 5.4L3 17z" />
  </svg>
);
export const IconDownload = (p: P) => (
  <svg {...stroke(p)}>
    <path d="M12 3v12m0 0 4-4m-4 4-4-4" />
    <path d="M4 19h16" />
  </svg>
);
export const IconSettings = (p: P) => (
  <svg {...stroke(p)}>
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3h.1A1.7 1.7 0 0 0 10 3.1V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9v.1a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
  </svg>
);
export const IconList = (p: P) => (
  <svg {...stroke(p)}>
    <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />
  </svg>
);
export const IconSparkle = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 2.5 14 9l5.5 2-5.5 2L12 20.5 10 13 4.5 11 10 9l2-6.5z" />
  </svg>
);
