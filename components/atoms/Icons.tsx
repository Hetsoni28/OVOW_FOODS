/**
 * OVOW FOODS — Hand-Crafted SVG Icon Library
 * All icons drawn by hand. No external icon library used.
 * Each icon accepts standard SVG props + optional className and size.
 */

import { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & {
  size?: number;
  className?: string;
};

const defaults = (size = 20) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  // Decorative by default — icons sit next to visible text or inside a labelled
  // button. Pass aria-hidden={false} + aria-label for a standalone meaningful icon.
  "aria-hidden": true,
  focusable: "false" as const,
});

export function IconShoppingBag({ size = 20, className, ...p }: IconProps) {
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 01-8 0" />
    </svg>
  );
}

export function IconPlus({ size = 20, className, ...p }: IconProps) {
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

export function IconMinus({ size = 20, className, ...p }: IconProps) {
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

export function IconCheck({ size = 20, className, ...p }: IconProps) {
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export function IconCheckCircle({ size = 20, className, ...p }: IconProps) {
  // Check in a circle
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <circle cx="12" cy="12" r="9.25" />
      <path d="m8 12.3 2.7 2.7L16.2 9.4" />
    </svg>
  );
}

export function IconChili({ size = 20, className, ...p }: IconProps) {
  return (
    <svg aria-hidden="true" focusable="false" width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} {...p}>
      {/* Curved green stem */}
      <path
        d="M12 4C12 4 12 2.5 13.5 2C14.5 1.5 15.5 2 15.5 2"
        stroke="#16a34a"
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
      />
      {/* Green calyx / cap at base of stem */}
      <path
        d="M10.5 6.5C10.5 6.5 11.5 5 13 5C13.8 5 14.5 5.5 14.5 5.5"
        stroke="#16a34a"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
      {/* Red chili body - elongated curved pepper shape pointing down-right */}
      <path
        d="M13 6C13.5 6 14.5 6.5 15 7.5C16 9.5 16 12 15 14.5C14 17 12.5 19 11 20C9.5 21 8 21 7.5 20C7 19 7.5 17.5 9 16C10.5 14.5 11.5 12.5 11.5 10.5C11.5 8.5 11 7 11 7C11 7 12 6 13 6Z"
        fill="#dc2626"
        stroke="#b91c1c"
        strokeWidth="0.5"
      />
      {/* Highlight line for realism */}
      <path
        d="M12.5 8C12.5 8 13.5 9.5 13.5 12"
        stroke="#ef4444"
        strokeWidth="0.8"
        strokeLinecap="round"
        fill="none"
        opacity="0.7"
      />
    </svg>
  );
}

export function IconX({ size = 20, className, ...p }: IconProps) {
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

export function IconArrowRight({ size = 20, className, ...p }: IconProps) {
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

export function IconArrowLeft({ size = 20, className, ...p }: IconProps) {
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <line x1="19" y1="12" x2="5" y2="12" />
      <polyline points="12 19 5 12 12 5" />
    </svg>
  );
}

export function IconChevronRight({ size = 20, className, ...p }: IconProps) {
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}

export function IconChevronDown({ size = 20, className, ...p }: IconProps) {
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

export function IconChevronUp({ size = 20, className, ...p }: IconProps) {
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <polyline points="18 15 12 9 6 15" />
    </svg>
  );
}

export function IconChevronLeft({ size = 20, className, ...p }: IconProps) {
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <polyline points="15 18 9 12 15 6" />
    </svg>
  );
}

export function IconStar({ size = 20, className, ...p }: IconProps) {
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

export function IconMapPin({ size = 20, className, ...p }: IconProps) {
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export function IconPhone({ size = 20, className, ...p }: IconProps) {
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.68A2 2 0 012 1h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
    </svg>
  );
}

export function IconMail({ size = 20, className, ...p }: IconProps) {
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}

export function IconClock({ size = 20, className, ...p }: IconProps) {
  return (
    // Elegant hourglass — premium metaphor for prep time
    <svg {...defaults(size)} className={className} {...p}>
      {/* Top & bottom bars */}
      <path d="M6 3h12" strokeLinecap="round" />
      <path d="M6 21h12" strokeLinecap="round" />
      {/* Hourglass body */}
      <path d="M6 3c0 5 6 7 6 9s-6 4-6 9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M18 3c0 5-6 7-6 9s6 4 6 9" strokeLinecap="round" strokeLinejoin="round" />
      {/* Sand dot in middle */}
      <circle cx="12" cy="12" r="1" fill="currentColor" strokeWidth="0" />
    </svg>
  );
}

export function IconCalendar({ size = 20, className, ...p }: IconProps) {
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}

export function IconTruck({ size = 20, className, ...p }: IconProps) {
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <rect x="1" y="3" width="15" height="13" />
      <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
      <circle cx="5.5" cy="18.5" r="2.5" />
      <circle cx="18.5" cy="18.5" r="2.5" />
    </svg>
  );
}

export function IconUser({ size = 20, className, ...p }: IconProps) {
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

export function IconSearch({ size = 20, className, ...p }: IconProps) {
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

export function IconMenu({ size = 20, className, ...p }: IconProps) {
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

export function IconSquareMenu({ size = 20, className, ...p }: IconProps) {
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M7 8h10" />
      <path d="M7 12h10" />
      <path d="M7 16h10" />
    </svg>
  );
}

export function IconPlay({ size = 20, className, ...p }: IconProps) {
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <polygon points="5 3 19 12 5 21 5 3" />
    </svg>
  );
}

export function IconVolume2({ size = 20, className, ...p }: IconProps) {
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <path d="M19.07 4.93a10 10 0 010 14.14M15.54 8.46a5 5 0 010 7.07" />
    </svg>
  );
}

export function IconVolumeX({ size = 20, className, ...p }: IconProps) {
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <line x1="23" y1="9" x2="17" y2="15" />
      <line x1="17" y1="9" x2="23" y2="15" />
    </svg>
  );
}


