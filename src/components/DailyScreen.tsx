import { useCallback, useEffect, useRef, useState } from 'react';
import { sfx, speakText, stopSpeech } from '../game/audio';
import { buildHelp, mulberry32 } from '../game/problems';
import {
  SUBJECT_LABEL,
  checkDailyAnswer,
  dailyStreak,
  stickerCalendar,
  type DailyChoiceQuestion,
  type DailyDay,
  type DailyMathQuestion,
  type DailyQuestion,
} from '../game/daily';
import type { SaveState } from '../game/storage';
import { Confetti } from './Confetti';
import { BackButton, MuteButton, NumberPad, StarIcon, StreakIcon } from './Controls';
import { Mathling } from './Mathling';
import { fullReveal, isSentencePrompt, longPromptStyle } from './LessonParts';
import { usePipPose } from './usePipPose';
import { ProblemVisual } from './Visual';

type Props = {
  save: SaveState;
  profileName: string;
  day: DailyDay;
  stickers: string[];
  stage: number;
  feed: number;
  /** Called after a right answer. App moves the quest on and gives the sticker. */
  onCorrect: () => void;
  onExit: () => void;
  onToggleMute: () => void;
};

function SpeakerIcon() {
  return (
    <svg viewBox="0 0 32 32" width="22" height="22" aria-hidden="true" focusable="false">
      <path d="M5 12 H11 L18 6 V26 L11 20 H5 Z" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M22 11 C 26 14, 26 18, 22 21 M25 7 C 31 12, 31 20, 25 25" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
    </svg>
  );
}

