import type { CSSProperties } from 'react';
import { WORLDS } from '../game/curriculum';
import {
  allDone,
  completedWorlds,
  isWorldCompleted,
  isWorldUnlocked,
  nextWorldId,
  type SaveState,
} from '../game/storage';
import { feedScale, stageForWorlds, stageInfo, totalYummies } from '../game/growth';
import type { WorldId } from '../game/types';
import { Mathling } from './Mathling';
import { MapScene } from './MapScene';
import { WorldScene } from './worldArt';
import { BerryIcon, BoltIcon, LockIcon, MuteButton, StarIcon } from './Controls';

type Props = {
  save: SaveState;
  onOpenWorld: (worldId: WorldId) => void;
  onQuickPlay: () => void;
  onToggleMute: () => void;
};

/** Desktop journey path through the 6 world stops (percent coordinates). */
const PATH_DESKTOP =
  'M 12 58 C 17 41, 21 31, 27 31 C 34 31, 37 58, 43 58 C 49 58, 52 31, 58 31 C 65 31, 68 58, 74 58 C 80 58, 83 31, 89 31';
/** Phone journey path zigzagging down two columns. */
const PATH_PHONE =
  'M 24 22 C 36 27, 64 27, 76 32 C 86 36, 14 38, 24 42 C 36 47, 64 47, 76 52 C 86 56, 14 58, 24 62 C 36 67, 64 67, 76 72';

function TinyPlay() {
  return (
    <svg viewBox="0 0 32 32" width="18" height="18" aria-hidden="true">
      <path d="M10 6 L25 16 L10 26 Z" fill="currentColor" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  );
}

export function MapScreen({ save, onOpenWorld, onQuickPlay, onToggleMute }: Props) {
  const done = allDone(save);
  const worldsDone = completedWorlds(save);
  const stage = stageForWorlds(worldsDone);
  const info = stageInfo(stage);
  const yummies = totalYummies(save.lessons);
  const feed = feedScale(yummies);
  const nextWorld = nextWorldId(save);
  const currentIndex = nextWorld ? WORLDS.findIndex((w) => w.id === nextWorld) : WORLDS.length - 1;
  const current = WORLDS[currentIndex];

  let speech: string;
  if (done) {
    speech = 'You did it! All 6 worlds are open. Let us play Quick Play!';
  } else if (worldsDone === 0 && currentIndex === 0) {
    speech = "Hi! I'm Pip. Pick a world to start!";
  } else {
    speech = `Yum! ${current.name} is next. Come on!`;
  }

  return (
    <div className="map-screen r2-map">
      <MapScene />

      <svg className="map-path r2-path" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {[PATH_DESKTOP, PATH_PHONE].map((d, i) => (
          <g key={i} className={i === 0 ? 'path-desktop' : 'path-phone'}>
            <path d={d} className="map-path__edge r2-path__edge" />
            <path d={d} className="map-path__road r2-path__road" />
            <path d={d} className="map-path__dots r2-path__dots" />
          </g>
        ))}
      </svg>

      <header className="topbar topbar--map">
        <div className="brand">
          <BerryIcon size={30} tone="coral" />
          <span className="brand__word">Mathlings</span>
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
          <MuteButton muted={save.muted} onToggle={onToggleMute} />
        </div>
      </header>

      <div className="r2-map__plaque">
        <span className="world-plaque__tag">World Map</span>
        <h1 className="r2-map__title">Pick a World</h1>
        <p className="r2-map__sub">6 worlds. 30 lessons. One big journey!</p>
      </div>

      <main className="map-stage r2-map__stage">
        {WORLDS.map((world, i) => {
          const unlocked = isWorldUnlocked(save, world.id);
          const isDone = isWorldCompleted(save, world.id);
          const isNow = !done && world.id === nextWorld;
          const state = isDone ? 'done' : unlocked ? 'open' : 'locked';
          const style = {
            '--wc': world.color,
            '--wcd': world.colorDark,
            '--wa': world.accent,
          } as CSSProperties;
          return (
            <button
              key={world.id}
              type="button"
              className={`r2-stop r2-stop--${i + 1} r2-stop--${state} ${isNow ? 'r2-stop--now' : ''}`}
              style={style}
              disabled={!unlocked}
              onClick={() => onOpenWorld(world.id)}
              data-world={world.id}
              aria-label={
                !unlocked
                  ? `World ${i + 1}. Locked.`
                  : `World ${i + 1}: ${world.name}${isDone ? '. Done. Play again.' : '. Play.'}`
              }
            >
              <span className="r2-stop__diorama">
                <WorldScene icon={world.icon} className="r2-stop__scene" />
                {!unlocked && (
                  <span className="r2-stop__lock">
                    <LockIcon size={36} />
                  </span>
                )}
              </span>
              <span className="r2-stop__num">{i + 1}</span>
              {isDone && (
                <span className="r2-stop__star">
                  <StarIcon size={32} />
                </span>
              )}
              {isNow && (
                <span className="r2-stop__flag">
                  <TinyPlay />
                </span>
              )}
              {unlocked && <span className="r2-stop__label">{world.name}</span>}
            </button>
          );
        })}

        <div
          className={`r2-walker ${done ? 'r2-walker--done' : ''}`}
          style={{ '--wx': 33 + currentIndex * 10 } as CSSProperties}
        >
          <div className="bubble bubble--small r2-walker__bubble">
            <strong className="bubble__name">{info.title}</strong>
            <span>{speech}</span>
          </div>
          <div className="r2-walker__art">
            <Mathling
              stage={stage}
              pose={done || currentIndex > 0 ? 'happy' : 'idle'}
              feed={feed}
              title={`${info.title}, your Mathling`}
            />
          </div>
        </div>

        <button type="button" className="btn r2-quick r2-quick--map" onClick={onQuickPlay} data-action="quick-play">
          <span className="r2-quick__icon">
            <BoltIcon size={34} />
          </span>
          <span className="r2-quick__text">
            <span className="r2-quick__label">Quick Play</span>
            <span className="r2-quick__sub">Endless mix · keep going!</span>
          </span>
        </button>
      </main>
    </div>
  );
}