/**
 * IconTrophy — clean trophy cup for Bestseller badge.
 * Cup body with two handles, stem, wide base, filled star inside.
 * strokeWidth 1.9, round caps, 24×24 viewBox.
 */
export function IconTrophy({ size = 20, className, ...p }: IconProps) {
  return (
    <svg aria-hidden="true" focusable="false"
      width={size} height={size} viewBox="0 0 24 24"
      fill="none" stroke="currentColor"
      strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"
      className={className} {...p}
    >
      {/* Cup body */}
      <path d="M8 3 H16 L15 13 Q14 16 12 16 Q10 16 9 13 Z" />
      {/* Left handle */}
      <path d="M8 5 Q4 5.5 4 9 Q4 12 8 12" />
      {/* Right handle */}
      <path d="M16 5 Q20 5.5 20 9 Q20 12 16 12" />
      {/* Stem */}
      <line x1="12" y1="16" x2="12" y2="20" />
      {/* Base */}
      <line x1="8" y1="20" x2="16" y2="20" strokeWidth="2.2" />
      {/* Filled star inside cup */}
      <path
        d="M12 6 L12.5 8 L14.5 8 L13 9.5 L13.6 11.5 L12 10.3 L10.4 11.5 L11 9.5 L9.5 8 L11.5 8 Z"
        fill="currentColor" stroke="none"
      />
    </svg>
  );
}

/** IconFlame — backward-compat alias for IconTrophy */
export function IconFlame({ size = 20, className, ...p }: IconProps) {
  // Flame — hot / spicy / trending
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <path d="M12 2.5c.6 3.1 4.5 5.2 4.5 9.6A4.5 4.5 0 0 1 12 16.6a4.5 4.5 0 0 1-4.5-4.5c0-1.7.7-3 1.6-4 .1 1.5.9 2.4 1.9 2.6C10.6 8 10.9 5 12 2.5z" />
      <path d="M12 21.5a6.3 6.3 0 0 0 6.3-6.3" />
      <path d="M5.7 15.2a6.3 6.3 0 0 0 6.3 6.3" />
    </svg>
  );
}


