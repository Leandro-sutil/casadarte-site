import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

function base(props: P) {
  return {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    ...props,
    className: props.className ?? "h-5 w-5",
  };
}

export const IconArrowRight = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 12h16M13 5l7 7-7 7" />
  </svg>
);
export const IconArrowUpRight = (p: P) => (
  <svg {...base(p)}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);
export const IconArrowLeft = (p: P) => (
  <svg {...base(p)}>
    <path d="M20 12H4M11 5l-7 7 7 7" />
  </svg>
);
export const IconChevronDown = (p: P) => (
  <svg {...base(p)}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);
export const IconCart = (p: P) => (
  <svg {...base(p)}>
    <path d="M5 8h14l-1.2 11.2a1.5 1.5 0 0 1-1.5 1.3H7.7a1.5 1.5 0 0 1-1.5-1.3L5 8Z" />
    <path d="M8.5 10V6.5a3.5 3.5 0 0 1 7 0V10" />
  </svg>
);
export const IconMenu = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 7h16M4 12h16M4 17h10" />
  </svg>
);
export const IconX = (p: P) => (
  <svg {...base(p)}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);
export const IconCheck = (p: P) => (
  <svg {...base(p)}>
    <path d="m4.5 12.5 5 5 10-11" />
  </svg>
);
export const IconPlus = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);
export const IconMinus = (p: P) => (
  <svg {...base(p)}>
    <path d="M5 12h14" />
  </svg>
);
export const IconTrash = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 7h16M9 7V5h6v2M6.5 7l.8 12.2A1.5 1.5 0 0 0 8.8 20.5h6.4a1.5 1.5 0 0 0 1.5-1.3L17.5 7" />
  </svg>
);
export const IconStar = (p: P) => (
  <svg {...base({ ...p, fill: "currentColor", stroke: "none" })}>
    <path d="m12 3.6 2.5 5.3 5.8.8-4.2 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.2-4 5.8-.8L12 3.6Z" />
  </svg>
);
export const IconShield = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 3.2 19 6v5.4c0 4.3-2.8 7.8-7 9.4-4.2-1.6-7-5.1-7-9.4V6l7-2.8Z" />
    <path d="m8.8 12.2 2.2 2.2 4.3-4.5" />
  </svg>
);
export const IconTruck = (p: P) => (
  <svg {...base(p)}>
    <path d="M3 6.5h11v10H3zM14 9.5h4l3 3.2v3.8h-7" />
    <circle cx="7.2" cy="17.5" r="1.8" />
    <circle cx="17.2" cy="17.5" r="1.8" />
  </svg>
);
export const IconSample = (p: P) => (
  <svg {...base(p)}>
    <rect x="4" y="4" width="7" height="10" rx="1" />
    <rect x="13" y="7" width="7" height="10" rx="1" />
    <rect x="8" y="14" width="7" height="6" rx="1" />
  </svg>
);
export const IconReturn = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 9a8 8 0 0 1 14.5-3.5L20 7M20 4v4h-4" />
    <path d="M20 15a8 8 0 0 1-14.5 3.5L4 17M4 20v-4h4" />
  </svg>
);
export const IconRuler = (p: P) => (
  <svg {...base(p)}>
    <path d="m3.5 15.5 12-12 5 5-12 12z" />
    <path d="m8 11 1.5 1.5M11 8l1.5 1.5M14 5l1.5 1.5" />
  </svg>
);
export const IconSparkle = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 3.5c.6 4.3 2.7 6.4 7 7-4.3.6-6.4 2.7-7 7-.6-4.3-2.7-6.4-7-7 4.3-.6 6.4-2.7 7-7Z" />
    <path d="M19 16.5c.25 1.7 1.05 2.5 2.75 2.75-1.7.25-2.5 1.05-2.75 2.75-.25-1.7-1.05-2.5-2.75-2.75 1.7-.25 2.5-1.05 2.75-2.75Z" />
  </svg>
);
export const IconLightbulb = (p: P) => (
  <svg {...base(p)}>
    <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.8 10.6c.7.6 1.1 1.4 1.3 2.4h5c.2-1 .6-1.8 1.3-2.4A6 6 0 0 0 12 3Z" />
  </svg>
);
export const IconSliders = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 7h9M17 7h3M4 17h3M11 17h9M4 12h16" />
    <circle cx="15" cy="7" r="1.8" />
    <circle cx="9" cy="17" r="1.8" />
  </svg>
);
export const IconLock = (p: P) => (
  <svg {...base(p)}>
    <rect x="5" y="10.5" width="14" height="9.5" rx="2" />
    <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5M12 14.5v2" />
  </svg>
);
export const IconGlobe = (p: P) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M3.5 12h17M12 3.5c2.5 2.3 3.8 5.2 3.8 8.5s-1.3 6.2-3.8 8.5c-2.5-2.3-3.8-5.2-3.8-8.5S9.5 5.8 12 3.5Z" />
  </svg>
);
export const IconMail = (p: P) => (
  <svg {...base(p)}>
    <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
    <path d="m4 7 8 6 8-6" />
  </svg>
);
export const IconPhone = (p: P) => (
  <svg {...base(p)}>
    <path d="M6.5 3.8 9 4.3l1.2 4-2 1.5a12 12 0 0 0 6 6l1.5-2 4 1.2.5 2.5a1.6 1.6 0 0 1-1.5 2A16.5 16.5 0 0 1 4.5 5.3a1.6 1.6 0 0 1 2-1.5Z" />
  </svg>
);
export const IconPin = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 21s7-5.5 7-11.5a7 7 0 1 0-14 0C5 15.5 12 21 12 21Z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);
export const IconClock = (p: P) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </svg>
);
export const IconWallet = (p: P) => (
  <svg {...base(p)}>
    <rect x="3.5" y="6" width="17" height="12.5" rx="2.5" />
    <path d="M3.5 10h17M15.5 14h2" />
  </svg>
);
export const IconWhatsapp = (p: P) => (
  <svg {...base({ ...p, stroke: "none", fill: "currentColor" })}>
    <path d="M12 2.8a9.1 9.1 0 0 0-7.8 13.8L3 21.2l4.7-1.2A9.1 9.1 0 1 0 12 2.8Zm0 1.8a7.3 7.3 0 0 1 0 14.6 7.2 7.2 0 0 1-3.7-1l-.4-.2-2.6.7.7-2.5-.3-.4A7.3 7.3 0 0 1 12 4.6Zm-2.8 3.6c-.2 0-.5.1-.7.3-.3.3-.7.8-.7 1.5 0 .8.5 1.6 1.7 2.8 1.2 1.1 2.4 1.9 3.6 1.9.8 0 1.5-.3 1.8-.8.2-.3.3-.7.2-1l-.1-.3-1.4-.7c-.2-.1-.4 0-.5.2l-.4.6c-.1.1-.2.2-.4.1a5.6 5.6 0 0 1-2.5-2.4c-.1-.2 0-.3.1-.4l.5-.5c.1-.2.1-.3 0-.5l-.6-1.2c-.1-.2-.3-.3-.6-.3Z" />
  </svg>
);
export const IconLeaf = (p: P) => (
  <svg {...base(p)}>
    <path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14" />
    <path d="M5 19c3-4 6.5-7 11-9" />
  </svg>
);
export const IconGift = (p: P) => (
  <svg {...base(p)}>
    <rect x="4" y="9" width="16" height="11" rx="1.5" />
    <path d="M3 9h18M12 9v11M12 9c-2.5 0-4.5-1-4.5-2.8C7.5 4.8 8.9 4 10 4c1.8 0 2 3 2 5Zm0 0c2.5 0 4.5-1 4.5-2.8C16.5 4.8 15.1 4 14 4c-1.8 0-2 3-2 5Z" />
  </svg>
);
