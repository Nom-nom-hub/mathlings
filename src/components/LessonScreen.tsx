import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { sfx, speakText } from '../game/audio';
import { mulberry32 } from '../game/problems';
import {
  CHALLENGE_COUNT,
  GUIDED_COUNT,
  LESSON_SLOTS,
  STRETCH_COUNT,
  acceptHelp,
  createSession,
  submitAnswer,
  type LessonSession,
} from '../game/session';
import type { Lesson, LessonId, Problem } from '../game/types';
import { completedCount, type SaveState } from '../game/storage';
import { Confetti } from './Confetti';
import { BackButton, LessonGlyph, MuteButton, StarIcon } from './Controls';
import { GrowthScreen } from './GrowthScreen';
import { HelpCard } from './LessonHelp';
import { InteractivePlay, supportsHandsOn } from './InteractivePlay';
import { BackspaceIcon, PRAISE, fullReveal, isSentencePrompt, longPromptStyle } from './LessonParts';
import { TeachView } from './LessonTeach';
import { Mathling } from './Mathling';
import { usePipPose } from './usePipPose';
import { ProblemVisual } from './Visual';
import type { AgeLevel } from '../game/levels';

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
  level: AgeLevel;
};

type Step = { name: 'teach'; slide: number } | { name: 'practice' } | { name: 'growth' };

type Feedback = { problem: Problem; correct: boolean; given: number | null };

