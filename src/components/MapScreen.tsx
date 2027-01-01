import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { REGIONS, WORLDS, worldsInRegion } from '../game/curriculum';
import { PET_BY_ID, type PetId } from '../game/pet-data';
import type { Profile } from '../game/profiles';
import { activePetId, pendingEggs, petCountLabel } from '../game/pets';
import {
  allDone,
  completedWorlds,
  isWorldCompleted,
  isWorldUnlocked,
  nextWorldId,
  type SaveState,
} from '../game/storage';
import { feedScale, stageForWorlds, stageInfo, totalYummies } from '../game/growth';
import { sfx } from '../game/audio';
import type { WorldId } from '../game/types';
import { Mathling } from './Mathling';
import { PetArt } from './PetArt';
import { Egg } from './Egg';
import { WorldScene } from './worldArt';
import { BerryIcon, BoltIcon, LockIcon, MuteButton, StarIcon } from './Controls';

type Props = {
  save: SaveState;
  profile: Pick<Profile, 'name' | 'avatar'>;
  /** A world that just unlocked, so its lock can pop off on the map. */
  justOpenedWorld?: WorldId | null;
  onLockPopDone?: () => void;
  onOpenProfiles: () => void;
  onOpenWorld: (worldId: WorldId) => void;
  onQuickPlay: () => void;
  onOpenPetBook: () => void;
  onTapEgg: (petId: PetId) => void;
  onToggleMute: () => void;
};

function TinyPlay() {
  return (
    <svg viewBox="0 0 32 32" width="18" height="18" aria-hidden="true">
      <path d="M10 6 L25 16 L10 26 Z" fill="currentColor" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  );
}

function usePhone(): boolean {
  const [phone, setPhone] = useState(() => (typeof window !== 'undefined' ? window.matchMedia('(max-width: 820px)').matches : false));
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 820px)');
    const onChange = () => setPhone(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return phone;
}

const DESKTOP_W = 190 + (WORLDS.length - 1) * 210 + 230;
const DESKTOP_H = 700;
const PHONE_STEP = 150;
const PHONE_START = 225;
/** Extra vertical room on a phone before each new region's first world, so its ribbon has its own band. */
const PHONE_REGION_GAP = 250;
const PHONE_BAND_TOP = 160;
const PHONE_BAND_BOTTOM = 140;
const REGION_STARTS = WORLDS.map((w, i) => i === 0 || WORLDS[i - 1].region !== w.region);

/** How many regions begin on or before world i (0 for the first region, 1 for the second, 2 for the third). */
function phoneRegionOrdinal(i: number): number {
  let n = 0;
  for (let k = 1; k <= i; k++) if (REGION_STARTS[k]) n += 1;
  return n;
}

const PHONE_H =
  PHONE_START + (WORLDS.length - 1) * PHONE_STEP + phoneRegionOrdinal(WORLDS.length - 1) * PHONE_REGION_GAP + PHONE_BAND_BOTTOM + 160;

/** Point for world i on the journey. Desktop values are pixels; phone values are percent/pixels. */
function pointFor(i: number, phone: boolean): { x: number; y: number } {
  if (phone) {
    return { x: i % 2 === 0 ? 27 : 73, y: PHONE_START + i * PHONE_STEP + phoneRegionOrdinal(i) * PHONE_REGION_GAP };
  }
  return { x: 190 + i * 210, y: i % 2 === 0 ? 300 : 400 };
}

function pathFor(phone: boolean): string {
  const pts = WORLDS.map((_, i) => pointFor(i, phone));
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1];
    const b = pts[i];
    if (phone) d += ` C ${a.x} ${a.y + 70}, ${b.x} ${b.y - 70}, ${b.x} ${b.y}`;
    else d += ` C ${a.x + 90} ${a.y}, ${b.x - 90} ${b.y}, ${b.x} ${b.y}`;
  }
  return d;
}