export function IconLeaf({ size = 20, className, ...p }: IconProps) {
  // Leaf — pure vegetarian
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <path d="M20 3.5C10 3.5 4.5 8.8 4.5 15.2c0 1.7.4 3.3 1 4.8 6.5 0 14.5-3.2 14.5-16.5z" />
      <path d="M4 21c3-5.6 7-9.3 11.5-12" />
    </svg>
  );
}

export function IconShieldCheck({ size = 20, className, ...p }: IconProps) {
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <polyline points="9 12 11 14 15 10" />
    </svg>
  );
}

export function IconPackage({ size = 20, className, ...p }: IconProps) {
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <line x1="16.5" y1="9.4" x2="7.5" y2="4.21" />
      <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 002 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" />
      <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
      <line x1="12" y1="22.08" x2="12" y2="12" />
    </svg>
  );
}

export function IconCopy({ size = 20, className, ...p }: IconProps) {
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
    </svg>
  );
}

export function IconNavigation({ size = 20, className, ...p }: IconProps) {
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <polygon points="3 11 22 2 13 21 11 13 3 11" />
    </svg>
  );
}

export function IconExternalLink({ size = 20, className, ...p }: IconProps) {
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

export function IconAlertCircle({ size = 20, className, ...p }: IconProps) {
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  );
}

export function IconAlertTriangle({ size = 20, className, ...p }: IconProps) {
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  );
}

export function IconLoader({ size = 20, className, ...p }: IconProps) {
  return (
    <svg {...defaults(size)} className={`animate-spin ${className ?? ""}`} {...p}>
      <line x1="12" y1="2" x2="12" y2="6" />
      <line x1="12" y1="18" x2="12" y2="22" />
      <line x1="4.93" y1="4.93" x2="7.76" y2="7.76" />
      <line x1="16.24" y1="16.24" x2="19.07" y2="19.07" />
      <line x1="2" y1="12" x2="6" y2="12" />
      <line x1="18" y1="12" x2="22" y2="12" />
      <line x1="4.93" y1="19.07" x2="7.76" y2="16.24" />
      <line x1="16.24" y1="7.76" x2="19.07" y2="4.93" />
    </svg>
  );
}

export function IconQrCode({ size = 20, className, ...p }: IconProps) {
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
      <rect x="14" y="14" width="3" height="3" />
      <rect x="18" y="14" width="3" height="3" />
      <rect x="14" y="18" width="3" height="3" />
      <rect x="18" y="18" width="3" height="3" />
      <rect x="5" y="5" width="3" height="3" fill="currentColor" stroke="none" />
      <rect x="16" y="5" width="3" height="3" fill="currentColor" stroke="none" />
      <rect x="5" y="16" width="3" height="3" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconDownload({ size = 20, className, ...p }: IconProps) {
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}

export function IconShare({ size = 20, className, ...p }: IconProps) {
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
      <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
    </svg>
  );
}

export function IconSmartphone({ size = 20, className, ...p }: IconProps) {
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
      <line x1="12" y1="18" x2="12.01" y2="18" />
    </svg>
  );
}

export function IconBanknote({ size = 20, className, ...p }: IconProps) {
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <rect x="2" y="6" width="20" height="12" rx="2" />
      <circle cx="12" cy="12" r="2" />
      <path d="M6 12h.01M18 12h.01" />
    </svg>
  );
}

export function IconReceipt({ size = 20, className, ...p }: IconProps) {
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1-2-1z" />
      <line x1="8" y1="9" x2="16" y2="9" />
      <line x1="8" y1="13" x2="16" y2="13" />
      <line x1="8" y1="17" x2="12" y2="17" />
    </svg>
  );
}

