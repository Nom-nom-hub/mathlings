import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from 'react';
import { sfx, speakText, stopSpeech } from '../game/audio';
import { getScienceLesson } from '../game/science-curriculum';
import type { ScienceOption, ScienceSortQ, ScienceQuestion } from '../game/science';
import type { Lesson, LessonId } from '../game/types';
import { completedCount, type SaveState } from '../game/storage';
import { Confetti } from './Confetti';
import { BackButton, LessonGlyph, MuteButton } from './Controls';
import { GrowthScreen } from './GrowthScreen';
import { Mathling } from './Mathling';
import { usePipPose } from './usePipPose';
import { SciencePicture } from './SciencePicture';
import { PRAISE } from './LessonParts';
import { SayAnotherWay } from './SayAnotherWay';
import { levelQuestions, type AnyLesson } from '../game/level-questions';
import type { AgeLevel } from '../game/levels';

type Props = {
  lesson: Lesson;
  save: SaveState;
  onBack: () => void;
  onYum: (lessonId: LessonId) => void;
  onComplete: (lessonId: LessonId) => void;
  onNextLesson: () => void;
  onToggleMute: () => void;
  wasCompletedBefore: boolean;
  level: AgeLevel;
};

type Stage = { name: 'teach'; slide: number } | { name: 'practice' } | { name: 'growth' };
type Sub = 'main' | 'help' | 'small';

function SpeakIcon() {
  return (
    <svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true" focusable="false">
      <path d="M5 12 H11 L18 6 V26 L11 20 H5 Z" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M22 11 C 26 14, 26 18, 22 21 M25 7 C 31 12, 31 20, 25 25" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
    </svg>
  );
}

function SpeakButton({ text, label, size = 'md' }: { text: string; label?: string; size?: 'sm' | 'md' | 'lg' }) {
  return (
    <button
      type="button"
      className={`r12-speak r12-speak--${size}`}
      data-action="speak"
      data-speak={text}
      aria-label={label ?? `Hear it: ${text}`}
      onClick={(e) => {
        e.stopPropagation();
        sfx.tap();
        speakText(text);
      }}
    >
      <SpeakIcon />
    </button>
  );
}

