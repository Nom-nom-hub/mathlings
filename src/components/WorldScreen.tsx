import type { CSSProperties } from 'react';
import { WORLDS, getWorld } from '../game/curriculum';
import {
  completedWorlds,
  isLessonCompleted,
  isWorldCompleted,
  type SaveState,
} from '../game/storage';
import { feedScale, stageForWorlds, stageInfo, totalYummies } from '../game/growth';
import type { LessonId, WorldId } from '../game/types';
import { Mathling } from './Mathling';
import { WorldBadge, WorldScene } from './worldArt';
import { BackButton, BerryIcon, MuteButton, StarIcon } from './Controls';

type Props = {
  worldId: WorldId;
  save: SaveState;
  onBack: () => void;
  onPlay: (lessonId: LessonId) => void;
  onToggleMute: () => void;
};

export function WorldScreen({ worldId, save, onBack, onPlay, onToggleMute }: Props) {
  const world = getWorld(worldId);
  const worldDone = isWorldCompleted(save, worldId);
  const lessonsDone = world.lessons.filter((l) => isLessonCompleted(save, l.id)).length;
  const worldsDone = completedWorlds(save);
  const stage = stageForWorlds(worldsDone);
  const info = stageInfo(stage);
  const yummies = totalYummies(save.lessons);
  const feed = feedScale(yummies);

  const style = {
    '--wc': world.color,
    '--wcd': world.colorDark,
    '--wa': world.accent,
    '--lesson-color': world.color,
    '--lesson-dark': world.colorDark,
  } as CSSProperties;

  const speech = worldDone
    ? 'You finished this world! Tap any lesson to play again.'
    : lessonsDone === 0
      ? 'Tap any bubble to start!'
      : `You did ${lessonsDone} of ${world.lessons.length}. Pick any bubble!`;

  return (
    <div className="lesson-screen r2-world r14-world" style={style}>
      <WorldScene icon={world.icon} className="r2-world__scene" />
      <div className="r2-world__scrim" aria-hidden="true" />

      <header className="topbar r2-world__top">
        <BackButton onClick={onBack} label="Back to worlds" />
        <div className="lesson-chip r2-world__chip">
          <span className="lesson-chip__glyph r2-world__chipbadge">
            <WorldBadge icon={world.icon} size={28} />
          </span>
          <span>{world.name}</span>
        </div>
        <div className="topbar__spacer" />
        <div className="chip chip--yum r2-chip-worlds" title="Worlds finished" aria-label={`${worldsDone} of ${WORLDS.length} worlds done`}>
          <StarIcon size={20} />
          <span>{worldsDone}/{WORLDS.length}</span>
        </div>
        <div className="chip chip--yum r2-world__yum" title="Yummies fed to Pip" aria-label={`${yummies} yummies`}>
          <BerryIcon size={20} tone="gold" />
          <span>{yummies}</span>
        </div>
        <MuteButton muted={save.muted} onToggle={onToggleMute} />
      </header>

      <main className="r14-world__main">
        <section className="r14-world__plaque">
          <span className="tag r2-world__tag">World {world.index + 1}</span>
          <h1 className="r14-world__title">{world.name}</h1>
          <p className="r14-world__sub">{world.subtitle}</p>
          <p className="r14-world__prog">{lessonsDone} of {world.lessons.length} lessons done</p>
        </section>

        <section className="r14-lessons" aria-label={`Lessons in ${world.name}`}>
          {world.lessons.map((lesson, i) => {
            const finished = isLessonCompleted(save, lesson.id);
            return (
              <button
                key={lesson.id}
                type="button"
                className={`r14-lesson ${finished ? 'is-done' : ''}`}
                onClick={() => onPlay(lesson.id)}
                data-lesson={lesson.id}
                data-done={finished ? 'yes' : 'no'}
                aria-label={`Lesson ${i + 1}: ${lesson.short}${finished ? '. Done. Play again.' : '. Play.'}`}
              >
                <span className="r14-lesson__bubble">
                  <span className="r14-lesson__num">{i + 1}</span>
                  {finished && (
                    <span className="r14-lesson__tick" aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="18" height="18">
                        <path d="M5 12.5 L10 17.5 L19 7" fill="none" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  )}
                </span>
                <span className="r14-lesson__name">{lesson.short}</span>
              </button>
            );
          })}
        </section>

        <section className="r14-world__buddy" aria-label="Pip says hello">
          <div className="bubble bubble--small r14-world__bubble">
            <strong className="bubble__name">{info.title}</strong>
            <span>{speech}</span>
          </div>
          <div className="r2-world__pip">
            <Mathling stage={stage} pose={worldDone ? 'happy' : 'idle'} feed={feed} title={`${info.title}, your Mathling`} />
          </div>
        </section>
      </main>
    </div>
  );
}
