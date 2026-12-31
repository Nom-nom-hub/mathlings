import type { CSSProperties } from 'react';
import { LESSONS, WORLD } from '../game/curriculum';
import { allDone, completedCount, isLessonCompleted, isLessonUnlocked, nextLessonId, type SaveState } from '../game/storage';
import { stageForCompleted, stageInfo, totalYummies } from '../game/growth';
import type { LessonId } from '../game/types';
import { Mathling } from './Mathling';
import { MapScene } from './MapScene';
import { BerryIcon, LessonGlyph, LockIcon, MuteButton, StarIcon } from './Controls';

type Props = {
  save: SaveState;
  onPlay: (lessonId: LessonId) => void;
  onToggleMute: () => void;
};

function PlayIcon() {
  return (
    <svg viewBox="0 0 32 32" width="34" height="34" aria-hidden="true">
      <path d="M9 5.5 L26 16 L9 26.5 Z" fill="currentColor" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  );
}

const PATH_DESKTOP = 'M 15 37 C 20 31, 25 24, 32 24 C 39 24, 42 36, 48 38 C 54 40, 59 24, 65 24 C 72 24, 76 34, 82 38';
const PATH_PHONE = 'M 20 28 C 30 31, 41 37, 50 37 S 70 28, 80 28 C 90 31, 76 51, 64 55 C 53 57, 41 55, 29 55';

export function MapScreen({ save, onPlay, onToggleMute }: Props) {
  const completed = completedCount(save);
  const stage = stageForCompleted(completed);
  const info = stageInfo(stage);
  const nextId = nextLessonId(save);
  const nextLesson = LESSONS.find((l) => l.id === nextId)!;
  const done = allDone(save);
  const yummies = totalYummies(save.lessons);

  let speech: string;
  if (done) {
    speech = 'You did it! Candy Cove is full of yummies. Tap Play to visit again!';
  } else if (completed === 0) {
    speech = "Hi! I'm Pip. Tap Play to feed me numbers!";
  } else {
    speech = `Yum! More numbers make me grow. Let's play!`;
  }

  return (
    <div className="map-screen">
      <MapScene />

      <svg className="map-path" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {[PATH_DESKTOP, PATH_PHONE].map((d, i) => {
          const cls = i === 0 ? 'path-desktop' : 'path-phone';
          return (
            <g key={i} className={cls}>
              <path d={d} className="map-path__edge" />
              <path d={d} className="map-path__road" />
              <path d={d} className="map-path__dots" />
            </g>
          );
        })}
      </svg>

      <header className="topbar topbar--map">
        <div className="brand">
          <BerryIcon size={30} tone="coral" />
          <span className="brand__word">Mathlings</span>
        </div>
        <div className="topbar__right">
          <div className="chip chip--yum" title="Yummies fed to Pip" aria-label={`${yummies} yummies`}>
            <BerryIcon size={20} tone="gold" />
            <span>{yummies}</span>
          </div>
          <MuteButton muted={save.muted} onToggle={onToggleMute} />
        </div>
      </header>

      <div className="world-plaque">
        <span className="world-plaque__tag">World 1</span>
        <h1 className="world-plaque__title">{WORLD.name}</h1>
        <p className="world-plaque__sub">{WORLD.subtitle}</p>
      </div>

      <main className="map-stage">
        {LESSONS.map((lesson, i) => {
          const locked = !isLessonUnlocked(save, lesson.id);
          const isDone = isLessonCompleted(save, lesson.id);
          const isNext = !done && lesson.id === nextId;
          const state = locked ? 'locked' : isDone ? 'done' : 'open';
          const style = {
            '--node-color': lesson.color,
            '--node-dark': lesson.colorDark,
          } as CSSProperties;
          return (
            <button
              key={lesson.id}
              type="button"
              className={`map-node map-node--${state} node--${i + 1} ${isNext ? 'map-node--next' : ''}`}
              style={style}
              disabled={locked}
              onClick={() => onPlay(lesson.id)}
              data-lesson={lesson.id}
              aria-label={
                locked
                  ? `Lesson ${i + 1}: ${lesson.title}. Locked.`
                  : `Lesson ${i + 1}: ${lesson.title}${isDone ? '. Done. Play again.' : '. Play.'}`
              }
            >
              {isNext && <span className="map-node__here">Start here</span>}
              <span className="map-node__disc">
                {locked ? <LockIcon size={26} /> : <LessonGlyph icon={lesson.icon} size={i === 0 ? 36 : 36} />}
              </span>
              <span className="map-node__num">{i + 1}</span>
              {isDone && (
                <span className="map-node__star">
                  <StarIcon size={30} />
                </span>
              )}
              <span className="map-node__label">{lesson.short}</span>
            </button>
          );
        })}

        <section className="hero" aria-label="Your Mathling">
          <div className="hero__buddy">
            <Mathling stage={stage} pose={done ? 'happy' : completed > 0 ? 'happy' : 'idle'} title={`${info.title}, your Mathling`} />
          </div>
          <div className="hero__panel">
            <div className="bubble bubble--map">
              <strong className="bubble__name">{info.title}</strong>
              <span>{speech}</span>
            </div>
            <button type="button" className="btn btn--play" onClick={() => onPlay(nextId)} aria-label={`Play ${nextLesson.title}`}>
              <span className="btn--play__icon">
                <PlayIcon />
              </span>
              <span className="btn--play__text">
                <span className="btn--play__label">{done ? 'Play Again' : 'Play'}</span>
                <span className="btn--play__sub">
                  {nextLesson.index + 1}. {nextLesson.short}
                </span>
              </span>
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