export function MapScreen({ save, profile, justOpenedWorld = null, onLockPopDone, onOpenProfiles, onOpenWorld, onQuickPlay, onOpenPetBook, onTapEgg, onToggleMute }: Props) {
  const [petLine, setPetLine] = useState<string | null>(null);
  const [edges, setEdges] = useState({ left: false, right: false });
  const [greet, setGreet] = useState(true);
  const phone = usePhone();
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const eggs = pendingEggs(save);
  const buddy = activePetId(save);
  const buddyPet = buddy ? PET_BY_ID[buddy] : null;
  const done = allDone(save);
  const worldsDone = completedWorlds(save);
  const stage = stageForWorlds(worldsDone);
  const info = stageInfo(stage);
  const yummies = totalYummies(save.lessons);
  const feed = feedScale(yummies);
  const nextWorld = nextWorldId(save);
  const currentIndex = nextWorld ? WORLDS.findIndex((w) => w.id === nextWorld) : WORLDS.length - 1;
  const current = WORLDS[currentIndex];
  const height = phone ? PHONE_H : DESKTOP_H;
  const cur = pointFor(currentIndex, phone);

  // A short hello wave when the map opens, then Pip settles into his idle bob.
  useEffect(() => {
    const t = window.setTimeout(() => setGreet(false), 1150);
    return () => window.clearTimeout(t);
  }, []);

  // The lock pop lasts under a second and never blocks taps.
  useEffect(() => {
    if (!justOpenedWorld || !onLockPopDone) return undefined;
    const t = window.setTimeout(onLockPopDone, 760);
    return () => window.clearTimeout(t);
  }, [justOpenedWorld, onLockPopDone]);

  // Move the map along with her: keep the current world in view when the map opens or she moves on.
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    if (phone) {
      el.scrollTo({ top: Math.max(0, cur.y - el.clientHeight * 0.45), behavior: 'smooth' });
    } else {
      el.scrollTo({ left: Math.max(0, cur.x - el.clientWidth * 0.5), behavior: 'smooth' });
    }
  }, [phone, cur.x, cur.y, currentIndex]);

  // Desktop: show a soft fade and a small arrow at each side where the journey continues.
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const update = () => {
      if (phone) {
        setEdges({ left: false, right: false });
        return;
      }
      const left = el.scrollLeft > 8;
      const right = el.scrollLeft + el.clientWidth < el.scrollWidth - 8;
      setEdges((old) => (old.left === left && old.right === right ? old : { left, right }));
    };
    update();
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      el.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [phone, currentIndex]);

  let speech: string;
  if (petLine) {
    speech = petLine;
  } else if (eggs.length > 0) {
    speech = 'Ooh! An egg is wobbling! Tap it to see who is inside!';
  } else if (done) {
    speech = `You did it! All ${WORLDS.length} worlds are open. Let us play Quick Play!`;
  } else if (worldsDone === 0 && currentIndex === 0) {
    speech = "Hi! I'm Pip. Pick a world to start!";
  } else {
    speech = `Yum! ${current.name} is next. Come on!`;
  }

  const walkerStyle = phone
    ? undefined
    : ({ position: 'absolute', left: cur.x, top: DESKTOP_H - 262 } as CSSProperties);

  return (
    <div className="map-screen r4-map">
      <div className="r4-map__sky" aria-hidden="true" />

      <header className="topbar topbar--map">
        <div className="brand">
          <BerryIcon size={30} tone="coral" />
          <span className="brand__word">PipTrail</span>
        </div>
        <div className="topbar__right">
          <div className="chip chip--yum r2-chip-worlds" title="Worlds finished" aria-label={`${worldsDone} of ${WORLDS.length} worlds done`}>
            <StarIcon size={20} />
            <span>
              {worldsDone}/{WORLDS.length}
            </span>
          </div>
          <div className="chip chip--yum" title="Yummies fed to Pip" aria-label={`${yummies} yummies`}>
            <BerryIcon size={20} tone="gold" />
            <span>{yummies}</span>
          </div>
          <button
            type="button"
            className="r10-profile-btn"
            onClick={onOpenProfiles}
            data-action="open-profiles"
            aria-label={`Who's playing? ${profile.name}. Switch player.`}
            title={`Player: ${profile.name}. Switch player.`}
          >
            <span className="r10-profile-btn__art" aria-hidden="true">
              <PetArt id={profile.avatar} className="r10-pet" />
            </span>
          </button>
          <MuteButton muted={save.muted} onToggle={onToggleMute} />
        </div>
      </header>

      <button type="button" className="r3-petbook-btn r4-petbook" onClick={onOpenPetBook} data-action="pet-book" aria-label={`Pet Book. ${petCountLabel(save)}.`}>
        <span className="r3-petbook-btn__art">
          {buddy ? <PetArt id={buddy} className="r3-petbook-btn__pet" /> : <Egg pet={PET_BY_ID.taffy} className="r3-petbook-btn__pet" />}
        </span>
        <span className="r3-petbook-btn__text">
          <span className="r3-petbook-btn__label">Pet Book</span>
          <span className="r3-petbook-btn__count">{petCountLabel(save)}</span>
        </span>
      </button>

      <div className="r4-map__plaque">
        <span className="world-plaque__tag">World Map</span>
        <h1 className="r4-map__title">Pick a World</h1>
        <p className="r4-map__sub">{WORLDS.length} worlds · {REGIONS.length} regions · one long journey!</p>
      </div>

      <div className="r4-scroller" ref={scrollerRef}>
        <div className="r4-journey" style={{ width: phone ? '100%' : DESKTOP_W, height }}>
          {/* region bands and banners */}
          {REGIONS.map((region) => {
            const list = worldsInRegion(region.id);
            if (list.length === 0) return null;
            const first = WORLDS.findIndex((w) => w.id === list[0].id);
            const last = WORLDS.findIndex((w) => w.id === list[list.length - 1].id);
            const a = pointFor(first, phone);
            const b = pointFor(last, phone);
            const bandStyle: CSSProperties = phone
              ? {
                  left: 8,
                  right: 8,
                  top: a.y - PHONE_BAND_TOP,
                  height: b.y - a.y + PHONE_BAND_TOP + PHONE_BAND_BOTTOM,
                  background: region.soft,
                  borderColor: region.color,
                }
              : {
                  left: a.x - 110,
                  top: 205,
                  width: b.x - a.x + 220,
                  height: 385,
                  background: region.soft,
                  borderColor: region.color,
                };
            return (
              <div key={region.id} className={`r4-band r4-band--${region.id}`} style={bandStyle} data-region={region.id}>
                <div className={`r4-band__banner ${first % 2 === 1 ? 'r4-band__banner--right' : ''}`} style={{ background: region.color, color: '#fff' }}>
                  <span className="r4-band__name">{region.name}</span>
                  <span className="r4-band__tag">{region.tagline}</span>
                </div>
              </div>
            );
          })}

          {/* winding road */}
          <svg
            className="r4-road"
            viewBox={phone ? `0 0 100 ${height}` : `0 0 ${DESKTOP_W} ${height}`}
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d={pathFor(phone)} className="r4-road__edge" />
            <path d={pathFor(phone)} className="r4-road__line" />
            <path d={pathFor(phone)} className="r4-road__dots" />
          </svg>

          {WORLDS.map((world, i) => {
            const unlocked = isWorldUnlocked(save, world.id);
            const isDone = isWorldCompleted(save, world.id);
            const isNow = !done && world.id === nextWorld;
            const state = isDone ? 'done' : unlocked ? 'open' : 'locked';
            const p = pointFor(i, phone);
            const style = {
              '--wc': world.color,
              '--wcd': world.colorDark,
              '--wa': world.accent,
              left: phone ? `${p.x}%` : p.x,
              top: p.y,
            } as CSSProperties;
            return (
              <button
                key={world.id}
                type="button"
                className={`r4-stop r4-stop--${state} ${isNow ? 'r4-stop--now' : ''} ${justOpenedWorld === world.id ? 'r11-stop--pop' : ''}`}
                style={style}
                disabled={!unlocked}
                onClick={() => onOpenWorld(world.id)}
                data-world={world.id}
                aria-label={
                  !unlocked
                    ? `World ${i + 1}: ${world.name}. Locked.`
                    : `World ${i + 1}: ${world.name}${isDone ? '. Done. Play again.' : '. Play.'}`
                }
              >
                <span className="r4-stop__diorama">
                  <WorldScene icon={world.icon} className="r4-stop__scene" />
                  {!unlocked && <span className="r4-stop__lock" aria-hidden="true" />}
                </span>
                {!unlocked && (
                  <span className="r4-stop__lockbadge" aria-hidden="true">
                    <LockIcon size={15} fill="#6B4230" stroke="#4A2A22" />
                  </span>
                )}
                {justOpenedWorld === world.id && (
                  <span className="r11-lock-pop" aria-hidden="true">
                    <LockIcon size={26} fill="#6B4230" stroke="#4A2A22" />
                  </span>
                )}
                <span className="r4-stop__num">{i + 1}</span>
                {isDone && (
                  <span className="r4-stop__star">
                    <StarIcon size={30} />
                  </span>
                )}
                {isNow && (
                  <span className="r4-stop__flag">
                    <TinyPlay />
                  </span>
                )}
                <span className={`r4-stop__label ${unlocked ? '' : 'r4-stop__label--locked'}`}>
                  {!unlocked && (
                    <span className="r4-stop__label__lock" aria-hidden="true">
                      <LockIcon size={13} fill="#6B4230" stroke="#4A2A22" />
                    </span>
                  )}
                  {world.name}
                </span>
              </button>
            );
          })}

          <div className={`r4-walker ${done ? 'r4-walker--done' : ''}`} style={walkerStyle}>
            {eggs.length > 0 && (
              <div className="r3-eggs r4-eggs" aria-label="Pet eggs to hatch">
                {eggs.slice(0, 3).map((id, i) => {
                  const pet = PET_BY_ID[id];
                  return (
                    <button
                      key={id}
                      type="button"
                      className="r3-egg"
                      style={{ '--i': i } as CSSProperties}
                      onClick={() => onTapEgg(id)}
                      data-action="map-egg"
                      data-pet={id}
                      aria-label="A wobbling pet egg! Tap to hatch it."
                    >
                      <Egg pet={pet} crack={0} className="r3-egg__img" />
                      <span className="r3-egg__spark" aria-hidden="true">
                        <svg viewBox="0 0 24 24" width="20" height="20">
                          <path d="M12 2 l2.6 6.2 6.2 2.6 -6.2 2.6 -2.6 6.2 -2.6 -6.2 -6.2 -2.6 6.2 -2.6 Z" fill="#FFE066" stroke="#E0A800" strokeWidth="1.6" strokeLinejoin="round" />
                        </svg>
                      </span>
                    </button>
                  );
                })}
                {eggs.length > 3 && <span className="r4-eggs__more">+{eggs.length - 3}</span>}
              </div>
            )}
            <div className="bubble bubble--small r4-walker__bubble">
              <strong className="bubble__name">{petLine && buddyPet ? buddyPet.name : info.title}</strong>
              <span>{speech}</span>
            </div>
            <div className="r4-walker__row">
              <div className="r4-walker__art">
                <Mathling
                  stage={stage}
                  pose={done || currentIndex > 0 ? 'happy' : greet ? 'wave' : 'idle'}
                  feed={feed}
                  title={`${info.title}, your buddy`}
                />
              </div>
              {buddy && buddyPet && (
                <button
                  type="button"
                  className="r3-walker-pet r4-walker__pet"
                  onClick={() => {
                    sfx.petCall(buddy);
                    setPetLine(buddyPet.line);
                  }}
                  data-action="map-pet"
                  aria-label={`${buddyPet.name} the ${buddyPet.species}. Tap to say hello.`}
                >
                  <PetArt id={buddy} className="r3-walker-pet__art" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {phone && (
        <div className="r11-mapbuddy">
          <div className="bubble bubble--small r11-mapbuddy__bubble">
            <strong className="bubble__name">{petLine && buddyPet ? buddyPet.name : info.title}</strong>
            <span>{speech}</span>
          </div>
          <div className="r11-mapbuddy__row">
            <div className="r11-mapbuddy__art">
              <Mathling
                stage={stage}
                pose={done || currentIndex > 0 ? 'happy' : greet ? 'wave' : 'idle'}
                feed={feed}
                title={`${info.title}, your buddy`}
              />
            </div>
            {buddy && buddyPet && (
              <button
                type="button"
                className="r3-walker-pet r11-mapbuddy__pet"
                onClick={() => {
                  sfx.petCall(buddy);
                  setPetLine(buddyPet.line);
                }}
                data-action="map-pet-phone"
                aria-label={`${buddyPet.name} the ${buddyPet.species}. Tap to say hello.`}
              >
                <PetArt id={buddy} className="r3-walker-pet__art" />
              </button>
            )}
          </div>
        </div>
      )}

      <div className={`r4-edge r4-edge--left ${edges.left ? 'is-on' : ''}`} aria-hidden="true" data-edge="left">
        <span className="r4-edge__arrow">‹</span>
      </div>
      <div className={`r4-edge r4-edge--right ${edges.right ? 'is-on' : ''}`} aria-hidden="true" data-edge="right">
        <span className="r4-edge__arrow">›</span>
      </div>

      <button type="button" className="btn r2-quick r2-quick--map r4-quick" onClick={onQuickPlay} data-action="quick-play">
        <span className="r2-quick__icon">
          <BoltIcon size={34} />
        </span>
        <span className="r2-quick__text">
          <span className="r2-quick__label">Quick Play</span>
          <span className="r2-quick__sub">Endless mix · keep going!</span>
        </span>
      </button>
    </div>
  );
}
