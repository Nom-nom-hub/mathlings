import type { CSSProperties } from 'react';
import type { Lesson } from '../game/types';
import type { SaveState } from '../game/storage';
import { BackButton, BerryIcon, LessonGlyph, MuteButton } from './Controls';
import { ArrowIcon } from './LessonParts';
import { Mathling } from './Mathling';
import { ProblemVisual } from './Visual';

type Props = {
  lesson: Lesson;
  save: SaveState;
  slideIndex: number;
  stage: number;
  onBack: () => void;
  onNext: () => void;
  onToggleMute: () => void;
};

/** The picture-first teach slides shown before practice. */
export function TeachView({ lesson, save, slideIndex, stage, onBack, onNext, onToggleMute }: Props) {
  const slide = lesson.teach[slideIndex];
  const isLast = slideIndex === lesson.teach.length - 1;
  const lessonStyle = { '--lesson-color': lesson.color, '--lesson-dark': lesson.colorDark } as CSSProperties;

  return (
    <div className="lesson-screen lesson-screen--teach" style={lessonStyle}>
      <header className="topbar">
        <BackButton onClick={onBack} />
        <div className="lesson-chip">
          <span className="lesson-chip__glyph">
            <LessonGlyph icon={lesson.icon} size={22} />
          </span>
          <span className="lesson-chip__long">{lesson.title}</span>
          <span className="lesson-chip__short">{lesson.short}</span>
        </div>
        <div className="topbar__spacer" />
        <MuteButton muted={save.muted} onToggle={onToggleMute} />
      </header>

      <main className="teach">
        <aside className="teach__buddy" aria-hidden="true">
          <Mathling stage={stage} pose="idle" />
          <div className="bubble bubble--small">{slide.tag ?? 'Look!'}</div>
        </aside>

        <section className="card teach-card" key={`${lesson.id}-${slideIndex}`}>
          <div className="teach-card__head">
            <span className="tag" style={{ background: lesson.color }}>
              {slide.tag ?? 'Learn'}
            </span>
            <span className="teach-card__count">
              Step {slideIndex + 1} of {lesson.teach.length}
            </span>
          </div>

          <div className="teach-card__visual">
            <ProblemVisual problem={slide.problem} reveal={slide.reveal} />
          </div>

          <h2 className="teach-card__title">{slide.title}</h2>
          <ul className="teach-lines">
            {slide.lines.map((line, i) => (
              <li key={i}>
                <BerryIcon size={18} tone={i % 2 === 0 ? 'coral' : 'gold'} />
                <span>{line}</span>
              </li>
            ))}
          </ul>

          <div className="teach-actions">
            <div className="teach-dots" aria-hidden="true">
              {lesson.teach.map((_, i) => (
                <span key={i} className={`dot ${i === slideIndex ? 'dot--on' : ''}`} />
              ))}
            </div>
            <button type="button" className="btn btn--primary btn--next" onClick={onNext} data-action="teach-next">
              <span>{isLast ? "Let's practice!" : 'Next'}</span>
              <ArrowIcon />
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
