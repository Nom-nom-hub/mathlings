import { useEffect, useRef, useState, type CSSProperties } from 'react';
import type { Lesson, TeachSlide } from '../game/types';
import type { SaveState } from '../game/storage';
import { BackButton, BerryIcon, LessonGlyph, MuteButton } from './Controls';
import { ArrowIcon } from './LessonParts';
import { Mathling } from './Mathling';
import { ProblemVisual } from './Visual';
import { SummitStepPicture } from './art/SummitStepPicture';
import { ReadAloudButton } from './ReadAloudButton';
import { SayAnotherWay } from './SayAnotherWay';
import type { AgeLevel } from '../game/levels';

type Props = {
  lesson: Lesson;
  save: SaveState;
  slideIndex: number;
  stage: number;
  onBack: () => void;
  onNext: () => void;
  onToggleMute: () => void;
  level?: AgeLevel;
};

/** One teach card. Used for the live slide and for the short slide-out ghost. */
function TeachCardContent({
  lesson,
  slide,
  slideIndex,
  isLast,
  onNext,
  ghost = false,
  level = 'medium',
}: {
  lesson: Lesson;
  slide: TeachSlide;
  slideIndex: number;
  isLast: boolean;
  onNext?: () => void;
  ghost?: boolean;
  level?: AgeLevel;
}) {
  const readText = `${slide.title}. ${slide.lines.join(' ')}`;
  return (
    <>
      {lesson.picture ? (
        <div className="r26-scene teach-card__picture" data-step-picture={slideIndex + 1}>
          <SummitStepPicture
            problem={slide.problem}
            reveal={slide.reveal}
            animate={slideIndex === 1 && !ghost}
            className="teach-card__picture-art"
          />
        </div>
      ) : (
        <div className="r26-scene teach-card__visual">
          <ProblemVisual problem={slide.problem} reveal={slide.reveal} />
        </div>
      )}

      <div className="teach-card__head">
        <span className="tag" style={{ background: lesson.color }}>
          {slide.tag ?? 'Learn'}
        </span>
        <span className="teach-card__count">
          Step {slideIndex + 1} of {lesson.teach.length}
        </span>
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

      <div className="r39-teach-tools">
        <ReadAloudButton text={readText} />
        {!ghost && level !== 'hard' && <SayAnotherWay subject="Math" text={readText} cacheKey={`${lesson.id}|${slideIndex}`} />}
      </div>

      <div className="teach-actions">
        <div className="teach-dots" aria-hidden="true">
          {lesson.teach.map((_, i) => (
            <span key={i} className={`dot ${i === slideIndex ? 'dot--on' : ''}`} />
          ))}
        </div>
        {ghost ? (
          <span className="btn btn--primary btn--next r11-btn-ghost" aria-hidden="true">
            <span>{isLast ? "Let's practice!" : 'Next'}</span>
            <ArrowIcon />
          </span>
        ) : (
          <button type="button" className="btn btn--primary btn--next" onClick={onNext} data-action="teach-next">
            <span>{isLast ? "Let's practice!" : 'Next'}</span>
            <ArrowIcon />
          </button>
        )}
      </div>
    </>
  );
}

/** The picture-first teach slides shown before practice. */
export function TeachView({ lesson, save, slideIndex, stage, onBack, onNext, onToggleMute, level = 'medium' }: Props) {
  const slide = lesson.teach[slideIndex];
  const isLast = slideIndex === lesson.teach.length - 1;
  const lessonStyle = { '--lesson-color': lesson.color, '--lesson-dark': lesson.colorDark } as CSSProperties;

  // Round 11: keep the old card for a moment so it can slide out while the new one slides in.
  const [ghost, setGhost] = useState<number | null>(null);
  const lastIndex = useRef(slideIndex);
  useEffect(() => {
    if (lastIndex.current === slideIndex) return undefined;
    const prev = lastIndex.current;
    lastIndex.current = slideIndex;
    setGhost(prev);
    const t = window.setTimeout(() => setGhost(null), 220);
    return () => window.clearTimeout(t);
  }, [slideIndex]);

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

        <div className="r11-teachslot">
          <section className={`card teach-card r11-card-in ${lesson.picture ? 'teach-card--step' : ''}`} key={`${lesson.id}-${slideIndex}`}>
            <TeachCardContent lesson={lesson} slide={slide} slideIndex={slideIndex} isLast={isLast} onNext={onNext} level={level} />
          </section>
          {ghost !== null && lesson.teach[ghost] && (
            <div className="r11-teachghost" key={`ghost-${ghost}`} aria-hidden="true">
              <div className={`card teach-card r11-card-out ${lesson.picture ? 'teach-card--step' : ''}`}>
                <TeachCardContent
                  lesson={lesson}
                  slide={lesson.teach[ghost]}
                  slideIndex={ghost}
                  isLast={ghost === lesson.teach.length - 1}
                  ghost
                />
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