export function IconReceiptText({ size = 20, className, ...p }: IconProps) {
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1-2-1z" />
      <line x1="8" y1="9" x2="16" y2="9" />
      <line x1="8" y1="13" x2="16" y2="13" />
      <line x1="8" y1="17" x2="12" y2="17" />
    </svg>
  );
}

export function IconMessageSquare({ size = 20, className, ...p }: IconProps) {
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
    </svg>
  );
}

export function IconScale({ size = 20, className, ...p }: IconProps) {
  // Kitchen weighing scale (plate on top, dial on the body) — portion size
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <path d="M4 5.5h16" />
      <path d="M12 5.5v3" />
      <path d="M6.5 8.5h11a2 2 0 0 1 2 2.2l-.9 8.3a2 2 0 0 1-2 1.8H7.4a2 2 0 0 1-2-1.8l-.9-8.3a2 2 0 0 1 2-2.2z" />
      <circle cx="12" cy="14.5" r="3" />
      <path d="m12 14.5 1.4-1.4" />
    </svg>
  );
}

export function IconSlidersHorizontal({ size = 20, className, ...p }: IconProps) {
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <line x1="21" y1="4" x2="14" y2="4" />
      <line x1="10" y1="4" x2="3" y2="4" />
      <line x1="21" y1="12" x2="12" y2="12" />
      <line x1="8" y1="12" x2="3" y2="12" />
      <line x1="21" y1="20" x2="16" y2="20" />
      <line x1="12" y1="20" x2="3" y2="20" />
      <line x1="14" y1="2" x2="14" y2="6" />
      <line x1="8" y1="10" x2="8" y2="14" />
      <line x1="16" y1="18" x2="16" y2="22" />
    </svg>
  );
}

export function IconChefHat({ size = 20, className, ...p }: IconProps) {
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <path d="M6 13.87A4 4 0 017.41 6a5.11 5.11 0 0111.18 0A4 4 0 0118 13.87V21H6z" />
      <line x1="6" y1="17" x2="18" y2="17" />
    </svg>
  );
}

export function IconUtensilsCrossed({ size = 20, className, ...p }: IconProps) {
  // Fork and knife (not crossed — reads clearly at small sizes)
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <path d="M5.5 2.5v6a2.5 2.5 0 0 0 5 0v-6" />
      <path d="M8 2.5v19" />
      <path d="M18.5 15.5V2.5a4.5 4.5 0 0 0-4 4.5v6.5a2 2 0 0 0 2 2h2z" />
      <path d="M18.5 15.5v6" />
    </svg>
  );
}

export function IconImages({ size = 20, className, ...p }: IconProps) {
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <polyline points="21 15 16 10 5 21" />
    </svg>
  );
}

export function IconInstagram({ size = 20, className, ...p }: IconProps) {
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export function IconFacebook({ size = 20, className, ...p }: IconProps) {
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
    </svg>
  );
}

export function IconHome({ size = 20, className, ...p }: IconProps) {
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );
}

export function IconBellOff({ size = 20, className, ...p }: IconProps) {
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <path d="M13.73 21a2 2 0 01-3.46 0M18.63 13A17.89 17.89 0 0118 8M6.26 6.26A5.86 5.86 0 006 8c0 7-3 9-3 9h14M18 8a6 6 0 00-9.33-5" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  );
}

export function IconTrash({ size = 20, className, ...p }: IconProps) {
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
      <path d="M10 11v6M14 11v6" />
      <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2" />
    </svg>
  );
}

export function IconSparkles({ size = 20, className, ...p }: IconProps) {
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z" />
      <path d="M5 17l.75 2.25L8 20l-2.25.75L5 23l-.75-2.25L2 20l2.25-.75L5 17z" />
      <path d="M19 3l.6 1.8L21.4 5.4l-1.8.6L19 8l-.6-1.8L16.6 5.4l1.8-.6L19 3z" />
    </svg>
  );
}

export function IconBell({ size = 20, className, ...p }: IconProps) {
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 01-3.46 0" />
    </svg>
  );
}