export function LessonScreen({
  lesson,
  save,
  onBack,
  onYum,
  onComplete,
  onNextLesson,
  onToggleMute,
  wasCompletedBefore,
  level,
}: Props) {
  const seedRef = useRef<number>((Date.now() ^ Math.floor(Math.random() * 1_000_000_000)) >>> 0);
  const rngState = useRef<number>(seedRef.current);
  const nextRng = useCallback(() => {
    rngState.current = (Math.imul(rngState.current, 1664525) + 1013904223) >>> 0;
    return mulberry32(rngState.current);
  }, []);

  const [step, setStep] = useState<Step>({ name: 'teach', slide: 0 });
  const [session, setSession] = useState<LessonSession>(() => createSession(lesson.id, seedRef.current, level));
  const [typed, setTyped] = useState('');
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [helpStep, setHelpStep] = useState(0);
  const [hintShown, setHintShown] = useState(false);
  const [burst, setBurst] = useState(0);
  const [praiseIndex, setPraiseIndex] = useState(0);
  const streakRef = useRef(0);
  const timers = useRef<number[]>([]);

  // The growth stage when this attempt started. Captured once so finishing the lesson cannot change it.
  const [prevStage] = useState(() => completedCount(save));

  const clearTimers = useCallback(() => {
    for (const t of timers.current) window.clearTimeout(t);
    timers.current = [];
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  // Pip's face follows the lesson: think, hop, shrug or a sleepy blink when idle.
  const answeredRight = feedback?.correct === true;
  const helpMode = session.awaiting === 'help' && session.help !== null;
  const pose = usePipPose({
    correct: step.name === 'practice' && answeredRight,
    wrong: step.name === 'practice' && helpMode,
    resetKey: `${session.current.id}-${session.slot}-${step.name}`,
  });

  // Hands-on widgets report the number the picture shows; it fills the answer slot.
  const setHandsAnswer = useCallback((v: number | null) => {
    setTyped(v === null ? '' : String(v));
  }, []);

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
      streakRef.current += 1;
      sfx.correct(streakRef.current);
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

    streakRef.current = 0;
    sfx.wrong();
    sfx.pipTalk();
    setSession(outcome.next);
    setFeedback({ problem, correct: false, given });
    setHelpStep(0);
  };

  const pressDigit = useCallback(
    (digit: string) => {
      if (feedback || session.awaiting !== 'answer' || session.phase === 'done') return;
      setTyped((prev) => {
        if (prev.length >= 4) return prev;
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
      sfx.pipTalk();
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

  /* ---------------- Pip talks when a new problem or a new help step appears ---------------- */

  const talkKey = `${session.current.id}-${session.awaiting}-${helpStep}`;
  useEffect(() => {
    if (step.name !== 'practice') return;
    if (session.awaiting === 'answer') sfx.pipTalk();
    // Warm voice for praise and help lines. speakText cancels the old line first.
    if (feedback?.correct) {
      speakText(PRAISE[(praiseIndex - 1 + PRAISE.length) % PRAISE.length], { warm: true });
    } else if (session.awaiting === 'help' && session.help) {
      const line = helpStep === 0 ? `That's okay! Let's look together. ${session.help.sentence}` : session.help.steps[helpStep]?.text ?? '';
      if (line) speakText(line, { warm: true });
    } else if (session.onFollowUp && !feedback) {
      speakText('Nice try! Here is an easier one.', { warm: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [talkKey, step.name, feedback, helpStep]);

  /* ---------------- the growth screen plays the lesson-end tune itself ---------------- */

  useEffect(() => {
    if (step.name !== 'growth') return;
    setBurst((b) => b + 1);
  }, [step.name]);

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
    return (
      <TeachView
        lesson={lesson}
        save={save}
        slideIndex={step.slide}
        stage={prevStage}
        onBack={onBack}
        onNext={nextSlide}
        onToggleMute={onToggleMute}
        level={level}
      />
    );
  }

  /* ---------------- practice ---------------- */

  const shown = feedback?.problem ?? session.current;
  const isStretch = session.phase === 'stretch' && !session.onFollowUp;
  const isChallenge = (session.phase === 'challenge' || isStretch) && !session.onFollowUp;
  const locked = !!feedback || session.awaiting !== 'answer';
  // Round 40: Hard hides the picture until the kid tries, and only shows help after a slip.
  const showVisual = level === 'hard' ? hintShown || !!feedback : !isChallenge || hintShown || !!feedback;
  // Hands-on drag and tap play replaces the static picture on guided and follow-up problems.
  const handsOn = !isChallenge && supportsHandsOn(shown) && !answeredRight;
  const buddyStage = Math.max(prevStage, completedCount(save));

  let speech: string;
  if (answeredRight) speech = PRAISE[(praiseIndex - 1 + PRAISE.length) % PRAISE.length];
  else if (helpMode) speech = "That's okay! Let's look together.";
  else if (isStretch) speech = 'Stretch time! You can do it.';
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
            <HelpCard help={help} helpStep={helpStep} onNext={advanceHelp} level={level} />
          ) : (
            <div key={`${shown.id}-${session.onFollowUp ? 'f' : 'g'}-${session.slot}`} className={`card problem-card r11-card-in ${isChallenge ? 'problem-card--challenge' : ''}`} data-phase={session.phase} data-stretch={isStretch ? 'yes' : 'no'}>
              <div className="problem-card__chips">
                {isStretch ? (
                  <span className="chip chip--challenge chip--stretch">
                    <StarIcon size={18} /> Stretch!
                  </span>
                ) : isChallenge ? (
                  <span className="chip chip--challenge">
                    <StarIcon size={18} /> Challenge!
                  </span>
                ) : session.onFollowUp ? (
                  <span className="chip chip--retry">Try one like this</span>
                ) : (
                  <span className="chip chip--guided">Guided practice</span>
                )}
                {isStretch ? (
                  <span className="problem-card__count">
                    {session.slot - GUIDED_COUNT - CHALLENGE_COUNT + 1} of {STRETCH_COUNT}
                  </span>
                ) : session.phase === 'challenge' ? (
                  <span className="problem-card__count">
                    {session.slot - GUIDED_COUNT + 1} of {CHALLENGE_COUNT}
                  </span>
                ) : null}
              </div>

              <div
                className={`equation ${answeredRight ? 'equation--yay' : ''} ${isSentencePrompt(shown) ? 'equation--sentence' : ''} ${shown.prompt.length > 11 ? 'equation--long' : ''}`}
                style={longPromptStyle(shown)}
                aria-live="polite"
              >
                <span className="equation__prompt">{shown.prompt}</span>
                {!isSentencePrompt(shown) && <span className="equation__eq">=</span>}
                <span
                  className={`equation__slot ${answeredRight ? 'equation__slot--right' : ''} ${typed === '' && !answeredRight ? 'equation__slot--empty' : ''}`}
                >
                  {answeredRight ? (feedback?.given ?? '') : typed || '?'}
                </span>
              </div>

              <div className={`problem-visual ${handsOn ? 'problem-visual--hands' : ''}`}>
                {handsOn ? (
                  <InteractivePlay key={`${shown.id}-${session.onFollowUp ? 'f' : 'g'}`} problem={shown} disabled={locked} onAnswer={setHandsAnswer} />
                ) : showVisual ? (
                  <ProblemVisual problem={shown} reveal={answeredRight ? fullReveal(shown) : 0} />
                ) : (
                  <div className="problem-visual__hidden">
                    <p>You know how to do this! Work it out in your head.</p>
                    {level !== 'hard' && (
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
                    )}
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
