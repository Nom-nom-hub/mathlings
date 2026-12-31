import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { sfx } from '../game/audio';
import { mulberry32 } from '../game/problems';
import {
  LESSON_SLOTS,
  acceptHelp,
  createSession,
  submitAnswer,
  type LessonSession,
} from '../game/session';
import type { Lesson, LessonId, Problem } from '../game/types';
import { completedCount, type SaveState } from '../game/storage';
import { Confetti } from './Confetti';
import { BackButton, BerryIcon, LessonGlyph, MuteButton, StarIcon } from './Controls';
import { GrowthScreen } from './GrowthScreen';
import { Mathling, type MathlingPose } from './Mathling';
import { ProblemVisual } from './Visual';

type Props = {
  lesson: Lesson;
  save: SaveState;
  onBack: () => void;
  onYum: (lessonId: LessonId) => void;
  onComplete: (lessonId: LessonId) => void;
  onNextLesson: () => void;
  onToggleMute: () => void;
  /** True when this lesson was already finished before this attempt. */
  wasCompletedBefore: boolean;
};

type Step = { name: 'teach'; slide: number } | { name: 'practice' } | { name: 'growth' };

type Feedback = { problem: Problem; correct: boolean; given: number | null };

const PRAISE = ['Yum! That is right!', 'Nummy! You got it!', 'Delicious! Well done!', 'Munch! Pip loves that!'];

function fullReveal(problem: Problem): number {
  switch (problem.lessonId) {
    case 'count-on':
      return problem.b;
    case 'make-ten':
    case 'add-within-20':
      return 3;
    case 'count-back':
      return problem.b;
    case 'mix':
      return 2;
  }
}