export function IconCamera({ size = 20, className, ...p }: IconProps) {
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
      <circle cx="12" cy="13" r="4" />
    </svg>
  );
}

// ── Availability Status Icons ────────────────────────────────────────────────

/** 🟢 Available — filled green circle with animated outer ping ring */
export function IconStatusAvailable({ size = 12, className }: { size?: number; className?: string }) {
  return (
    <span
      className={`relative inline-flex items-center justify-center shrink-0 ${className ?? ""}`}
      style={{ width: size, height: size }}
    >
      {/* Ping animation ring */}
      <span
        className="absolute inline-flex rounded-full bg-[#2E7D4F] opacity-50 animate-ping"
        style={{ width: size, height: size }}
      />
      {/* Solid filled circle */}
      <svg aria-hidden="true" focusable="false" width={size} height={size} viewBox="0 0 12 12" fill="none" className="relative z-10">
        <circle cx="6" cy="6" r="5.5" fill="#2E7D4F" />
        {/* White check mark */}
        <polyline
          points="3.5,6.2 5.2,8 8.5,4"
          stroke="white"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    </span>
  );
}

/** 🟠 Limited — amber circle with exclamation mark */
export function IconStatusLimited({ size = 12, className }: { size?: number; className?: string }) {
  return (
    <svg aria-hidden="true" focusable="false" width={size} height={size} viewBox="0 0 12 12" fill="none" className={`shrink-0 ${className ?? ""}`}>
      {/* Outer filled amber circle */}
      <circle cx="6" cy="6" r="5.5" fill="#F59E0B" />
      {/* Exclamation mark stem */}
      <line x1="6" y1="3.5" x2="6" y2="6.8" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
      {/* Exclamation mark dot */}
      <circle cx="6" cy="8.5" r="0.75" fill="white" />
    </svg>
  );
}

/** 🔴 Sold Out — red circle with X mark */
export function IconStatusSoldOut({ size = 12, className }: { size?: number; className?: string }) {
  return (
    <svg aria-hidden="true" focusable="false" width={size} height={size} viewBox="0 0 12 12" fill="none" className={`shrink-0 ${className ?? ""}`}>
      {/* Outer filled red circle */}
      <circle cx="6" cy="6" r="5.5" fill="#DC2626" />
      {/* X strokes */}
      <line x1="4" y1="4" x2="8" y2="8" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="8" y1="4" x2="4" y2="8" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/**
 * IconKidsSpecial — real chef hat (toque) + 4-point star.
 * Puffed cloud crown, narrow column, wide flat brim + filled star.
 * strokeWidth 1.9, round caps, 24×24 viewBox.
 */
export function IconKidsSpecial({ size = 20, className, ...p }: IconProps) {
  // Kids special — a lollipop
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <circle cx="12" cy="9" r="5.5" />
      <path d="M12 14.5V22" />
      <path d="M12 6.2a2.8 2.8 0 0 1 2.8 2.8" />
      <path d="M9.3 9a2.7 2.7 0 0 1 2.7-2.8" />
    </svg>
  );
}

/**
 * IconPreOrder — plate/cloche + clock badge.
 * Dome with handle nub + plate rim. Small clock overlaid bottom-right.
 * Clearly reads as "order ahead / scheduled delivery".
 * strokeWidth 1.9, round caps, 24×24 viewBox.
 */
export function IconPreOrder({ size = 20, className, ...p }: IconProps) {
  // Pre-order — calendar with a clock
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <rect x="3" y="4.5" width="13" height="13" rx="2" />
      <path d="M3 8.5h13M7 2.8v3.4M12 2.8v3.4" />
      <circle cx="17" cy="17" r="4.5" fill="var(--icon-bg, white)" />
      <path d="M17 15v2.2l1.4 1" />
    </svg>
  );
}

/**
 * IconSignatureDish — full upper-body chef person.
 * Proper chef toque, double-breasted jacket, small collar & buttons.
 * Friendly, clean appearance, no cartoon look.
 * strokeWidth 1.9, round caps, 24×24 viewBox.
 */
