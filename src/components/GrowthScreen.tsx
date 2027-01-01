import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { LESSONS, WORLDS } from '../game/curriculum';
import type { Lesson } from '../game/types';
import { stageInfo } from '../game/growth';
import {
  allDone,
  completedWorlds,
  isWorldCompleted,
  nextLessonInWorldAfter,
  type SaveState,
} from '../game/storage';
import { totalYummies } from '../game/growth';
import { sfx } from '../game/audio';
import { Confetti } from './Confetti';
import { BackButton, MuteButton, StarIcon } from './Controls';
import { Mathling } from './Mathling';

type Props = {
  lesson: Lesson;
  save: SaveState;
  prevStage: number;
  grew: boolean;
  solved: number;
  wrongs: number;
  onBack: () => void;
  onNext: () => void;
  onToggleMute: () => void;
};

export function GrowthScreen({ lesson, save, prevStage, grew, solved, wrongs, onBack, onNext, onToggleMute }: Props) {
  // Stage comes from finished worlds: finishing the last lesson of a world grows Pip.
  void prevStage;
  const [burst, setBurst] = useState(0);
  const [fly, setFly] = useState<{ dx: number; dy: number } | null>(null);
  const yumRef = useRef<HTMLDivElement | null>(null);
  const yummies = totalYummies(save.lessons);
  const worldsDone = completedWorlds(save);
  const stage = Math.max(0, Math.min(5, worldsDone));
  const worldJustDone = grew && isWorldCompleted(save, lesson.worldId);
  const grewNow = worldJustDone;
  const beforeStage = grewNow ? Math.max(0, stage - 1) : stage;
  const info = stageInfo(stage);
  const world = WORLDS.find((w) => w.id === lesson.worldId);
  const done = allDone(save);
  const nextId = done ? null : nextLessonInWorldAfter(save, lesson.worldId, lesson.id);
  const nextLesson = nextId ? LESSONS.find((l) => l.id === nextId) ?? null : null;

  useEffect(() => {
    setBurst(1);
    // A cheer and a short tune when the lesson ends.
    sfx.lessonEnd();
    if (grewNow) {
      sfx.grow();
    }
    // Stars pop and fly up into the wummy counter in the top bar.
    const target = yumRef.current?.getBoundingClientRect();
    let ft: number | undefined;
    if (target && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      ft = window.setTimeout(() => {
        setFly({
          dx: target.left + target.width / 2 - window.innerWidth / 2,
          dy: target.top + target.height / 2 - window.innerHeight * 0.46,
        });
      }, 120);
    }
    const clearFly = window.setTimeout(() => setFly(null), 1100);
    // When the world is finished, a short melody plays as the next world opens.
    if (worldJustDone) {
      const t = window.setTimeout(() => sfx.worldOpen(), 1700);
      return () => {
        window.clearTimeout(t);
        if (ft) window.clearTimeout(ft);
        window.clearTimeout(clearFly);
      };
    }
    return () => {
      if (ft) window.clearTimeout(ft);
      window.clearTimeout(clearFly);
    };
    // Run once when the growth screen opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="lesson-screen lesson-screen--growth">
      <header className="topbar">
        <BackButton onClick={onBack} />
        <div className="lesson-chip">
          <StarIcon size={22} />
          <span>Lesson complete!</span>
        </div>
        <div className="topbar__spacer" />
        <div ref={yumRef} className={`chip chip--yum r11-yum ${fly ? 'is-wait' : 'is-bump'}`} data-counter="yummies" aria-label={`${yummies} yummies`} title="Yummies fed to Pip">
          <StarIcon size={18} />
          <span>{yummies}</span>
        </div>
        <MuteButton muted={save.muted} onToggle={onToggleMute} />
      </header>

      <main className="growth">
        <div className="growth__stage">
          {grewNow && (
            <>
              <div className="growth__before" aria-label={`Before: ${stageInfo(beforeStage).title}`}>
                <Mathling stage={beforeStage} pose="idle" />
                <span className="growth__cap">{stageInfo(beforeStage).title}</span>
              </div>
              <svg className="growth__arrow" viewBox="0 0 80 40" width="76" height="38" aria-hidden="true">
                <path d="M6 20 H62 M48 8 L64 20 L48 32" fill="none" stroke="#FFB627" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </>
          )}
          <div className="growth__after" aria-label={`Now: ${info.title}`}>
            <div className="growth__rays" aria-hidden="true" />
            <Mathling stage={stage} pose="happy" title={info.title} />
          </div>
        </div>

        <div className="growth__card pop-in">
          <span className="tag tag--gold">{lesson.title}</span>
          <h2 className="growth__title">
            {grewNow ? `Pip grew into ${info.title}!` : `Great job! ${world ? world.name : 'World'} keeps going.`}
          </h2>
          <p className="growth__note">
            {grewNow
              ? info.note
              : worldJustDone
                ? `You fed Pip ${solved} more yummies!`
                : `You fed Pip ${solved} more yummies. Finish the world to help Pip grow!`}
          </p>

          <div className="growth__stats">
            <div className="stat">
              <span className="stat__num">{solved}</span>
              <span className="stat__label">right answers</span>
            </div>
            <div className="stat">
              <span className="stat__num">{wrongs}</span>
              <span className="stat__label">slips fixed</span>
            </div>
            <div className="stat">
              <span className="stat__num">
                {worldsDone}/{WORLDS.length}
              </span>
              <span className="stat__label">worlds done</span>
            </div>
          </div>

          <div className="growth__actions">
            <button type="button" className="btn btn--ghost" onClick={onBack}>
              Back to world
            </button>
            <button type="button" className="btn btn--primary" onClick={done || !nextLesson ? onBack : onNext}>
              {done || !nextLesson ? 'Back to world' : `Next: ${nextLesson.short}`}
            </button>
          </div>
        </div>
      </main>

      {fly && (
        <div className="r11-stars-fly" aria-hidden="true">
          {Array.from({ length: 6 }).map((_, i) => (
            <span
              key={i}
              className={`r11-stars-fly__star r11-stars-fly__star--${i}`}
              style={{ '--dx': `${fly.dx}px`, '--dy': `${fly.dy}px`, '--i': String(i) } as CSSProperties}
            >
              <StarIcon size={22 + (i % 3) * 5} />
            </span>
          ))}
        </div>
      )}
      <Confetti burst={burst} />
    </div>
  );
}
