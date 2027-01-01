import { BakeryScene } from './art/BakeryScene';
import { CandyScene } from './art/CandyScene';
import { GardenScene } from './art/GardenScene';
import { MountainScene } from './art/MountainScene';
import { OrchardScene } from './art/OrchardScene';
import { PicnicScene } from './art/PicnicScene';
import { BakeryBadge, CandyBadge, GardenBadge, MountainBadge, OrchardBadge, PicnicBadge } from './art/badges';
import { R4Badge, type R4Icon } from './art/round4Art';
import { R5Badge, type R5Icon } from './art/round5Art';
import { R7Badge, type R7Icon } from './art/round7Art';
import { LagoonScene } from './art/LagoonScene';
import { RiddleScene } from './art/RiddleScene';
import { ChartsScene } from './art/ChartsScene';
import { MoneyScene } from './art/MoneyScene';
import { TimeScene } from './art/TimeScene';
import { ShapesScene } from './art/ShapesScene';
import { MeasureScene } from './art/MeasureScene';
import { StoryScene } from './art/StoryScene';
import { DecimalScene } from './art/DecimalScene';
import { NegativeScene } from './art/NegativeScene';
import { RatioScene } from './art/RatioScene';
import { PowersScene } from './art/PowersScene';
import { MissingScene } from './art/MissingScene';
import { GridScene } from './art/GridScene';
import { READING_SCENES, ReadingBadge, type ReadingIcon } from './art/ReadingScenes';
import { SCIENCE_SCENES, ScienceBadge, type ScienceIcon } from './art/ScienceScenes';
import { WORLD_TRAIL_SCENES, WorldTrailBadge, type TrailIcon } from './art/WorldTrailScenes';
import { ART_SCENES, ArtBadge, type ArtIcon } from './art/ArtScenes';
import { LIFE_SCENES, LifeBadge, type LifeIcon } from './art/LifeScenes';
import { SUMMIT_SCENES, SummitBadge, type SummitWorldIcon } from './art/SummitArt';

export type WorldIconName =
  | 'candy'
  | 'garden'
  | 'orchard'
  | 'picnic'
  | 'bakery'
  | 'mountain'
  | R4Icon
  | R5Icon
  | R7Icon
  | ReadingIcon
  | ScienceIcon
  | TrailIcon
  | ArtIcon
  | LifeIcon
  | SummitWorldIcon;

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
    case 'money':
      return <MoneyScene className={className} />;
    case 'time':
      return <TimeScene className={className} />;
    case 'shapes':
      return <ShapesScene className={className} />;
    case 'measure':
      return <MeasureScene className={className} />;
    case 'story':
      return <StoryScene className={className} />;
    case 'decimal':
      return <DecimalScene className={className} />;
    case 'negative':
      return <NegativeScene className={className} />;
    case 'ratio':
      return <RatioScene className={className} />;
    case 'powers':
      return <PowersScene className={className} />;
    case 'missing':
      return <MissingScene className={className} />;
    case 'grid':
      return <GridScene className={className} />;
    case 'lagoon':
      return <LagoonScene className={className} />;
    case 'riddle':
      return <RiddleScene className={className} />;
    case 'charts':
      return <ChartsScene className={className} />;
    case 'letters':
    case 'rhyme':
    case 'sight':
    case 'buildword':
    case 'meanings':
    case 'book': {
      const Scene = READING_SCENES[icon];
      return <Scene className={className} />;
    }
    case 'weather':
    case 'plant':
    case 'body':
    case 'light':
    case 'materials':
    case 'space': {
      const Scene = SCIENCE_SCENES[icon];
      return <Scene className={className} />;
    }
    case 'street':
    case 'maps':
    case 'land':
    case 'worldweather':
    case 'people':
    case 'care': {
      const Scene = WORLD_TRAIL_SCENES[icon];
      return <Scene className={className} />;
    }
    case 'colours':
    case 'drawing':
    case 'build':
    case 'rhythm':
    case 'sing':
    case 'gallery': {
      const Scene = ART_SCENES[icon];
      return <Scene className={className} />;
    }
    case 'me':
    case 'clean':
    case 'dress':
    case 'food':
    case 'coins':
    case 'friends': {
      const Scene = LIFE_SCENES[icon];
      return <Scene className={className} />;
    }
    case 'unknown':
    case 'steps':
    case 'chance':
    case 'bignum': {
      const Scene = SUMMIT_SCENES[icon];
      return <Scene className={className} />;
    }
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
    case 'money':
    case 'time':
    case 'shapes':
    case 'measure':
    case 'story':
    case 'decimal':
    case 'negative':
    case 'ratio':
      return <R4Badge icon={icon} size={size} className={className} />;
    case 'powers':
    case 'missing':
    case 'grid':
      return <R5Badge icon={icon} size={size} className={className} />;
    case 'lagoon':
    case 'riddle':
    case 'charts':
      return <R7Badge icon={icon} size={size} className={className} />;
    case 'letters':
    case 'rhyme':
    case 'sight':
    case 'buildword':
    case 'meanings':
    case 'book':
      return <ReadingBadge icon={icon} size={size} className={className} />;
    case 'weather':
    case 'plant':
    case 'body':
    case 'light':
    case 'materials':
    case 'space':
      return <ScienceBadge icon={icon} size={size} className={className} />;
    case 'street':
    case 'maps':
    case 'land':
    case 'worldweather':
    case 'people':
    case 'care':
      return <WorldTrailBadge icon={icon} size={size} className={className} />;
    case 'colours':
    case 'drawing':
    case 'build':
    case 'rhythm':
    case 'sing':
    case 'gallery':
      return <ArtBadge icon={icon} size={size} className={className} />;
    case 'me':
    case 'clean':
    case 'dress':
    case 'food':
    case 'coins':
    case 'friends':
      return <LifeBadge icon={icon} size={size} className={className} />;
    case 'unknown':
    case 'steps':
    case 'chance':
    case 'bignum':
      return <SummitBadge icon={icon} size={size} className={className} />;
    case 'candy':
    default:
      return <CandyBadge size={size} className={className} />;
  }
}

/** Small plain icon for a world, same drawing as the badge. */
export function WorldIcon({ icon, size, className }: { icon: WorldIconName; size?: number; className?: string }) {
  return <WorldBadge icon={icon} size={size} className={className} />;
}