export function IconSignatureDish({ size = 20, className, ...p }: IconProps) {
  // Signature dish — a serving cloche
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <path d="M3.5 16.5a8.5 8.5 0 0 1 17 0" />
      <path d="M2.5 16.5h19" />
      <path d="M4.5 19.5h15" />
      <path d="M12 5.2V8" />
      <circle cx="12" cy="4.3" r="1.1" />
    </svg>
  );
}

/**
 * IconBestsellerFire — combination trophy + upward trending streak.
 * Two styles available; use Trophy for default. This is the animated-flame variant.
 */
export function IconBestsellerFire({ size = 20, className, ...p }: IconProps) {
  // Bestseller — a full flame with an inner flame
  return (
    <svg {...defaults(size)} className={className} {...p}>
      <path d="M12 2.8c.7 3.3 5.3 5.4 5.3 10.4a5.3 5.3 0 0 1-10.6 0c0-2.1.9-3.7 2-4.9.1 1.8 1 2.9 2.3 3.2C10.5 9.1 10.8 5.6 12 2.8z" />
      <path d="M12 14.6c-1 .9-1.6 1.8-1.6 2.8a1.6 1.6 0 0 0 3.2 0c0-1-.6-1.9-1.6-2.8z" />
    </svg>
  );
}


// ── Swaminarayan Icon ─────────────────────────────────────────────────────────

/**
 * Redesigned Swaminarayan icon — bold 8-point mandala outer ring, fat 6-petal
 * lotus, curved Urdhvapundra tilak stripes, saffron chandlo with specular
 * highlight. Reads clearly at any size ≥ 24 px.
 */