function StickerCalendar({ stickers }: { stickers: string[] }) {
  const cells = stickerCalendar(stickers, Date.now());
  const weeks = [cells.slice(0, 7), cells.slice(7, 14)];
  return (
    <div className="r37-cal" data-testid="sticker-calendar" aria-label="Sticker calendar: this week and last week">
      {weeks.map((week, wi) => (
        <div className="r37-cal__week" key={wi}>
          <span className="r37-cal__wlabel">{wi === 0 ? 'Last week' : 'This week'}</span>
          <div className="r37-cal__grid">
            {week.map((cell) => (
              <div
                key={cell.key}
                className={`r37-cal__cell ${cell.hasSticker ? 'has-sticker' : ''} ${cell.isToday ? 'is-today' : ''} ${cell.isFuture ? 'is-future' : ''}`}
                title={`${cell.weekday} ${cell.dayNumber}${cell.hasSticker ? ' - sticker' : ''}`}
                aria-label={`${cell.weekday} ${cell.dayNumber}${cell.hasSticker ? ', sticker won' : ''}`}
              >
                <span className="r37-cal__letter" aria-hidden="true">{cell.letter}</span>
                <span className="r37-cal__day" aria-hidden="true">{cell.dayNumber}</span>
                {cell.hasSticker ? (
                  <span className="r37-cal__sticker" aria-hidden="true">
                    <StarIcon size={26} fill="#FFF3A8" stroke="#B87800" />
                  </span>
                ) : (
                  <span className="r37-cal__dot" aria-hidden="true" />
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function DoneView({
  profileName,
  stickers,
  stage,
  feed,
  onExit,
}: {
  profileName: string;
  stickers: string[];
  stage: number;
  feed: number;
  onExit: () => void;
}) {
  const streak = dailyStreak(stickers, Date.now());
  return (
    <section className="r37-daily-done" aria-label="Daily quest finished">
      <div className="r37-daily-done__pip">
        <Mathling stage={stage} pose="cheer" feed={feed} title="Pip is happy" />
      </div>
      <h2 className="r37-daily-done__title">Daily done, {profileName}!</h2>
      <p className="r37-daily-done__sub">You got a sticker for today.</p>
      <div className="r37-daily-done__sticker" aria-label="Today's sticker">
        <StarIcon size={64} fill="#FFF3A8" stroke="#B87800" />
      </div>
      <div className="r37-daily-done__streak" data-testid="daily-streak">
        <StreakIcon size={26} />
        <span>
          {streak} {streak === 1 ? 'day' : 'days'} in a row
        </span>
      </div>
      <StickerCalendar stickers={stickers} />
      <button type="button" className="btn btn--primary r37-daily-done__back" onClick={onExit} data-action="daily-home">
        Back to home
      </button>
    </section>
  );
}

function ChoiceBody({
  question,
  locked,
  correct,
  wrongId,
  hint,
  onPick,
}: {
  question: DailyChoiceQuestion;
  locked: boolean;
  correct: boolean;
  wrongId: string | null;
  hint: string;
  onPick: (id: string) => void;
}) {
  return (
    <div className="r37-daily-choices" role="group" aria-label="Answers">
      {question.options.map((option) => {
        const isRight = correct && option.id === question.answer;
        const isWrong = wrongId === option.id;
        return (
          <button
            key={option.id}
            type="button"
            className={`r37-opt ${isRight ? 'is-right' : ''} ${isWrong ? 'is-wrong' : ''}`}
            onClick={() => onPick(option.id)}
            disabled={locked}
            data-option={option.id}
          >
            <span>{option.label}</span>
          </button>
        );
      })}
      {hint && !correct && <p className="r37-daily-hint" role="status">{hint}</p>}
    </div>
  );
}

function MathBody({
  question,
  typed,
  locked,
  correct,
  hint,
  onDigit,
  onBackspace,
  onCheck,
}: {
  question: DailyMathQuestion;
  typed: string;
  locked: boolean;
  correct: boolean;
  hint: string;
  onDigit: (digit: string) => void;
  onBackspace: () => void;
  onCheck: () => void;
}) {
  const problem = question.problem;
  return (
    <div className="r37-daily-math">
      <div
        className={`equation r37-daily-eq ${correct ? 'equation--yay' : ''} ${isSentencePrompt(problem) ? 'equation--sentence' : ''} ${problem.prompt.length > 11 ? 'equation--long' : ''}`}
        style={longPromptStyle(problem)}
        aria-live="polite"
      >
        <span className="equation__prompt">{problem.prompt}</span>
        {!isSentencePrompt(problem) && <span className="equation__eq">=</span>}
        <span className={`equation__slot ${correct ? 'equation__slot--right' : ''} ${typed === '' && !correct ? 'equation__slot--empty' : ''}`}>
          {correct ? typed : typed || '?'}
        </span>
      </div>
      <div className="problem-visual r37-daily-visual">
        <ProblemVisual problem={problem} reveal={correct ? fullReveal(problem) : 0} />
      </div>
      {hint && !correct && <p className="r37-daily-hint" role="status">{hint}</p>}
      <NumberPad
        onDigit={onDigit}
        onBackspace={onBackspace}
        onCheck={onCheck}
        disabled={locked}
        typed={typed}
      />
    </div>
  );
}

export function DailyScreen({
  save,
  profileName,
  day,
  stickers,
  stage,
  feed,
  onCorrect,
  onExit,
  onToggleMute,
}: Props) {
  const [typed, setTyped] = useState('');
  const [wrongId, setWrongId] = useState<string | null>(null);
  const [correct, setCorrect] = useState(false);
  const [hint, setHint] = useState('');
  const [burst, setBurst] = useState(0);
  const timers = useRef<number[]>([]);
  const question: DailyQuestion | undefined = day.questions[day.index];
  const done = day.done;

  const pose = usePipPose({
    correct: correct && !done,
    wrong: hint !== '' && !correct,
    resetKey: `${day.date}-${day.index}-${done}`,
  });

  const clearTimers = useCallback(() => {
    for (const t of timers.current) window.clearTimeout(t);
    timers.current = [];
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  // A new question resets the answer area.
  useEffect(() => {
    setTyped('');
    setWrongId(null);
    setCorrect(false);
    setHint('');
    clearTimers();
  }, [day.date, day.index, clearTimers]);

  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, []);

  const finishAnswer = useCallback(() => {
    setBurst((b) => b + 1);
    setCorrect(true);
    sfx.correct(1);
    timers.current.push(
      window.setTimeout(() => {
        onCorrect();
      }, 1250),
    );
  }, [onCorrect]);

  const pickOption = (id: string) => {
    if (!question || question.kind !== 'choice' || correct) return;
    if (checkDailyAnswer(question, id)) {
      setWrongId(null);
      setHint('');
      sfx.feed();
      speakText(question.explain || 'That is right!', { warm: true });
      finishAnswer();
      return;
    }
    setWrongId(id);
    setHint('Not quite. Try again!');
    sfx.wrong();
    speakText('Not quite. Try again!', { warm: true });
  };

  const pressDigit = useCallback(
    (digit: string) => {
      if (done || correct || !question || question.kind !== 'math') return;
      setTyped((prev) => (prev.length >= 4 ? prev : prev + digit));
      sfx.pick();
    },
    [correct, done, question],
  );

  const pressBackspace = useCallback(() => {
    if (done || correct || !question || question.kind !== 'math') return;
    sfx.clear();
    setTyped((prev) => prev.slice(0, -1));
  }, [correct, done, question]);

  const pressCheck = useCallback(() => {
    if (done || correct || !question || question.kind !== 'math') return;
    if (typed === '') {
      sfx.clear();
      return;
    }
    const given = Number(typed);
    if (checkDailyAnswer(question, given)) {
      setHint('');
      sfx.feed();
      speakText('That is right!', { warm: true });
      finishAnswer();
      return;
    }
    sfx.wrong();
    try {
      const help = buildHelp(question.lessonId, question.problem, given, mulberry32((Date.now() ^ (given * 7919)) >>> 0));
      setHint(help.sentence || 'Not quite. Try again!');
    } catch {
      setHint('Not quite. Try again!');
    }
    setTyped('');
  }, [correct, done, finishAnswer, question, typed]);

  // Keyboard support on a laptop.
  useEffect(() => {
    if (done || !question || question.kind !== 'math') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key >= '0' && e.key <= '9') pressDigit(e.key);
      else if (e.key === 'Backspace') {
        e.preventDefault();
        pressBackspace();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        pressCheck();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [done, pressBackspace, pressCheck, pressDigit, question]);

  const header = (
    <header className="r37-daily-top">
      <BackButton onClick={onExit} />
      <div className="r37-daily-head">
        <h1>Pip's Daily</h1>
        <p>{done ? 'All done for today' : `Question ${Math.min(day.index + 1, day.questions.length)} of ${day.questions.length}`}</p>
      </div>
      <MuteButton muted={save.muted} onToggle={onToggleMute} />
    </header>
  );

  if (done || !question) {
    return (
      <div className="r37-daily-screen">
        {header}
        <main className="r37-daily-main">
          <DoneView profileName={profileName} stickers={stickers} stage={stage} feed={feed} onExit={onExit} />
        </main>
        <Confetti burst={burst} />
      </div>
    );
  }

  const subject = SUBJECT_LABEL[question.subject];
  const dots = day.questions.map((_, i) => (
    <span key={i} className={`r37-daily-dot ${i < day.index ? 'is-done' : ''} ${i === day.index ? 'is-now' : ''}`} />
  ));
  const locked = correct;

  return (
    <div className="r37-daily-screen">
      {header}
      <main className="r37-daily-main">
        <section className="r37-daily-hero" aria-label="Pip and progress">
          <div className="r37-daily-hero__pip">
            <Mathling stage={stage} pose={pose} feed={feed} title="Pip" />
          </div>
          <div className="r37-daily-hero__side">
            <div className="r37-daily-dots" aria-label={`Question ${day.index + 1} of ${day.questions.length}`}>{dots}</div>
            <div className="r37-daily-bubble" aria-live="polite">
              {correct ? 'Yum! That is right!' : `Let's do 5 quick questions!`}
            </div>
          </div>
        </section>

        <section className={`card r37-daily-q ${correct ? 'is-right' : ''}`} aria-label="Daily question">
          <div className="r37-daily-card__top">
            <span className={`chip r37-daily-subject r37-daily-subject--${question.subject}`}>{subject}</span>
            <span className="r37-daily-lesson">{question.lessonTitle}</span>
            {question.kind === 'choice' && (
              <button
                type="button"
                className="r37-daily-speak"
                onClick={() => speakText(question.readAloud || question.prompt)}
                aria-label={`Hear the question: ${question.readAloud || question.prompt}`}
                data-action="daily-speak"
              >
                <SpeakerIcon />
              </button>
            )}
          </div>

          {question.kind === 'choice' ? (
            <>
              {question.context && <p className="r37-daily-context">{question.context}</p>}
              <h2 className="r37-daily-prompt">{question.prompt}</h2>
              {correct && question.explain && <p className="r37-daily-explain">{question.explain}</p>}
              <ChoiceBody
                question={question}
                locked={locked}
                correct={correct}
                wrongId={wrongId}
                hint={hint}
                onPick={pickOption}
              />
            </>
          ) : (
            <>
              <MathBody
                question={question}
                typed={typed}
                locked={locked}
                correct={correct}
                hint={hint}
                onDigit={pressDigit}
                onBackspace={pressBackspace}
                onCheck={pressCheck}
              />
            </>
          )}
        </section>
      </main>
      <Confetti burst={burst} />
    </div>
  );
}
