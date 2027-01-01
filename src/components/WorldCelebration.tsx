import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { WORLDS } from '../game/curriculum';
import type { World } from '../game/types';
import { completedWorlds, type SaveState } from '../game/storage';
import { stageForWorlds, stageInfo } from '../game/growth';
import { sfx } from '../game/audio';
import { Confetti } from './Confetti';
import { StarIcon } from './Controls';
import { Mathling } from './Mathling';
import { WorldBadge, WorldScene } from './worldArt';

type Props = {
  world: World;
  save: SaveState;
  onKeepGoing: () => void;
  onBackToTrail: () => void;
};

type Flight = { x: number; y: number; dx: number; dy: number; bx: number; by: number };

/** Full-screen world-finish celebration. Stars fly to the counter and Pip jumps in. */
export function WorldCelebration({ world, save, onKeepGoing, onBackToTrail }: Props) {
  const worldsDone = completedWorlds(save);
  const stage = stageForWorlds(worldsDone);
  const info = stageInfo(stage);
  const total = world.lessons.length;
  const lit = Math.min(total, world.lessons.filter((l) => save.lessons[l.id]?.completed).length);
  const [fly, setFly] = useState<Flight | null>(null);
  const starsRef = useRef<HTMLDivElement | null>(null);
  const counterRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // One bright fanfare for the whole world.
    sfx.worldDone();
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (reduced) return undefined;
    const row = starsRef.current?.getBoundingClientRect();
    const counter = counterRef.current?.getBoundingClientRect();
    if (!row || !counter) return undefined;
    const x = row.left + row.width / 2;
    const y = row.top + row.height / 2;
    const dx = counter.left + counter.width / 2 - x;
    const dy = counter.top + counter.height / 2 - y;
    const t = window.setTimeout(() => {
      setFly({ x, y, dx, dy, bx: dx * 0.5, by: dy * 0.5 - 44 });
    }, 420);
    return () => window.clearTimeout(t);
  }, []);

  const style = {
    '--wc': world.color,
    '--wcd': world.colorDark,
    '--wa': world.accent,
  } as CSSProperties;

  return (
    <div
      className="r23-celebration"
      style={style}
      role="dialog"
      aria-modal="true"
      aria-labelledby="r23-world-done-title"
      data-celebration={world.id}
    >
      <div className="r23-celebration__scene" aria-hidden="true">
        <WorldScene icon={world.icon} className="r23-celebration__art" />
      </div>
      <div className="r23-celebration__scrim" aria-hidden="true" />
      <div className="r23-celebration__rays" aria-hidden="true" />

      <header className="r23-celebration__top">
        <div
          ref={counterRef}
          className="r23-counter is-bump"
          data-counter="world-stars"
          title="Worlds done"
          aria-label={`${worldsDone} of ${WORLDS.length} worlds done`}
        >
          <span className="r23-counter__icon">
            <StarIcon size={28} />
          </span>
          <span className="r23-counter__num">{worldsDone}</span>
          <span className="r23-counter__of">/ {WORLDS.length}</span>
        </div>
      </header>

      <main className="r23-celebration__main">
        <div className="r23-sign">
          <span className="r23-sign__badge" aria-hidden="true">
            <WorldBadge icon={world.icon} size={56} />
          </span>
          <span className="r23-sign__text">
            <span className="r23-sign__kicker">World done!</span>
            <h1 id="r23-world-done-title" className="r23-sign__name">
              {world.name}
            </h1>
            <span className="r23-sign__sub">
              All {total} lessons done!
            </span>
          </span>
        </div>

        <div
          ref={starsRef}
          className="r23-stars"
          data-stars={lit}
          role="img"
          aria-label={`${lit} of ${total} stars lit for ${world.name}`}
        >
          {Array.from({ length: total }, (_, i) => {
            const on = i < lit;
            return (
              <span
                key={i}
                className={`r23-star ${on ? 'is-lit' : ''}`}
                style={{ '--i': String(i) } as CSSProperties}
                data-star-on={on ? 'yes' : 'no'}
              >
                <StarIcon size={34} fill={on ? '#FFD447' : '#E7DCC8'} stroke={on ? '#C98A00' : '#B9A48E'} />
              </span>
            );
          })}
        </div>

        <div className="r23-pip" aria-label={`${info.title} cheering`}>
          <Mathling stage={stage} pose="cheer" title={`${info.title}, cheering for ${world.name}`} />
        </div>
      </main>

      <footer className="r23-celebration__actions">
        <button type="button" className="btn btn--primary r23-keep" onClick={onKeepGoing} data-action="world-keep-going">
          Keep going
        </button>
        <button type="button" className="r23-back" onClick={onBackToTrail} data-action="world-back-trail">
          Back to trail
        </button>
      </footer>

      {fly && (
        <div className="r23-fly" aria-hidden="true">
          {Array.from({ length: total }, (_, i) => {
            const side = (i % 2 === 0 ? 1 : -1) * (18 + (i % 3) * 9);
            const offset = (i - (total - 1) / 2) * (total > 6 ? 25 : 20);
            const dx = fly.dx - offset;
            return (
              <span
                key={i}
                className="r23-fly__star"
                style={{
                  left: `${fly.x + offset}px`,
                  top: `${fly.y}px`,
                  '--dx': `${dx}px`,
                  '--dy': `${fly.dy}px`,
                  '--bx': `${dx * 0.5 + side}px`,
                  '--by': `${fly.by - (i % 3) * 12}px`,
                  '--i': String(i),
                } as CSSProperties}
              >
                <StarIcon size={30} />
              </span>
            );
          })}
        </div>
      )}

      <Confetti burst={1} />
    </div>
  );
}
