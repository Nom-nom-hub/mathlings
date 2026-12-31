import { BakeryScene } from './art/BakeryScene';
import { CandyScene } from './art/CandyScene';
import { GardenScene } from './art/GardenScene';
import { MountainScene } from './art/MountainScene';
import { OrchardScene } from './art/OrchardScene';
import { PicnicScene } from './art/PicnicScene';
import { BakeryBadge, CandyBadge, GardenBadge, MountainBadge, OrchardBadge, PicnicBadge } from './art/badges';

export type WorldIconName = 'candy' | 'garden' | 'orchard' | 'picnic' | 'bakery' | 'mountain';

/** Full-bleed decorative scene for one world. Hand-built SVG, no text. */
export function WorldScene({ icon, className }: { icon: WorldIconName; className?: string }) {
  switch (icon) {
    case 'garden':
      return <GardenScene className={className} />;
    case 'orchard':
      return <OrchardScene className={className} />;
    case 'picnic':
      return <PicnicScene className={className} />;
    case 'bakery':
      return <BakeryScene className={className} />;
    case 'mountain':
      return <MountainScene className={className} />;
    case 'candy':
    default:
      return <CandyScene className={className} />;
  }
}

/** Round badge for a world, used on map stops, chips and headers. */
export function WorldBadge({ icon, size, className }: { icon: WorldIconName; size?: number; className?: string }) {
  switch (icon) {
    case 'garden':
      return <GardenBadge size={size} className={className} />;
    case 'orchard':
      return <OrchardBadge size={size} className={className} />;
    case 'picnic':
      return <PicnicBadge size={size} className={className} />;
    case 'bakery':
      return <BakeryBadge size={size} className={className} />;
    case 'mountain':
      return <MountainBadge size={size} className={className} />;
    case 'candy':
    default:
      return <CandyBadge size={size} className={className} />;
  }
}

/** Small plain icon for a world, same drawing as the badge. */
export function WorldIcon({ icon, size, className }: { icon: WorldIconName; size?: number; className?: string }) {
  return <WorldBadge icon={icon} size={size} className={className} />;
}