function BackspaceIcon() {
  return (
    <svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true">
      <path d="M12 7 H26 a3 3 0 0 1 3 3 V22 a3 3 0 0 1 -3 3 H12 L4 16 Z" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinejoin="round" />
      <path d="M15 12 L22 20 M22 12 L15 20" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true">
      <path d="M8 16 H24 M17 9 L24 16 L17 23" fill="none" stroke="currentColor" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function LessonScreen({
  lesson,
  save,
  onBack,
  onYum,
  onComplete,
  onNextLesson,
  onToggleMute,
  wasCompletedBefore,
}: Props) {
  const seedRef = useRef<number>((Date.now() ^ Math.floor(Math.random() * 1_000_000_000)) >>> 0);
  const rngState = useRef<number>(seedRef.current);
  const nextRng = useCallback(() => {
    rngState.current = (Math.imul(rngState.current, 1664525) + 1013904223) >>> 0;
    return mulberry32(rngState.current);
  }, []);

  const [step, setStep] = useState<Step>({ name: 'teach', slide: 0 });
  const [session, setSession] = useState<LessonSession>(() => createSession(lesson.id, seedRef.current));
  const [typed, setTyped] = useState('');
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [helpStep, setHelpStep] = useState(0);
  const [hintShown, setHintShown] = useState(false);
  const [burst, setBurst] = useState(0);
  const [praiseIndex, setPraiseIndex] = useState(0);
  const timers = useRef<number[]>([]);

  // The growth stage when this attempt started. Captured once so finishing the lesson cannot change it.
  const [prevStage] = useState(() => completedCount(save));

  const clearTimers = useCallback(() => {
    for (const t of timers.current) window.clearTimeout(t);
    timers.current = [];
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  /* ---------------- lesson flow ---------------- */

  const nextSlide = () => {
    if (step.name !== 'teach') return;
    if (step.slide < lesson.teach.length - 1) {
      sfx.pop();
      setStep({ name: 'teach', slide: step.slide + 1 });
    } else {
      sfx.pop();
      setStep({ name: 'practice' });
    }
  };

  const finishLesson = useCallback(() => {
    onComplete(lesson.id);
    clearTimers();
    sfx.tap();
    setStep({ name: 'growth' });
  }, [clearTimers, lesson.id, onComplete]);

  const doSubmit = (given: number) => {
    if (feedback || session.awaiting !== 'answer' || session.phase === 'done') return;
    const problem = session.current;
    const outcome = submitAnswer(session, given, nextRng());

    if (outcome.result === 'correct') {
      sfx.correct();
      timers.current.push(window.setTimeout(() => sfx.feed(), 150));
      setSession(outcome.next);
      setFeedback({ problem, correct: true, given });
      setPraiseIndex((i) => i + 1);
      setBurst((b) => b + 1);
      onYum(lesson.id);
      const nextDone = outcome.next.phase === 'done';
      timers.current.push(
        window.setTimeout(
          () => {
            if (nextDone) {
              finishLesson();
            } else {
              setFeedback(null);
              setTyped('');
              setHintShown(false);
            }
          },
          nextDone ? 1350 : 1150,
        ),
      );
      return;
    }

    sfx.wrong();
    setSession(outcome.next);
    setFeedback({ problem, correct: false, given });
    setHelpStep(0);
  };

  const pressDigit = useCallback(
    (digit: string) => {
      if (feedback || session.awaiting !== 'answer' || session.phase === 'done') return;
      setTyped((prev) => {
        if (prev.length >= 2) return prev;
        return prev + digit;
      });
      sfx.pick();
    },
    [feedback, session.awaiting, session.phase],
  );

  const pressBackspace = useCallback(() => {
    if (feedback || session.awaiting !== 'answer' || session.phase === 'done') return;
    sfx.clear();
    setTyped((prev) => prev.slice(0, -1));
  }, [feedback, session.awaiting, session.phase]);

  const pressCheck = useCallback(() => {
    if (feedback || session.awaiting !== 'answer' || session.phase === 'done') return;
    if (typed === '') {
      sfx.clear();
      return;
    }
    doSubmit(Number(typed));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [feedback, session, typed]);

  const advanceHelp = useCallback(() => {
    if (session.awaiting !== 'help' || !session.help) return;
    if (helpStep < session.help.steps.length - 1) {
      sfx.tap();
      setHelpStep((s) => s + 1);
      return;
    }
    sfx.pop();
    const next = acceptHelp(session, nextRng());
    setSession(next);
    setFeedback(null);
    setTyped('');
    setHelpStep(0);
    setHintShown(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [helpStep, session]);

  /* ---------------- help steps move on their own ---------------- */

  useEffect(() => {
    if (step.name !== 'practice' || session.awaiting !== 'help' || !session.help) return;
    const last = session.help.steps.length - 1;
    if (helpStep >= last) return;
    const t = window.setTimeout(() => setHelpStep((s) => Math.min(last, s + 1)), helpStep === 0 ? 1400 : 1150);
    return () => window.clearTimeout(t);
  }, [helpStep, session.awaiting, session.help, step.name]);

  /* ---------------- keyboard support on a laptop ---------------- */

  useEffect(() => {
    if (step.name !== 'practice') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key >= '0' && e.key <= '9') {
        pressDigit(e.key);
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        pressBackspace();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (session.awaiting === 'help') advanceHelp();
        else pressCheck();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [advanceHelp, pressBackspace, pressCheck, pressDigit, session.awaiting, step.name]);

  /* ---------------- sounds when the growth screen opens ---------------- */

  useEffect(() => {
    if (step.name !== 'growth') return;
    setBurst((b) => b + 1);
    if (!wasCompletedBefore) {
      sfx.grow();
      const t = window.setTimeout(() => sfx.fanfare(), 520);
      return () => window.clearTimeout(t);
    }
    sfx.fanfare();
    return undefined;
  }, [step.name, wasCompletedBefore]);

  /* ---------------- growth screen ---------------- */

  if (step.name === 'growth') {
    return (
      <GrowthScreen
        lesson={lesson}
        save={save}
        prevStage={prevStage}
        grew={!wasCompletedBefore}
        solved={session.solved}
        wrongs={session.wrongs}
        onBack={onBack}
        onNext={onNextLesson}
        onToggleMute={onToggleMute}
      />
    );
  }

  const lessonStyle = { '--lesson-color': lesson.color, '--lesson-dark': lesson.colorDark } as CSSProperties;

  /* ---------------- teach ---------------- */

  if (step.name === 'teach') {
    const slide = lesson.teach[step.slide];
    const isLast = step.slide === lesson.teach.length - 1;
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
            <Mathling stage={prevStage} pose="idle" />
            <div className="bubble bubble--small">{slide.tag ?? 'Look!'}</div>
          </aside>

          <section className="card teach-card" key={`${lesson.id}-${step.slide}`}>
            <div className="teach-card__head">
              <span className="tag" style={{ background: lesson.color }}>
                {slide.tag ?? 'Learn'}
              </span>
              <span className="teach-card__count">
                Step {step.slide + 1} of {lesson.teach.length}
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
                  <span key={i} className={`dot ${i === step.slide ? 'dot--on' : ''}`} />
                ))}
              </div>
              <button type="button" className="btn btn--primary btn--next" onClick={nextSlide} data-action="teach-next">
                <span>{isLast ? "Let's practice!" : 'Next'}</span>
                <ArrowIcon />
              </button>
            </div>
          </section>
        </main>
      </div>
    );
  }

  /* ---------------- practice ---------------- */

  const helpMode = session.awaiting === 'help' && session.help !== null;
  const shown = feedback?.problem ?? session.current;
  const answeredRight = feedback?.correct === true;
  const isChallenge = session.phase === 'challenge' && !session.onFollowUp;
  const locked = !!feedback || session.awaiting !== 'answer';
  const showVisual = !isChallenge || hintShown || !!feedback;
  const pose: MathlingPose = answeredRight ? 'happy' : helpMode ? 'kind' : 'think';
  const buddyStage = Math.max(prevStage, completedCount(save));

  let speech: string;
  if (answeredRight) speech = PRAISE[(praiseIndex - 1 + PRAISE.length) % PRAISE.length];
  else if (helpMode) speech = "That's okay! Let's look together.";
  else if (isChallenge) speech = 'Challenge time! You can do it.';
  else if (session.onFollowUp) speech = 'Nice try! Here is an easier one.';
  else speech = 'Think, think, think!';

  const help = session.help;

  return (
    <div className="lesson-screen lesson-screen--practice" style={lessonStyle}>
      <header className="topbar">
        <BackButton onClick={onBack} />
        <div className="lesson-chip">
          <span className="lesson-chip__glyph">
            <LessonGlyph icon={lesson.icon} size={22} />
          </span>
          <span className="lesson-chip__long">{lesson.title}</span>
          <span className="lesson-chip__short">{lesson.short}</span>
        </div>
        <div className="progress" role="progressbar" aria-valuemin={0} aria-valuemax={LESSON_SLOTS} aria-valuenow={session.slot} aria-label="Lesson progress">
          {Array.from({ length: LESSON_SLOTS }, (_, i) => (
            <span key={i} className={`pdot ${i < session.slot ? 'pdot--done' : ''} ${i === session.slot && !helpMode ? 'pdot--now' : ''}`} />
          ))}
        </div>
        <MuteButton muted={save.muted} onToggle={onToggleMute} />
      </header>

      <main className="practice">
        <aside className="buddy">
          <div className="buddy__art">
            <Mathling stage={buddyStage} pose={pose} />
          </div>
          <div className={`bubble bubble--buddy ${answeredRight ? 'bubble--yay' : ''}`} aria-live="polite">
            {speech}
          </div>
        </aside>

        <section className="play">
          {helpMode && help ? (
            <div className="card help-card">
              <div className="help-card__top">
                <span className="chip chip--help">Let's look together</span>
                <div className="equation equation--help">
                  <span className="equation__prompt">{help.problem.prompt}</span>
                  <span className="equation__eq">=</span>
                  <span className="equation__slot equation__slot--try" title="The answer you tried">
                    {help.given === null ? '?' : help.given}
                  </span>
                </div>
              </div>

              <div className="help-visual" key={`${help.problem.id}-${helpStep}`}>
                <ProblemVisual problem={help.problem} reveal={help.steps[helpStep].reveal} />
              </div>

              <p className="help-sentence">
                <span className="help-sentence__label">Pip says:</span> {help.sentence}
              </p>

              <ol className="help-steps">
                {help.steps.slice(0, helpStep + 1).map((s, i) => (
                  <li key={i} className={i === helpStep ? 'is-now' : ''}>
                    {s.text}
                  </li>
                ))}
              </ol>

              <div className="help-actions">
                <div className="help-dots" aria-hidden="true">
                  {help.steps.map((_, i) => (
                    <span key={i} className={`dot ${i <= helpStep ? 'dot--on' : ''}`} />
                  ))}
                </div>
                <button type="button" className="btn btn--primary btn--next" onClick={advanceHelp} data-action="help-next">
                  <span>{helpStep < help.steps.length - 1 ? 'Next step' : 'Try an easier one'}</span>
                  <ArrowIcon />
                </button>
              </div>
            </div>
          ) : (
            <div className={`card problem-card ${isChallenge ? 'problem-card--challenge' : ''}`}>
              <div className="problem-card__chips">
                {isChallenge ? (
                  <span className="chip chip--challenge">
                    <StarIcon size={18} /> Challenge!
                  </span>
                ) : session.onFollowUp ? (
                  <span className="chip chip--retry">Try one like this</span>
                ) : (
                  <span className="chip chip--guided">Guided practice</span>
                )}
                {session.phase === 'challenge' && (
                  <span className="problem-card__count">
                    {Math.min(session.slot - 3, 2)} of 2
                  </span>
                )}
              </div>

              <div className={`equation ${answeredRight ? 'equation--yay' : ''}`} aria-live="polite">
                <span className="equation__prompt">{shown.prompt}</span>
                <span className="equation__eq">=</span>
                <span
                  className={`equation__slot ${answeredRight ? 'equation__slot--right' : ''} ${typed === '' && !answeredRight ? 'equation__slot--empty' : ''}`}
                >
                  {answeredRight ? (feedback?.given ?? '') : typed || '?'}
                </span>
              </div>

              <div className="problem-visual">
                {showVisual ? (
                  <ProblemVisual problem={shown} reveal={answeredRight ? fullReveal(shown) : 0} />
                ) : (
                  <div className="problem-visual__hidden">
                    <p>You know how to do this! Work it out in your head.</p>
                    <button
                      type="button"
                      className="btn btn--ghost btn--hint"
                      onClick={() => {
                        sfx.tap();
                        setHintShown(true);
                      }}
                      disabled={locked}
                    >
                      Show me a picture
                    </button>
                  </div>
                )}
              </div>

              {isChallenge && showVisual && !feedback && (
                <p className="problem-visual__note">Use the picture if it helps.</p>
              )}

              <div className={`pad ${answeredRight ? 'pad--wait' : ''}`} role="group" aria-label="Number pad">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => (
                  <button key={d} type="button" className="pad__key" onClick={() => pressDigit(String(d))} disabled={locked} aria-label={`Digit ${d}`}>
                    {d}
                  </button>
                ))}
                <button type="button" className="pad__key pad__key--back" onClick={pressBackspace} disabled={locked} aria-label="Erase last digit">
                  <BackspaceIcon />
                </button>
                <button type="button" className="pad__key" onClick={() => pressDigit('0')} disabled={locked} aria-label="Digit 0">
                  0
                </button>
                <button
                  type="button"
                  className="pad__key pad__key--check"
                  onClick={pressCheck}
                  disabled={locked || typed === ''}
                  aria-label="Check answer"
                  data-action="check"
                >
                  Check
                </button>
              </div>
            </div>
          )}
        </section>
      </main>

      <Confetti burst={burst} />
    </div>
  );
}
