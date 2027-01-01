import type { CSSProperties } from 'react';
import { WORLDS, getLesson, getWorld } from '../game/curriculum';
import {
  allDone,
  completedWorlds,
  isLessonCompleted,
  isLessonUnlockedInWorld,
  isWorldCompleted,
  isWorldUnlocked,
  nextLessonInWorld,
  type SaveState,
} from '../game/storage';
import { feedScale, stageForWorlds, stageInfo, totalYummies } from '../game/growth';
import type { LessonId, WorldId } from '../game/types';
import { Mathling } from './Mathling';
import { WorldBadge, WorldScene } from './worldArt';
import {
  BackButton,
  BerryIcon,
  BoltIcon,
  LessonGlyph,
  LockIcon,
  MuteButton,
  StarIcon,
} from './Controls';

type Props = {
  worldId: WorldId;
  save: SaveState;
  onBack: () => void;
  onPlay: (lessonId: LessonId) => void;
  onQuickPlay: () => void;
  onToggleMute: () => void;
};

function BigPlayIcon() {
  return (
    <svg viewBox="0 0 32 32" width="34" height="34" aria-hidden="true">
      <path d="M9 5.5 L26 16 L9 26.5 Z" fill="currentColor" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  );
}

export function WorldScreen({ worldId, save, onBack, onPlay, onQuickPlay, onToggleMute }: Props) {
  const world = getWorld(worldId);
  const unlocked = isWorldUnlocked(save, worldId);
  const worldDone = isWorldCompleted(save, worldId);
  const nextId = nextLessonInWorld(save, worldId);
  const playId = nextId ?? world.lessons[0].id;
  const nextLesson = getLesson(playId);
  const worldsDone = completedWorlds(save);
  const stage = stageForWorlds(worldsDone);
  const info = stageInfo(stage);
  const yummies = totalYummies(save.lessons);
  const feed = feedScale(yummies);
  const allFinished = allDone(save);
  const nextWorld = WORLDS[world.index + 1];

  const style = {
    '--wc': world.color,
    '--wcd': world.colorDark,
    '--wa': world.accent,
    '--lesson-color': world.color,
    '--lesson-dark': world.colorDark,
  } as CSSProperties;

  let speech: string;
  if (!unlocked) speech = 'This world is still locked. Finish the world before it!';
  else if (worldDone) speech = 'You finished this world! Play again for more yummies.';
  else if (!nextId) speech = 'Pick any lesson you like!';
  else speech = `Let's do ${nextLesson.short}!`;

  if (!unlocked) {
    return (
      <div className="lesson-screen r2-world" style={style}>
        <WorldScene icon={world.icon} className="r2-world__scene" />
        <div className="r2-world__scrim" aria-hidden="true" />
        <header className="topbar">
          <BackButton onClick={onBack} />
          <div className="lesson-chip">
            <span className="lesson-chip__glyph">
              <LockIcon size={20} />
            </span>
            <span>Locked</span>
          </div>
          <div className="topbar__spacer" />
          <MuteButton muted={save.muted} onToggle={onToggleMute} />
        </header>
        <main className="r2-world__main">
          <section className="card r2-world__lockcard pop-in">
            <span className="r2-world__lockart">
              <WorldBadge icon={world.icon} size={84} />
            </span>
            <h1 className="r2-world__title">Not yet!</h1>
            <p className="r2-world__blurb">Finish the world before this one to open it.</p>
            <button type="button" className="btn btn--primary" onClick={onBack}>
              Back to map
            </button>
          </section>
        </main>
      </div>
    );
  }

  return (
    <div className="lesson-screen r2-world" style={style}>
      <WorldScene icon={world.icon} className="r2-world__scene" />
      <div className="r2-world__scrim" aria-hidden="true" />

      <header className="topbar r2-world__top">
        <BackButton onClick={onBack} />
        <div className="lesson-chip r2-world__chip">
          <span className="lesson-chip__glyph r2-world__chipbadge">
            <WorldBadge icon={world.icon} size={28} />
          </span>
          <span>{world.name}</span>
        </div>
        <div className="topbar__spacer" />
        <div className="chip chip--yum r2-chip-worlds" title="Worlds finished" aria-label={`${worldsDone} of ${WORLDS.length} worlds done`}>
          <StarIcon size={20} />
          <span>
            {worldsDone}/{WORLDS.length}
          </span>
        </div>
        <div className="chip chip--yum r2-world__yum" title="Yummies fed to Pip" aria-label={`${yummies} yummies`}>
          <BerryIcon size={20} tone="gold" />
          <span>{yummies}</span>
        </div>
        <MuteButton muted={save.muted} onToggle={onToggleMute} />
      </header>

      <main className="r2-world__main">
        <section className="r2-world__plaque pop-in">
          <span className="tag r2-world__tag">World {world.index + 1}</span>
          <h1 className="r2-world__title">{world.name}</h1>
          <p className="r2-world__sub">{world.subtitle}</p>
          <p className="r2-world__blurb">{world.blurb}</p>
        </section>

        <section className="r2-trail" aria-label={`Lessons in ${world.name}`}>
          <svg className="r2-trail__line" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
            <path d="M 6 26 C 20 8, 30 8, 38 21 S 52 34, 62 21 S 78 8, 94 22" className="r2-trail__dash" />
          </svg>
          {world.lessons.map((lesson, i) => {
            const open = isLessonUnlockedInWorld(save, lesson.id);
            const finished = isLessonCompleted(save, lesson.id);
            const isNext = nextId === lesson.id;
            const state = finished ? 'done' : open ? 'open' : 'locked';
            const lstyle = {
              '--lc': lesson.color,
              '--lcd': lesson.colorDark,
            } as CSSProperties;
            return (
              <button
                key={lesson.id}
                type="button"
                className={`r2-lstop r2-lstop--${state} ${isNext ? 'r2-lstop--now' : ''}`}
                style={lstyle}
                disabled={!open}
                onClick={() => onPlay(lesson.id)}
                data-lesson={lesson.id}
                aria-label={
                  !open
                    ? `Lesson ${i + 1}. Locked.`
                    : `Lesson ${i + 1}: ${lesson.title}${finished ? '. Done. Play again.' : '. Play.'}`
                }
              >
                <span className="r2-lstop__disc">
                  {open ? <LessonGlyph icon={lesson.icon} size={32} /> : <LockIcon size={26} />}
                </span>
                <span className="r2-lstop__num">{i + 1}</span>
                {finished && (
                  <span className="r2-lstop__star">
                    <StarIcon size={26} />
                  </span>
                )}
                {open ? <span className="r2-lstop__label">{lesson.short}</span> : <span className="r2-lstop__label r2-lstop__label--none" aria-hidden="true" />}
              </button>
            );
          })}
        </section>

        <section className="r2-world__foot">
          <div className="r2-world__buddy">
            <div className="bubble bubble--small r2-world__bubble">
              <strong className="bubble__name">{info.title}</strong>
              <span>{speech}</span>
            </div>
            <div className="r2-world__pip">
              <Mathling stage={stage} pose={worldDone ? 'happy' : 'idle'} feed={feed} title={`${info.title}, your Mathling`} />
            </div>
          </div>

          <div className="r2-world__go">
            <button type="button" className="btn btn--play r2-world__play" onClick={() => onPlay(playId)} data-action="world-play">
              <span className="btn--play__icon">
                <BigPlayIcon />
              </span>
              <span className="btn--play__text">
                <span className="btn--play__label">{worldDone ? 'Play Again' : 'Play'}</span>
                <span className="btn--play__sub">
                  {worldDone ? 'Start from lesson 1' : `${nextLesson.index + 1} of ${world.lessons.length}: ${nextLesson.short}`}
                </span>
              </span>
            </button>
            <button type="button" className="btn r2-quick r2-quick--world" onClick={onQuickPlay} data-action="quick-play">
              <span className="r2-quick__icon">
                <BoltIcon size={30} />
              </span>
              <span className="r2-quick__text">
                <span className="r2-quick__label">Quick Play</span>
                <span className="r2-quick__sub">Endless mix</span>
              </span>
            </button>
          </div>
        </section>

        {worldDone && nextWorld && !allFinished && (
          <p className="r2-world__note">
            Next stop: {nextWorld.name}!
          </p>
        )}
      </main>
    </div>
  );
}