export function IconSwaminarayan({ size = 24, className }: { size?: number; className?: string }) {
  // Swaminarayan tilak-chandlo: U-shaped chandan tilak with a red kumkum dot,
  // on a saffron disc. Bold, simple shapes so it reads at 12px (cart) and 32px.
  return (
    <svg aria-hidden="true" focusable="false" width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <circle cx="12" cy="12" r="11.5" fill="#E56B1F" />
      <circle cx="12" cy="12" r="11.5" fill="url(#swami-glow)" />
      <circle cx="12" cy="12" r="9.9" stroke="#FFD27A" strokeWidth=".9" />
      {/* chandan tilak — U with arms tapering to points, as applied on the forehead */}
      <path d="M8.1 4.6 9.7 5.4v6.7c0 1.8.9 3 2.3 3s2.3-1.2 2.3-3V5.4l1.6-.8v7.7c0 3-1.6 4.9-3.9 4.9s-3.9-1.9-3.9-4.9z" fill="#FFF1CF" />
      {/* kumkum chandlo */}
      <circle cx="12" cy="11.6" r="1.75" fill="#B3121B" />
      <circle cx="11.5" cy="11.1" r=".45" fill="#F2565E" />
      <defs>
        <radialGradient id="swami-glow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(9 7) rotate(50) scale(16)">
          <stop stopColor="#FF9A3D" stopOpacity=".9" />
          <stop offset="1" stopColor="#C4500F" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

// ── Extra Paneer Icon — stylised cube with texture lines ──────────────────────
export function IconPaneer({ size = 24, className, ...p }: IconProps) {
  // Two fresh paneer cubes — soft cream faces, shaded sides, pressed-curd texture
  return (
    <svg aria-hidden="true" focusable="false" width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} {...p}>
      {/* back cube */}
      <path d="M11.5 4.2 16.8 2.6l4.6 1.9-5.2 1.7z" fill="#FFFDF4" />
      <path d="m11.5 4.2 4.7 2v6.1l-4.7-2z" fill="#F1E3BE" />
      <path d="M16.2 6.2 21.4 4.5v6l-5.2 1.8z" fill="#E4CF9C" />
      <path d="m11.5 4.2 5.3-1.6 4.6 1.9v6l-5.2 1.8-4.7-2z M11.5 4.2l4.7 2 5.2-1.7 M16.2 6.2v6.1" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
      {/* front cube */}
      <path d="M2.6 10.6 9 8.5l6.1 2.4-6.4 2.2z" fill="#FFFDF4" />
      <path d="m2.6 10.6 6.1 2.5v8l-6.1-2.6z" fill="#F4E8C8" />
      <path d="M8.7 13.1 15.1 10.9v7.9l-6.4 2.3z" fill="#E6D3A3" />
      <path d="M2.6 10.6 9 8.5l6.1 2.4v7.9l-6.4 2.3-6.1-2.6z M2.6 10.6l6.1 2.5 6.4-2.2 M8.7 13.1v8" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" />
      {/* curd texture */}
      <circle cx="4.6" cy="14.4" r=".45" fill="#C9A86A" />
      <circle cx="6.4" cy="16.9" r=".4" fill="#C9A86A" />
      <circle cx="5" cy="18" r=".3" fill="#C9A86A" />
      <circle cx="11.2" cy="15.2" r=".4" fill="#B99556" />
      <circle cx="12.9" cy="17.6" r=".45" fill="#B99556" />
      <circle cx="8.6" cy="10.6" r=".35" fill="#D9C08A" />
      <circle cx="17.9" cy="7.6" r=".35" fill="#B99556" />
    </svg>
  );
}

// ── Extra Cheese Icon — classic wedge with holes ──────────────────────────────
export function IconCheese({ size = 24, className, ...p }: IconProps) {
  // Golden cheese wedge — sloped top, darker rind side, natural holes
  return (
    <svg aria-hidden="true" focusable="false" width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} {...p}>
      <path d="M2.5 11.5 15 5.2l6.5 4.3-13 4.4z" fill="#FFE07A" />
      <path d="m2.5 11.5 6 2.4v6.7l-6-2.5z" fill="#F7C948" />
      <path d="M8.5 13.9 21.5 9.5v6.6l-13 4.5z" fill="#F2B53A" />
      <path d="M2.5 11.5 15 5.2l6.5 4.3v6.6l-13 4.5-6-2.5z M2.5 11.5l6 2.4 13-4.4 M8.5 13.9v6.7" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" />
      {/* holes */}
      <ellipse cx="12.4" cy="15.8" rx="1.25" ry="1.05" fill="#C98A1C" />
      <ellipse cx="17.4" cy="13.4" rx=".85" ry=".75" fill="#C98A1C" />
      <ellipse cx="15" cy="18.2" rx=".6" ry=".5" fill="#C98A1C" />
      <ellipse cx="5" cy="15.6" rx=".75" ry=".95" fill="#D99A25" />
      <ellipse cx="11.6" cy="9.6" rx="1" ry=".5" fill="#E9B23B" />
      <ellipse cx="15.6" cy="8.4" rx=".6" ry=".3" fill="#E9B23B" />
    </svg>
  );
}

