/** Round hand-built badges, one per world. Each one is readable at 34px. */

import type { ReactNode } from 'react';

type BadgeProps = { size?: number; className?: string };

function Frame({ bg, size, className, children }: { bg: string; size?: number; className?: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 64 64" width={size ?? 64} height={size ?? 64} className={className} aria-hidden="true" focusable="false">
      <rect x="2" y="2" width="60" height="60" rx="18" fill={bg} stroke="#FFFFFF" strokeWidth="4" />
      {children}
    </svg>
  );
}

export function CandyBadge({ size, className }: BadgeProps) {
  return (
    <Frame bg="#FFE1B0" size={size} className={className}>
      <line x1="30" y1="34" x2="25" y2="58" stroke="#F2C14E" strokeWidth="5" strokeLinecap="round" />
      <circle cx="34" cy="28" r="18" fill="#FF8FB0" stroke="#C24E78" strokeWidth="4" />
      <path d="M34 16 A12 12 0 1 1 24 34 A8.6 8.6 0 1 0 35 22 A5.2 5.2 0 1 0 31 29" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="52" cy="12" rx="8" ry="4" fill="#58C9A5" stroke="#227E66" strokeWidth="2.5" transform="rotate(-28 52 12)" />
    </Frame>
  );
}

export function GardenBadge({ size, className }: BadgeProps) {
  return (
    <Frame bg="#DDF6E4" size={size} className={className}>
      <g fill="#58C9A5" stroke="#227E66" strokeWidth="2.6">
        <circle cx="17" cy="30" r="5.2" />
        <circle cx="25" cy="30" r="5.2" />
        <circle cx="33" cy="30" r="5.2" />
        <circle cx="41" cy="30" r="5.2" />
        <circle cx="49" cy="30" r="5.2" />
        <circle cx="17" cy="42" r="5.2" />
        <circle cx="25" cy="42" r="5.2" />
        <circle cx="33" cy="42" r="5.2" />
        <circle cx="41" cy="42" r="5.2" />
        <circle cx="49" cy="42" r="5.2" />
      </g>
      <rect x="10" y="32" width="44" height="8" rx="4" fill="#FFB627" stroke="#C98A00" strokeWidth="2.6" />
      <path d="M32 22 Q28 8 40 10 Q40 20 32 22 Z" fill="#7ADDBD" stroke="#227E66" strokeWidth="2.6" strokeLinejoin="round" />
    </Frame>
  );
}

export function OrchardBadge({ size, className }: BadgeProps) {
  return (
    <Frame bg="#FFE0D2" size={size} className={className}>
      <rect x="28" y="34" width="8" height="20" rx="4" fill="#A9683F" stroke="#7A4526" strokeWidth="2.6" />
      <circle cx="32" cy="28" r="17" fill="#5FCB8A" stroke="#2E9A6C" strokeWidth="4" />
      <g stroke="#C2334F" strokeWidth="2.2">
        <circle cx="25" cy="23" r="4.4" fill="#FF5C6C" />
        <circle cx="39" cy="23" r="4.4" fill="#FF5C6C" />
        <circle cx="25" cy="34" r="4.4" fill="#FF5C6C" />
        <circle cx="39" cy="34" r="4.4" fill="#FF5C6C" />
      </g>
    </Frame>
  );
}

export function PicnicBadge({ size, className }: BadgeProps) {
  return (
    <Frame bg="#D9F4FF" size={size} className={className}>
      <ellipse cx="32" cy="40" rx="24" ry="12" fill="#FFFDF6" stroke="#FF8FB0" strokeWidth="4" />
      <ellipse cx="32" cy="40" rx="16" ry="7" fill="#FFF3D6" />
      <circle cx="23" cy="36" r="6" fill="#FF5C6C" stroke="#C2334F" strokeWidth="2.4" />
      <circle cx="41" cy="36" r="6" fill="#FF5C6C" stroke="#C2334F" strokeWidth="2.4" />
      <circle cx="32" cy="30" r="6" fill="#FF7A59" stroke="#C2432A" strokeWidth="2.4" />
    </Frame>
  );
}

export function BakeryBadge({ size, className }: BadgeProps) {
  return (
    <Frame bg="#FFE1EF" size={size} className={className}>
      <path d="M32 12 L54 50 Q32 58 10 50 Z" fill="#FF8FB0" stroke="#A8235A" strokeWidth="4" strokeLinejoin="round" />
      <path d="M18 36 Q32 30 46 36" fill="none" stroke="#FFF3E2" strokeWidth="3" strokeLinecap="round" />
      <circle cx="28" cy="26" r="3.4" fill="#FFD447" />
      <circle cx="38" cy="30" r="3.4" fill="#FFD447" />
      <circle cx="31" cy="42" r="3.4" fill="#FFD447" />
      <path d="M10 50 Q32 58 54 50" fill="none" stroke="#C98A00" strokeWidth="5" strokeLinecap="round" />
    </Frame>
  );
}

export function MountainBadge({ size, className }: BadgeProps) {
  return (
    <Frame bg="#DCEEFF" size={size} className={className}>
      <path d="M4 52 L24 22 L40 46 L48 34 L62 52 Z" fill="#4C86C8" stroke="#274C86" strokeWidth="4" strokeLinejoin="round" />
      <path d="M24 22 L31 34 L26 32 L24 37 L21 32 L17 34 Z" fill="#FFFFFF" />
      <line x1="24" y1="22" x2="24" y2="8" stroke="#7A4526" strokeWidth="3.6" strokeLinecap="round" />
      <path d="M26 9 L42 14 L26 20 Z" fill="#FFD447" stroke="#C98A00" strokeWidth="3" strokeLinejoin="round" />
    </Frame>
  );
}
