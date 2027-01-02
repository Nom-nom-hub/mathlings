import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { sfx, speakText } from '../game/audio';
import { mulberry32 } from '../game/problems';
import { createQuickPlay, quickNext, quickSubmit, type QuickState } from '../game/quickplay';
import { completedWorlds, type SaveState } from '../game/storage';
import { feedScale, stageForWorlds, totalYummies } from '../game/growth';
import type { Help, LessonId, Problem } from '../game/types';
import { Confetti } from './Confetti';
import {
  BackButton,
  BerryIcon,
  BoltIcon,
  MuteButton,
  NumberPad,
  StreakIcon,
} from './Controls';
import { Mathling } from './Mathling';
import { usePipPose } from './usePipPose';
import { ProblemVisual } from './Visual';

type Props = {
  save: SaveState;
  onYum: (lessonId: LessonId) => void;
  onExit: () => void;
  onToggleMute: () => void;
};

type Feedback = { problem: Problem; given: number };

const YAY = ['Yum! +1', 'Nummy! +1', 'Munch! +1', 'Delicious! +1'];

/** True when the prompt is a sentence or question, so it does not take an "= ?" after it. */
function isSentencePrompt(problem: Problem): boolean {
  if (/[?.]\s*$/.test(problem.prompt) || problem.prompt.includes('=')) return true;
  if (problem.kind === 'mulmissing' || problem.kind === 'compare' || problem.kind === 'fraccompare') return true;
  if (problem.kind === 'hundreds' && problem.variant === 'digit') return true;
  return false;
}

/** Inline fallback so long prompts wrap nicely. */
function longPromptStyle(problem: Problem): CSSProperties | undefined {
  if (problem.prompt.length <= 11) return undefined;
  return {
    fontSize: 'clamp(21px, 3.2vw, 34px)',
    whiteSpace: 'normal',
    flexWrap: 'wrap',
    rowGap: '2px',
    lineHeight: 1.08,
    textAlign: 'center',
  };
}