function shuffle<T>(items: T[], seed: string): T[] {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    h = (Math.imul(h, 1664525) + 1013904223) >>> 0;
    const j = h % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Shuffle a sequence so it is not already in answer order. */
function shuffleSteps<T>(steps: T[], seed: string): T[] {
  const out = shuffle(steps, seed);
  if (out.length > 1 && out.every((x, i) => x === steps[i])) out.push(out.shift() as T);
  return out;
}

export function ScienceScreen({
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
  const sl = getScienceLesson(lesson.id);
  if (!sl) throw new Error(`Missing science lesson ${lesson.id}`);
  const questions = useMemo(() => levelQuestions<ScienceQuestion>('science', sl as unknown as AnyLesson, level), [sl, level]);

  const [stage, setStage] = useState<Stage>({ name: 'teach', slide: 0 });
  const [qIndex, setQIndex] = useState(0);
  const [sub, setSub] = useState<Sub>('main');
  const [flash, setFlash] = useState<'right' | null>(null);
  const [smallWrong, setSmallWrong] = useState(false);
  const [solved, setSolved] = useState(0);
  const [wrongs, setWrongs] = useState(0);
  const [burst, setBurst] = useState(0);
  const [praiseIndex, setPraiseIndex] = useState(0);
  const [placedSort, setPlacedSort] = useState<Record<string, string>>({});
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [orderPicked, setOrderPicked] = useState<string[]>([]);
  const [labelPlaced, setLabelPlaced] = useState<string | null>(null);
  const [labelLock, setLabelLock] = useState(false);
  const [dragging, setDragging] = useState<{ id: string; label: string; x: number; y: number } | null>(null);
  const prevStage = useMemo(() => completedCount(save), [save]);
  const timers = useRef<number[]>([]);
  const dragRef = useRef<{ id: string; label: string; startX: number; startY: number; moved: boolean; pointerId: number } | null>(null);
  const suppressClickRef = useRef(false);

  const clearTimers = useCallback(() => {
    for (const t of timers.current) window.clearTimeout(t);
    timers.current = [];
  }, []);

  useEffect(() => {
    return () => {
      clearTimers();
      stopSpeech();
    };
  }, [clearTimers]);

  const q = questions[qIndex];
  const smallQ = q?.small;
  const answeredRight = flash === 'right';
  const pose = usePipPose({
    correct: stage.name === 'practice' && answeredRight,
    wrong: stage.name === 'practice' && (sub === 'help' || (sub === 'small' && smallWrong)),
    resetKey: `${qIndex}-${sub}-${stage.name}`,
  });

  // Read each teach slide aloud when it opens, and clear any lingering speech.
  useEffect(() => {
    if (stage.name !== 'teach') return undefined;
    const slide = sl.slides[stage.slide];
    if (!slide) return undefined;
    const t = window.setTimeout(() => speakText(slide.readAloud), 220);
    return () => window.clearTimeout(t);
  }, [sl, stage]);

  // Warm voice for science praise and help lines. The old line is cancelled first.
  useEffect(() => {
    if (stage.name !== 'practice') return;
    if (flash === 'right') {
      speakText(PRAISE[(praiseIndex - 1 + PRAISE.length) % PRAISE.length], { warm: true });
    } else if (sub === 'help' && q) {
      speakText(`That's okay! Let's look together. ${q.explain}`, { warm: true });
    } else if (sub === 'small') {
      speakText(smallWrong ? 'Almost! Look at the picture and try again.' : 'Here is a smaller one.', { warm: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage.name, sub, qIndex, flash, smallWrong, praiseIndex, q]);

  // Reset interactive widgets whenever the question or sub-step changes.
  useEffect(() => {
    setPlacedSort({});
    setSelectedItem(null);
    setOrderPicked([]);
    setLabelPlaced(null);
    setLabelLock(false);
    setDragging(null);
    dragRef.current = null;
  }, [qIndex, sub, q]);

  const nextQuestion = useCallback(() => {
    if (qIndex + 1 >= questions.length) {
      onComplete(lesson.id);
      clearTimers();
      sfx.tap();
      setStage({ name: 'growth' });
      return;
    }
    setQIndex((i) => i + 1);
    setSub('main');
    setFlash(null);
    setSmallWrong(false);
  }, [clearTimers, lesson.id, onComplete, qIndex, questions.length]);

  const finishCorrect = useCallback(() => {
    setFlash('right');
    setSolved((s) => s + 1);
    onYum(lesson.id);
    const next = praiseIndex;
    setPraiseIndex(next + 1);
    sfx.correct(next + 1);
    timers.current.push(window.setTimeout(() => sfx.feed(), 150));
    setBurst((b) => b + 1);
    timers.current.push(window.setTimeout(() => nextQuestion(), 1250));
  }, [nextQuestion, onYum, lesson.id, praiseIndex]);

  const markWrong = useCallback(() => {
    setWrongs((w) => w + 1);
    sfx.wrong();
    sfx.pipTalk();
    setFlash(null);
  }, []);

  const chooseOption = (option: ScienceOption, isSmall: boolean) => {
    if (flash === 'right') return;
    if (isSmall && smallWrong) return;
    if (sub !== 'main' && sub !== 'small') return;
    let correct = false;
    if (isSmall) {
      if (!smallQ) return;
      correct = option.id === smallQ.answer;
    } else {
      if (!q || q.type !== 'choice') return;
      correct = option.id === q.answer;
    }
    if (correct) {
      sfx.pick();
      finishCorrect();
    } else {
      markWrong();
      if (isSmall) setSmallWrong(true);
      else setSub('help');
    }
  };

  /* ---------------- sort: tap an item, then tap its group ---------------- */

  const sortItems = q?.type === 'sort' ? shuffle(q.items, `${q.id}-items`) : [];
  const placeSortItem = useCallback(
    (itemId: string, groupId: string) => {
      if (sub !== 'main' || flash === 'right' || !q || q.type !== 'sort') return;
      if (placedSort[itemId]) return;
      const next = { ...placedSort, [itemId]: groupId };
      setPlacedSort(next);
      setSelectedItem(null);
      sfx.pick();
      if (q.answer[itemId] !== groupId) {
        markWrong();
        setSub('help');
        return;
      }
      if (q.items.every((it) => next[it.id])) finishCorrect();
    },
    [finishCorrect, flash, markWrong, placedSort, q, sub],
  );

  /* ---------------- order: tap the steps in the right order ---------------- */

  const orderSteps = q?.type === 'order' ? shuffleSteps(q.steps, `${q.id}-order`) : [];
  const tapOrderStep = (stepId: string) => {
    if (sub !== 'main' || flash === 'right' || !q || q.type !== 'order') return;
    if (orderPicked.includes(stepId)) return;
    const expected = q.answer[orderPicked.length];
    if (stepId !== expected) {
      markWrong();
      setSub('help');
      return;
    }
    const next = [...orderPicked, stepId];
    setOrderPicked(next);
    sfx.pick();
    if (next.length === q.answer.length) finishCorrect();
  };

  /* ---------------- label: drag or tap a word into the blank ---------------- */

  const labelOptions = q?.type === 'label' ? shuffle(q.labels, `${q.id}-labels`) : [];

  const placeLabel = useCallback(
    (labelId: string) => {
      if (sub !== 'main' || flash === 'right' || labelLock || !q || q.type !== 'label') return;
      setLabelPlaced(labelId);
      setLabelLock(true);
      sfx.pick();
      if (labelId === q.answer) {
        timers.current.push(window.setTimeout(() => finishCorrect(), 460));
      } else {
        markWrong();
        setSub('help');
      }
    },
    [finishCorrect, flash, labelLock, markWrong, q, sub],
  );

  const tapLabel = (labelId: string) => {
    if (suppressClickRef.current) {
      suppressClickRef.current = false;
      return;
    }
    placeLabel(labelId);
  };

  const startLabelDrag = (e: ReactPointerEvent<HTMLButtonElement>, opt: ScienceOption) => {
    if (sub !== 'main' || flash === 'right' || labelLock || labelPlaced) return;
    dragRef.current = { id: opt.id, label: opt.label, startX: e.clientX, startY: e.clientY, moved: false, pointerId: e.pointerId };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Older browsers: pointer moves still reach the window.
    }
    setDragging({ id: opt.id, label: opt.label, x: e.clientX, y: e.clientY });
  };

  const moveLabelDrag = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const d = dragRef.current;
    if (!d || d.pointerId !== e.pointerId) return;
    if (Math.hypot(e.clientX - d.startX, e.clientY - d.startY) > 8) d.moved = true;
    if (d.moved) setDragging({ id: d.id, label: d.label, x: e.clientX, y: e.clientY });
  };

  const endLabelDrag = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const d = dragRef.current;
    if (!d || d.pointerId !== e.pointerId) return;
    dragRef.current = null;
    setDragging(null);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore.
    }
    if (!d.moved) {
      suppressClickRef.current = true;
      placeLabel(d.id);
      return;
    }
    suppressClickRef.current = true;
    const el = document.elementFromPoint(e.clientX, e.clientY);
    const blank = el instanceof Element ? el.closest('[data-label-blank]') : null;
    if (blank) placeLabel(d.id);
    window.setTimeout(() => {
      suppressClickRef.current = false;
    }, 60);
  };

  const removeLabel = () => {
    if (sub !== 'main' || flash === 'right' || labelLock) return;
    sfx.clear();
    setLabelPlaced(null);
  };

  /* ---------------- teach ---------------- */

  const lessonStyle = { '--lesson-color': sl.color, '--lesson-dark': sl.colorDark } as CSSProperties;

  if (stage.name === 'growth') {
    return (
      <GrowthScreen
        lesson={lesson}
        save={save}
        prevStage={prevStage}
        grew={!wasCompletedBefore}
        solved={solved}
        wrongs={wrongs}
        onBack={onBack}
        onNext={onNextLesson}
        onToggleMute={onToggleMute}
      />
    );
  }

  if (stage.name === 'teach') {
    const slide = sl.slides[stage.slide] ?? sl.slides[0];
    const isLast = stage.slide >= sl.slides.length - 1;
    const stageNum = Math.max(prevStage, completedCount(save));
    const nextSlide = () => {
      if (stage.slide < sl.slides.length - 1) {
        sfx.pop();
        setStage({ name: 'teach', slide: stage.slide + 1 });
      } else {
        sfx.pop();
        stopSpeech();
        setStage({ name: 'practice' });
      }
    };
    return (
      <div className="lesson-screen lesson-screen--teach r12-lesson r17-lesson" style={lessonStyle}>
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

        <main className="teach r12-teach">
          <aside className="teach__buddy" aria-hidden="true">
            <Mathling stage={stageNum} pose="idle" />
            <div className="bubble bubble--small">{slide.tag ?? 'Look!'}</div>
          </aside>

          <section className="card teach-card r11-card-in r12-teach-card r17-teach-card" key={`${sl.id}-${stage.slide}`} data-slide={stage.slide}>
            <div className="r12-teach-card__head">
              <span className="r12-chip">{slide.tag ?? 'Big idea'}</span>
              <span className="r12-teach-card__step">
                {stage.slide + 1} of {sl.slides.length}
              </span>
            </div>
            <h1 className="r12-teach-card__title">{slide.title}</h1>

            <div className="r17-pic r17-pic--teach">
              <SciencePicture id={slide.picture} size={230} />
            </div>

            <div className="r12-teach-lines r17-teach-lines">
              {slide.lines.map((line, i) => (
                <div className="r17-sayline" key={i}>
                  <p>{line}</p>
                  <SpeakButton text={line} label={`Hear: ${line}`} size="sm" />
                </div>
              ))}
            </div>

            <div className="r39-teach-tools">
              <SpeakButton text={slide.readAloud} label="Hear the big idea" size="md" />
              {level !== 'hard' && <SayAnotherWay subject="Science" text={slide.readAloud} cacheKey={`${sl.id}|${stage.slide}`} />}
            </div>

            <button type="button" className="btn btn--primary r12-next" data-action="teach-next" onClick={nextSlide}>
              {isLast ? 'Your turn!' : 'Next'}
            </button>
          </section>
        </main>
      </div>
    );
  }

  /* ---------------- practice ---------------- */

  const inHelp = sub === 'help';
  const inSmall = sub === 'small';
  const buddyStage = Math.max(prevStage, completedCount(save));
  const smallOptions = inSmall && smallQ?.options ? shuffle(smallQ.options, `${q?.id ?? 'science'}-small-${qIndex}`) : [];
  const mainOptions = sub === 'main' && q?.type === 'choice' ? shuffle(q.options, q.id) : [];
  const currentOptions = inSmall ? smallOptions : mainOptions;
  const praise = PRAISE[(praiseIndex - 1 + PRAISE.length) % PRAISE.length];
  const guided = qIndex < 4;

  let speech: string;
  if (answeredRight) speech = praise;
  else if (sub === 'help') speech = "That's okay! Let's look together.";
  else if (sub === 'small') speech = smallWrong ? 'Almost! Look at the picture and try again.' : 'Here is a smaller one.';
  else if (q?.type === 'sort') speech = 'Tap a picture, then tap its group.';
  else if (q?.type === 'order') speech = 'Tap the steps in the right order.';
  else if (q?.type === 'label') speech = 'Drag the label to the blank.';
  else speech = guided ? 'Look and think. You can do it!' : 'Your turn! Show what you know.';

  return (
    <div className="lesson-screen lesson-screen--practice r12-lesson r17-lesson" style={lessonStyle}>
      <header className="topbar">
        <BackButton onClick={onBack} />
        <div className="lesson-chip">
          <span className="lesson-chip__glyph">
            <LessonGlyph icon={lesson.icon} size={22} />
          </span>
          <span className="lesson-chip__long">{lesson.title}</span>
          <span className="lesson-chip__short">{lesson.short}</span>
        </div>
        <div className="r12-progress" role="progressbar" aria-valuemin={0} aria-valuemax={questions.length} aria-valuenow={qIndex + (answeredRight ? 1 : 0)} aria-label="Lesson progress">
          {questions.map((_, i) => (
            <span key={i} className={`pdot ${i < qIndex || (i === qIndex && answeredRight) ? 'pdot--done' : ''} ${i === qIndex && !answeredRight ? 'pdot--now' : ''}`} />
          ))}
        </div>
        <MuteButton muted={save.muted} onToggle={onToggleMute} />
      </header>

      <main className="practice r12-practice">
        <aside className="buddy">
          <div className="buddy__art">
            <Mathling stage={buddyStage} pose={pose} />
          </div>
          <div className={`bubble bubble--buddy ${answeredRight ? 'bubble--yay' : ''}`} aria-live="polite">
            {speech}
          </div>
        </aside>

        <section className="play r12-play">
          {inHelp && q ? (
            <div className="card r12-help r11-card-in" data-panel="help">
              <span className="chip chip--retry">Let's try together</span>
              <h2 className="r12-help__title">Good try! Let's look.</h2>
              <div className="r12-help__body">
                {q.picture && <SciencePicture id={q.picture} size={132} />}
                <div className="r12-help__say">
                  <p className="r12-explain">{q.explain}</p>
                  <SpeakButton text={q.explain} label="Hear the explanation" size="lg" />
                  {level === 'hard' && <SayAnotherWay subject="Science" text={q.explain} cacheKey={`${q.id}-help`} />}
                </div>
              </div>
              <button
                type="button"
                className="btn btn--primary r12-next"
                data-action="smaller"
                onClick={() => {
                  sfx.pop();
                  setSub('small');
                  setSmallWrong(false);
                  if (smallQ) speakText(smallQ.prompt);
                }}
              >
                Try a smaller one
              </button>
            </div>
          ) : (
            <div
              key={`${q?.id}-${sub}`}
              className={`card problem-card r11-card-in r12-question r17-question ${inSmall ? 'r12-question--small' : ''} ${answeredRight ? 'r12-question--right' : ''}`}
              data-question={q?.id}
              data-sub={sub}
              data-type={inSmall ? 'small' : q?.type}
            >
              <div className="problem-card__chips">
                {inSmall ? (
                  <span className="chip chip--retry">Smaller question</span>
                ) : guided ? (
                  <span className="chip chip--guided">Guided practice</span>
                ) : (
                  <span className="chip chip--guided">Your turn</span>
                )}
                <span className="problem-card__count">
                  {qIndex + 1} of {questions.length}
                </span>
              </div>

              <div className="r12-promptrow">
                <p className="r12-prompt">{inSmall ? smallQ?.prompt : q?.prompt}</p>
                <SpeakButton text={(inSmall ? smallQ?.prompt : q?.prompt) ?? ''} label="Hear the question" />
              </div>

              {!inSmall && q?.picture && (level !== 'hard' || wrongs > 0) && (
                <div className="r17-pic r17-pic--question">
                  <SciencePicture id={q.picture} size={q.type === 'choice' ? 150 : 126} />
                </div>
              )}

              {inSmall && q?.picture && (
                <div className="r17-pic r17-pic--small">
                  <SciencePicture id={q.picture} size={112} />
                </div>
              )}

              {/* Hands-on interactions for the main question. */}
              {!inSmall && q?.type === 'sort' && (
                <div className="r17-sort" data-widget="sort">
                  <div className="r17-sort__bank" role="group" aria-label="Things to sort">
                    {sortItems.map((item) => {
                      const placed = placedSort[item.id];
                      if (placed) return null;
                      const selected = selectedItem === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          className={`r17-sort__item ${selected ? 'is-selected' : ''}`}
                          data-action="sort-item"
                          data-item={item.id}
                          aria-pressed={selected}
                          disabled={answeredRight}
                          onClick={() => {
                            if (answeredRight) return;
                            sfx.pick();
                            setSelectedItem(selected ? null : item.id);
                          }}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                  <p className="r17-hint">Tap a thing, then tap its group.</p>
                  <div className="r17-sort__groups" role="group" aria-label="Groups">
                    {(q as ScienceSortQ).groups.map((g) => {
                      const inside = q.items.filter((it) => placedSort[it.id] === g.id);
                      return (
                        <button
                          key={g.id}
                          type="button"
                          className={`r17-sort__bin ${selectedItem ? 'is-ready' : ''}`}
                          data-action="sort-group"
                          data-group={g.id}
                          disabled={answeredRight || !selectedItem}
                          onClick={() => {
                            if (selectedItem) placeSortItem(selectedItem, g.id);
                          }}
                        >
                          <span className="r17-sort__bin-name">{g.label}</span>
                          <span className="r17-sort__placed">
                            {inside.map((it) => (
                              <span key={it.id} className="r17-chip is-placed">{it.label}</span>
                            ))}
                            {inside.length === 0 && <span className="r17-sort__empty">Drop here</span>}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {!inSmall && q?.type === 'order' && (
                <div className="r17-order" data-widget="order">
                  <div className="r17-order__slots" aria-label="Your order">
                    {q.answer.map((_, i) => {
                      const pickedId = orderPicked[i];
                      const picked = pickedId ? q.steps.find((s) => s.id === pickedId) : null;
                      return (
                        <div key={i} className={`r17-order__slot ${picked ? 'is-full' : ''}`} data-action="order-slot">
                          <span className="r17-order__num">{i + 1}</span>
                          <span className="r17-order__label">{picked ? picked.label : '?'}</span>
                        </div>
                      );
                    })}
                  </div>
                  <p className="r17-hint">Tap the steps in the right order.</p>
                  <div className="r17-order__bank" role="group" aria-label="Steps in mixed order">
                    {orderSteps.map((step) => {
                      const used = orderPicked.includes(step.id);
                      return (
                        <button
                          key={step.id}
                          type="button"
                          className={`r17-order__step ${used ? 'is-used' : ''}`}
                          data-action="order-step"
                          data-step={step.id}
                          disabled={answeredRight || used}
                          onClick={() => tapOrderStep(step.id)}
                        >
                          {step.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {!inSmall && q?.type === 'label' && (
                <div className="r17-label" data-widget="label">
                  <div className="r17-label__sentence">
                    <span>{q.sentence.split('___')[0]}</span>
                    <button
                      type="button"
                      className={`r17-label__blank ${labelPlaced ? 'is-full' : ''}`}
                      data-label-blank="0"
                      aria-label={labelPlaced ? `${q.labels.find((l) => l.id === labelPlaced)?.label ?? ''}. Tap to remove.` : 'Empty word spot'}
                      onClick={removeLabel}
                      disabled={answeredRight || labelLock}
                    >
                      {labelPlaced ? q.labels.find((l) => l.id === labelPlaced)?.label : '___'}
                    </button>
                    <span>{q.sentence.split('___')[1] ?? ''}</span>
                  </div>
                  <p className="r17-hint">Drag a label to the blank, or tap a label.</p>
                  <div className="r17-label__bank" role="group" aria-label="Word labels">
                    {labelOptions.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        className={`r17-label__tile ${labelPlaced === opt.id ? 'is-used' : ''} ${dragging?.id === opt.id ? 'is-dragging' : ''}`}
                        data-label={opt.label}
                        data-action="label-tile"
                        disabled={answeredRight || labelLock || !!labelPlaced}
                        onPointerDown={(e) => startLabelDrag(e, opt)}
                        onPointerMove={moveLabelDrag}
                        onPointerUp={endLabelDrag}
                        onPointerCancel={() => {
                          dragRef.current = null;
                          setDragging(null);
                        }}
                        onClick={() => tapLabel(opt.id)}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {inSmall && smallWrong && smallQ && (
                <div className="r12-smallwrong" role="alert">
                  <div className="r12-help__say">
                    <p className="r12-explain">{smallQ.explain}</p>
                    <SpeakButton text={smallQ.explain} label="Hear the explanation" />
                  </div>
                  <button
                    type="button"
                    className="btn btn--primary r12-next r12-next--compact"
                    data-action="retry-small"
                    onClick={() => {
                      sfx.tap();
                      setSmallWrong(false);
                    }}
                  >
                    Try again
                  </button>
                </div>
              )}

              {/* Tap-the-answer options: three for the main choice question, two for the smaller one. */}
              {(inSmall || q?.type === 'choice') && !inHelp && (
                <div
                  className={`r12-options ${inSmall ? 'r12-options--two' : ''} ${!inSmall && q?.type === 'choice' && q.options.some((o) => o.picture) ? 'r17-options--pics' : ''}`}
                  role="group"
                  aria-label="Answer choices"
                >
                  {currentOptions.map((o) => {
                    const rightId = inSmall ? smallQ?.answer : q?.type === 'choice' ? q.answer : undefined;
                    const isRightChoice = answeredRight && o.id === rightId;
                    return (
                      <div key={o.id} className={`r12-option ${isRightChoice ? 'r12-option--right' : ''}`}>
                        <button
                          type="button"
                          className="r12-option__pick"
                          data-option={o.id}
                          onClick={() => chooseOption(o, inSmall)}
                          disabled={answeredRight || (inSmall && smallWrong)}
                        >
                          {o.picture && (
                            <span className="r17-option-pic">
                              <SciencePicture id={o.picture} size={70} />
                            </span>
                          )}
                          <span className="r12-option__label">{o.label}</span>
                        </button>
                        <SpeakButton text={o.say ?? o.label} label={`Hear ${o.label}`} size="sm" />
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </section>
      </main>

      {dragging && (
        <div className="r12-dragghost r17-dragghost" style={{ left: dragging.x, top: dragging.y }} aria-hidden="true">
          {dragging.label}
        </div>
      )}

      <Confetti burst={burst} />
    </div>
  );
}