// ── Extra Raita Icon — bowl with yogurt ripple + garnish dot ─────────────────
export function IconRaita({ size = 24, className, ...p }: IconProps) {
  // Bowl of boondi raita — clay bowl, white yogurt, golden boondi, mint leaf
  return (
    <svg aria-hidden="true" focusable="false" width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} {...p}>
      {/* bowl */}
      <path d="M2.8 11.2h18.4c0 5-4 8.6-9.2 8.6s-9.2-3.6-9.2-8.6z" fill="#C8693E" />
      <path d="M5.2 15.6c1.6 1.9 4 3 6.8 3" stroke="#E08A5C" strokeWidth="1" strokeLinecap="round" />
      <path d="M9.5 19.6h5l-.6 1.6H10.1z" fill="#A9532D" />
      {/* yogurt surface */}
      <ellipse cx="12" cy="11.2" rx="9.2" ry="2.6" fill="#FFFDF7" />
      <path d="M2.8 11.2h18.4c0 5-4 8.6-9.2 8.6s-9.2-3.6-9.2-8.6z M9.5 19.6l.6 1.6h3.8l.6-1.6" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
      <ellipse cx="12" cy="11.2" rx="9.2" ry="2.6" stroke="currentColor" strokeWidth="1.2" />
      {/* boondi */}
      <circle cx="8" cy="11" r=".95" fill="#E7A833" />
      <circle cx="10.4" cy="12.1" r=".85" fill="#E7A833" />
      <circle cx="14.2" cy="12" r=".9" fill="#E7A833" />
      <circle cx="16.3" cy="10.7" r=".75" fill="#E7A833" />
      <circle cx="12.3" cy="10.3" r=".6" fill="#D98F22" />
      {/* jeera dust */}
      <circle cx="9.3" cy="10" r=".25" fill="#7A4B22" />
      <circle cx="15.2" cy="11.5" r=".25" fill="#7A4B22" />
      {/* mint leaf */}
      <path d="M12.4 9.6c.3-2.4 2.2-3.8 4.6-3.6-.2 2.4-2.2 3.9-4.6 3.6z" fill="#3E9B57" />
      <path d="M12.4 9.6c1.2-1 2.6-2.1 4.3-3.3" stroke="#2A7A41" strokeWidth=".6" strokeLinecap="round" />
    </svg>
  );
}

export function IconOnionGarlic({ size = 24, className, ...p }: IconProps) {
  // Red onion + garlic bulb — "Regular" preparation (with onion & garlic)
  return (
    <svg aria-hidden="true" focusable="false" width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} {...p}>
      {/* onion */}
      <path d="M8.6 6.4c-.2-1.6.4-3 1.3-3.9" stroke="#5F9E4A" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M9 6.6c-3.4.6-5.8 3.8-5.6 7.3.2 3.5 2.7 5.9 5.8 5.9s5.4-2.6 5.4-5.9C14.6 10.5 12.4 7.2 9 6.6z" fill="#A83A5E" />
      <path d="M9.2 7.4c-1.3 2-1.8 4.3-1.6 6.6.2 2.2 1 4.1 1.8 5.4" stroke="#7E2445" strokeWidth=".8" strokeLinecap="round" />
      <path d="M9.4 7.3c1.7 1.8 2.7 4.1 2.8 6.5.1 2.1-.4 4.1-1.2 5.6" stroke="#C85A7E" strokeWidth=".8" strokeLinecap="round" />
      <path d="M9 6.6c-3.4.6-5.8 3.8-5.6 7.3.2 3.5 2.7 5.9 5.8 5.9s5.4-2.6 5.4-5.9C14.6 10.5 12.4 7.2 9 6.6z" stroke="currentColor" strokeWidth="1.1" />
      {/* garlic */}
      <path d="M17.2 9.6c-.1-1 .2-1.9.7-2.6" stroke="#9BA86A" strokeWidth="1" strokeLinecap="round" />
      <path d="M17.3 9.8c-2.4.4-4.3 2.6-4.3 5.3 0 2.7 1.9 4.7 4.3 4.7s4.3-2 4.3-4.7c0-2.7-1.9-4.9-4.3-5.3z" fill="#FBF6EA" />
      <path d="M17.3 10.2c-1.1 1.4-1.6 3.1-1.5 4.9.1 1.7.6 3.2 1.5 4.4M17.3 10.2c1 1.4 1.5 3.1 1.5 4.9 0 1.7-.5 3.2-1.5 4.4" stroke="#D9CDB0" strokeWidth=".8" strokeLinecap="round" />
      <path d="M17.3 9.8c-2.4.4-4.3 2.6-4.3 5.3 0 2.7 1.9 4.7 4.3 4.7s4.3-2 4.3-4.7c0-2.7-1.9-4.9-4.3-5.3z" stroke="currentColor" strokeWidth="1.1" />
      <path d="M15.8 20.1h3" stroke="#C9B98E" strokeWidth=".9" strokeLinecap="round" />
    </svg>
  );
}