/** How much of the picture to show when the whole answer is in. */
function fullReveal(problem: Problem): number {
  switch (problem.kind) {
    case 'add':
      if (problem.lessonId === 'make-ten' || problem.lessonId === 'add-within-20') return 3;
      return problem.b;
    case 'sub':
      return problem.b;
    case 'addsub':
    case 'subadd':
      return 2;
    default:
      return 3;
  }
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true">
      <path d="M8 16 H24 M17 9 L24 16 L17 23" fill="none" stroke="currentColor" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function QuickPlayScreen({ save, onYum, onExit, onToggleMute }: Props) {
  const bootRef = useRef<{ state: QuickState; seed: number } | null>(null);
  if (bootRef.current === null) {
    const seed = (Date.now() ^ Math.floor(Math.random() * 1_000_000_000)) >>> 0;
    bootRef.current = { state: createQuickPlay(save, seed), seed };
  }

  const [state, setState] = useState<QuickState>(bootRef.current.state);
  const [typed, setTyped] = useState('');
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [help, setHelp] = useState<Help | null>(null);
  const [helpStep, setHelpStep] = useState(0);
  const [burst, setBurst] = useState(0);
  const [yayIndex, setYayIndex] = useState(0);
  const answeredRight = feedback !== null;
  const helpMode = help !== null;
  const pose = usePipPose({
    correct: answeredRight,
    wrong: helpMode,
    resetKey: state.current.id,
  });

  const rngState = useRef<number>(bootRef.current.seed);
  const nextRng = useCallback(() => {
    rngState.current = (Math.imul(rngState.current, 1664525) + 1013904223) >>> 0;
    return mulberry32(rngState.current);
  }, []);
  const timers = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    for (const t of timers.current) window.clearTimeout(t);
    timers.current = [];
  }, []);
  useEffect(() => clearTimers, [clearTimers]);

  const worldsDone = completedWorlds(save);
  const stage = stageForWorlds(worldsDone);
  const yummies = totalYummies(save.lessons);
  const feed = feedScale(yummies);

  /* ---------------- answering ---------------- */

  const doSubmit = (given: number) => {
    if (feedback || help) return;
    const problem = state.current;
    const outcome = quickSubmit(state, given, nextRng());

    if (outcome.result === 'correct') {
      sfx.correct(outcome.next.streak);
      timers.current.push(window.setTimeout(() => sfx.feed(), 150));
      setState(outcome.next);
      setFeedback({ problem, given });
      setYayIndex((i) => i + 1);
      setBurst((b) => b + 1);
      onYum(problem.lessonId);
      timers.current.push(
        window.setTimeout(() => {
          setFeedback(null);
          setTyped('');
        }, 950),
      );
      return;
    }

    sfx.wrong();
    sfx.pipTalk();
    setState(outcome.next);
    setHelp(outcome.help);
    setHelpStep(0);
    setTyped('');
  };

  const pressDigit = useCallback(
    (digit: string) => {
      if (feedback || help) return;
      setTyped((prev) => (prev.length >= 4 ? prev : prev + digit));
      sfx.pick();
    },
    [feedback, help],
  );

  const pressBackspace = useCallback(() => {
    if (feedback || help) return;
    sfx.clear();
    setTyped((prev) => prev.slice(0, -1));
  }, [feedback, help]);

  const pressCheck = useCallback(() => {
    if (feedback || help) return;
    if (typed === '') {
      sfx.clear();
      return;
    }
    doSubmit(Number(typed));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [feedback, help, state, typed]);

  const advanceHelp = useCallback(() => {
    if (!help) return;
    if (helpStep < help.steps.length - 1) {
      sfx.tap();
      sfx.pipTalk();
      setHelpStep((s) => s + 1);
      return;
    }
    sfx.pop();
    setState(quickNext(state, nextRng()));
    window.setTimeout(() => sfx.pipTalk(), 220);
    setHelp(null);
    setHelpStep(0);
    setTyped('');
    setFeedback(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [help, helpStep, state]);

  /* ---------------- help steps move on their own ---------------- */

  useEffect(() => {
    if (!help) return;
    const last = help.steps.length - 1;
    if (helpStep >= last) return;
    const t = window.setTimeout(() => setHelpStep((s) => Math.min(last, s + 1)), helpStep === 0 ? 1400 : 1150);
    return () => window.clearTimeout(t);
  }, [help, helpStep]);

  /* ---------------- keyboard on a laptop ---------------- */

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key >= '0' && e.key <= '9') {
        pressDigit(e.key);
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        pressBackspace();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (help) advanceHelp();
        else pressCheck();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [advanceHelp, help, pressBackspace, pressCheck, pressDigit]);

  /* ---------------- display ---------------- */

  const shown = feedback?.problem ?? state.current;
  const locked = answeredRight || helpMode;

  let speech: string;
  if (answeredRight) speech = YAY[(yayIndex - 1 + YAY.length) % YAY.length];
  else if (helpMode) speech = "That's okay! Let's look together.";
  else if (state.streak >= 3) speech = `Streak of ${state.streak}! You are on fire!`;
  else if (state.streak === 2) speech = 'Two in a row! Keep going!';
  else speech = 'Think, think, think!';

  // Warm voice for praise and help lines. The old line is cancelled first.
  useEffect(() => {
    if (answeredRight) {
      speakText(speech, { warm: true });
    } else if (helpMode && help) {
      const line = helpStep === 0 ? `That's okay! Let's look together. ${help.sentence}` : help.steps[helpStep]?.text ?? '';
      if (line) speakText(line, { warm: true });
    } else if (state.streak === 2 || state.streak >= 3) {
      speakText(speech, { warm: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [speech, answeredRight, helpMode, helpStep, help]);

  return (
    <div className="lesson-screen lesson-screen--practice r2-qp">
      <header className="topbar">
        <BackButton onClick={onExit} label="Back to map" />
        <div className="lesson-chip r2-qp__chip">
          <span className="lesson-chip__glyph r2-qp__chipicon">
            <BoltIcon size={20} />
          </span>
          <span className="lesson-chip__long">Quick Play</span>
          <span className="lesson-chip__short">Quick</span>
        </div>
        <div className="r2-qp__hud">
          <span className="chip r2-qp__streak" title="Your streak" aria-label={`Streak ${state.streak}`}>
            <StreakIcon size={22} />
            <span>{state.streak}</span>
          </span>
          <span className="chip r2-qp__level" title="Level" aria-label={`Level ${state.level}`}>
            <span className="r2-qp__lvlword">Level </span>
            <span>{state.level}</span>
          </span>
        </div>
        <MuteButton muted={save.muted} onToggle={onToggleMute} />
      </header>

      <main className="practice r2-qp__main">
        <aside className="buddy r2-qp__buddy">
          <div className="buddy__art r2-qp__art">
            <Mathling stage={stage} pose={pose} feed={feed} title="Pip" />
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
                  {!isSentencePrompt(help.problem) && <span className="equation__eq">=</span>}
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
                  <span>{helpStep < help.steps.length - 1 ? 'Next step' : 'Keep going'}</span>
                  <ArrowIcon />
                </button>
              </div>
            </div>
          ) : (
            <div className="card problem-card r2-qp__card">
              <div className="problem-card__chips">
                <span className="chip chip--challenge r2-qp__tag">
                  <BoltIcon size={16} /> Quick Play
                </span>
                <span className="problem-card__count">
                  Best streak: <strong>{state.best}</strong>
                </span>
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

              <div className="problem-visual">
                <ProblemVisual problem={shown} reveal={answeredRight ? fullReveal(shown) : 0} />
              </div>

              {answeredRight && (
                <p className="r2-qp__yum" aria-hidden="true">
                  <BerryIcon size={20} tone="gold" /> Yum! Pip grew a little!
                </p>
              )}

              <NumberPad
                onDigit={pressDigit}
                onBackspace={pressBackspace}
                onCheck={pressCheck}
                disabled={locked}
                typed={typed}
              />
            </div>
          )}
        </section>
      </main>

      <Confetti burst={burst} />
    </div>
  );
}
