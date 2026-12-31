import { useEffect, useState } from 'react';
import { LESSONS } from '../game/curriculum';
import type { Lesson } from '../game/types';
import { stageInfo } from '../game/growth';
import { completedCount, type SaveState } from '../game/storage';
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
  const [burst, setBurst] = useState(0);
  const stage = grew ? prevStage + 1 : prevStage;
  const info = stageInfo(stage);
  const done = completedCount(save);
  const worldDone = done >= LESSONS.length;
  const nextLesson = LESSONS.find((l) => !save.lessons[l.id].completed && l.index > lesson.index) ?? LESSONS.find((l) => !save.lessons[l.id].completed);

  useEffect(() => {
    setBurst(1);
    if (grew) {
      sfx.grow();
      const t = window.setTimeout(() => sfx.fanfare(), 520);
      return () => window.clearTimeout(t);
    }
    sfx.fanfare();
    return undefined;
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
        <MuteButton muted={save.muted} onToggle={onToggleMute} />
      </header>

      <main className="growth">
        <div className="growth__stage">
          {grew && (
            <>
              <div className="growth__before" aria-label={`Before: ${stageInfo(prevStage).title}`}>
                <Mathling stage={prevStage} pose="idle" />
                <span className="growth__cap">{stageInfo(prevStage).title}</span>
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
          <h2 className="growth__title">{grew ? `Pip grew into ${info.title}!` : 'Great practice!'}</h2>
          <p className="growth__note">{grew ? info.note : `Pip was already big for this lesson. You fed Pip ${solved} more yummies!`}</p>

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
                {done}/{LESSONS.length}
              </span>
              <span className="stat__label">lessons done</span>
            </div>
          </div>

          <div className="growth__actions">
            <button type="button" className="btn btn--ghost" onClick={onBack}>
              Back to map
            </button>
            <button type="button" className="btn btn--primary" onClick={worldDone || !nextLesson ? onBack : onNext}>
              {worldDone || !nextLesson ? 'Celebrate on the map' : `Next: ${nextLesson.short}`}
            </button>
          </div>
        </div>
      </main>

      <Confetti burst={burst} />
    </div>
  );
}
