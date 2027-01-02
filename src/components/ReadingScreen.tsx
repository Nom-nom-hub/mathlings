import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from 'react';
import { sfx, speakText, stopSpeech } from '../game/audio';
import { getReadingLesson } from '../game/reading-curriculum';
import type { Lesson, LessonId } from '../game/types';
import { completedCount, type SaveState } from '../game/storage';
import type { ReadingOption, ReadingQuestion } from '../game/reading';
import { Confetti } from './Confetti';
import { BackButton, LessonGlyph, MuteButton } from './Controls';
import { GrowthScreen } from './GrowthScreen';
import { Mathling } from './Mathling';
import { usePipPose } from './usePipPose';
import { ReadingPicture } from './ReadingPicture';
import { WorldScene } from './worldArt';
import { PRAISE } from './LessonParts';
import { ReadAloudButton } from './ReadAloudButton';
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

function shuffleOptions(options: ReadingOption[], seed: string): ReadingOption[] {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const out = [...options];
  for (let i = out.length - 1; i > 0; i--) {
    h = (Math.imul(h, 1664525) + 1013904223) >>> 0;
    const j = h % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function ReadingScreen({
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
  const rl = getReadingLesson(lesson.id);
  if (!rl) throw new Error(`Missing reading lesson ${lesson.id}`);
  const questions = useMemo(() => levelQuestions<ReadingQuestion>('reading', rl as unknown as AnyLesson, level), [rl, level]);

  const [stage, setStage] = useState<Stage>({ name: 'teach', slide: 0 });
  const [qIndex, setQIndex] = useState(0);
  const [sub, setSub] = useState<Sub>('main');
  const [flash, setFlash] = useState<'right' | null>(null);
  const [smallWrong, setSmallWrong] = useState(false);
  const [solved, setSolved] = useState(0);
  const [wrongs, setWrongs] = useState(0);
  const [burst, setBurst] = useState(0);
  const [praiseIndex, setPraiseIndex] = useState(0);
  const [placed, setPlaced] = useState<(number | null)[]>([]);
  const [dragging, setDragging] = useState<{ tileIndex: number; letter: string; x: number; y: number } | null>(null);
  const prevStage = useMemo(() => completedCount(save), [save]);
  const timers = useRef<number[]>([]);
  const dragRef = useRef<{ tileIndex: number; startX: number; startY: number; moved: boolean; pointerId: number } | null>(null);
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
    const slide = rl.slides[stage.slide];
    if (!slide) return undefined;
    const t = window.setTimeout(() => speakText(slide.readAloud), 220);
    return () => window.clearTimeout(t);
  }, [rl, stage]);

  // Warm voice for reading praise and help lines. The old line is cancelled first.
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

  // Reset the tile board when a new question or sub-step starts.
  useEffect(() => {
    if (q?.type === 'tiles' && q.hide) setPlaced(Array(q.hide.length).fill(null));
    else setPlaced([]);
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
    setPlaced([]);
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

  const chooseOption = (option: ReadingOption, isSmall: boolean) => {
    if (flash === 'right') return;
    const active = isSmall ? smallQ : q;
    if (!active) return;
    if (isSmall && smallWrong) return;
    if (sub !== 'main' && sub !== 'small') return;
    const correct = option.id === active.answer;
    if (correct) {
      sfx.pick();
      finishCorrect();
    } else {
      markWrong();
      if (isSmall) {
        setSmallWrong(true);
      } else {
        setSub('help');
      }
    }
  };

  /* ---------------- letter tiles ---------------- */

  const hide = q?.type === 'tiles' ? q.hide ?? [] : [];
  const tileWord = q?.word ?? '';
  const tiles = q?.tiles ?? [];
  const blankCount = hide.length;
  const blankSlotFor = (charIndex: number) => hide.indexOf(charIndex);
  const tileUsed = (tileIndex: number) => placed.includes(tileIndex);

  const builtWord = (nextPlaced: (number | null)[]) => {
    let out = '';
    let slot = 0;
    for (let i = 0; i < tileWord.length; i++) {
      if (hide.includes(i)) {
        const t = nextPlaced[slot];
        out += t === null || t === undefined ? '_' : tiles[t];
        slot += 1;
      } else {
        out += tileWord[i];
      }
    }
    return out;
  };

  const placeTile = useCallback(
    (tileIndex: number, blankIndex: number) => {
      if (!q || q.type !== 'tiles' || sub !== 'main' || flash === 'right') return;
      setPlaced((prev) => {
        const next = [...prev];
        const old = next.indexOf(tileIndex);
        if (old >= 0) next[old] = null;
        next[blankIndex] = tileIndex;
        return next;
      });
      sfx.pick();
    },
    [flash, q, sub],
  );

  // Check the word as soon as every blank has a tile.
  useEffect(() => {
    if (stage.name !== 'practice' || sub !== 'main' || flash === 'right') return undefined;
    if (!q || q.type !== 'tiles' || !q.hide || !q.word || !q.tiles) return undefined;
    if (placed.length !== q.hide.length || placed.some((v) => v === null)) return undefined;
    const built = builtWord(placed);
    const t = window.setTimeout(() => {
      if (built === q.word) finishCorrect();
      else {
        markWrong();
        setSub('help');
      }
    }, 420);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [placed, sub, flash, stage.name, qIndex]);

  // Keep a ref to the latest placeTile for pointer handlers.
  const placeRef = useRef(placeTile);
  useEffect(() => {
    placeRef.current = placeTile;
  }, [placeTile]);

  const tapTile = (tileIndex: number) => {
    if (suppressClickRef.current) {
      suppressClickRef.current = false;
      return;
    }
    if (!q || q.type !== 'tiles' || sub !== 'main' || flash === 'right') return;
    if (tileUsed(tileIndex)) return;
    const open = placed.findIndex((v) => v === null);
    if (open < 0) return;
    placeRef.current(tileIndex, open);
  };

  const startTileDrag = (e: ReactPointerEvent<HTMLButtonElement>, tileIndex: number) => {
    if (!q || q.type !== 'tiles' || sub !== 'main' || flash === 'right') return;
    if (tileUsed(tileIndex)) return;
    dragRef.current = { tileIndex, startX: e.clientX, startY: e.clientY, moved: false, pointerId: e.pointerId };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Older browsers: pointer moves still reach the window.
    }
    setDragging({ tileIndex, letter: tiles[tileIndex], x: e.clientX, y: e.clientY });
  };

  const moveTileDrag = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const d = dragRef.current;
    if (!d || d.pointerId !== e.pointerId) return;
    if (Math.hypot(e.clientX - d.startX, e.clientY - d.startY) > 8) d.moved = true;
    if (d.moved) setDragging({ tileIndex: d.tileIndex, letter: tiles[d.tileIndex], x: e.clientX, y: e.clientY });
  };

  const endTileDrag = (e: ReactPointerEvent<HTMLButtonElement>) => {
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
      // A plain tap fills the first empty blank.
      if (placed.findIndex((v) => v === null) >= 0) {
        suppressClickRef.current = true;
        tapTile(d.tileIndex);
      }
      return;
    }
    suppressClickRef.current = true;
    const el = document.elementFromPoint(e.clientX, e.clientY);
    const blankEl = el instanceof Element ? el.closest('[data-blank]') : null;
    if (blankEl) {
      const blankIndex = Number(blankEl.getAttribute('data-blank'));
      if (Number.isInteger(blankIndex) && blankIndex >= 0 && blankIndex < blankCount) {
        placeRef.current(d.tileIndex, blankIndex);
      }
    }
    window.setTimeout(() => {
      suppressClickRef.current = false;
    }, 60);
  };

  const removeBlank = (blankIndex: number) => {
    if (sub !== 'main' || flash === 'right') return;
    sfx.clear();
    setPlaced((prev) => {
      const next = [...prev];
      next[blankIndex] = null;
      return next;
    });
  };

  /* ---------------- teach ---------------- */

  const lessonStyle = { '--lesson-color': rl.color, '--lesson-dark': rl.colorDark } as CSSProperties;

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
    const slide = rl.slides[stage.slide] ?? rl.slides[0];
    const isLast = stage.slide >= rl.slides.length - 1;
    const stageNum = Math.max(prevStage, completedCount(save));
    const nextSlide = () => {
      if (stage.slide < rl.slides.length - 1) {
        sfx.pop();
        setStage({ name: 'teach', slide: stage.slide + 1 });
      } else {
        sfx.pop();
        stopSpeech();
        setStage({ name: 'practice' });
      }
    };
    return (
      <div className="lesson-screen lesson-screen--teach r12-lesson" style={lessonStyle}>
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

          <section className="card teach-card r11-card-in r12-teach-card" key={`${rl.id}-${stage.slide}`} data-slide={stage.slide}>
            <div className="r26-scene r12-teach-card__art">
              {slide.picture ? (
                <ReadingPicture id={slide.picture} size={170} />
              ) : (
                <WorldScene icon={rl.icon} className="r26-worldart" />
              )}
            </div>
            <div className="r12-teach-card__head">
              <span className="r12-chip">{slide.tag ?? 'Read'}</span>
              <span className="r12-teach-card__step">
                {stage.slide + 1} of {rl.slides.length}
              </span>
            </div>
            <h1 className="r12-teach-card__title">{slide.title}</h1>

            {slide.target && (
              <div className="r12-bigread">
                <span className="r12-bigread__text">{slide.target}</span>
              </div>
            )}

            <div className="r12-teach-lines">
              {slide.lines.map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>

            <div className="r39-teach-tools">
              <ReadAloudButton text={slide.readAloud} />
              {level !== 'hard' && <SayAnotherWay subject="Reading" text={slide.readAloud} cacheKey={`${rl.id}|${stage.slide}`} />}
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

  const shown = sub === 'small' && smallQ ? smallQ : q;
  const buddyStage = Math.max(prevStage, completedCount(save));
  const fallbackPic = q?.picture ?? q?.story?.picture;
  const helpPic = q?.picture ?? q?.story?.picture;
  const smallOptions = sub === 'small' && smallQ?.options ? shuffleOptions(smallQ.options, `${smallQ.id}-${qIndex}`) : [];
  const mainOptions = sub === 'main' && q?.options ? shuffleOptions(q.options, q.id) : [];
  const currentOptions = sub === 'small' ? smallOptions : mainOptions;
  const praise = PRAISE[(praiseIndex - 1 + PRAISE.length) % PRAISE.length];

  let speech: string;
  if (answeredRight) speech = praise;
  else if (sub === 'help') speech = "That's okay! Let's look together.";
  else if (sub === 'small') speech = smallWrong ? 'Almost! Look at the picture and try again.' : 'Here is a smaller one.';
  else if (q?.story) speech = 'Read the story. You can hear it too!';
  else if (q?.type === 'tiles') speech = 'Drag the letters to build the word.';
  else speech = 'Read or hear it, then pick.';

  const inHelp = sub === 'help';
  const inSmall = sub === 'small';

  return (
    <div className="lesson-screen lesson-screen--practice r12-lesson" style={lessonStyle}>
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
                {helpPic && <ReadingPicture id={helpPic} size={132} />}
                <div className="r12-help__say">
                  <p className="r12-explain">{q.explain}</p>
                  <SpeakButton text={q.explain} label="Hear the explanation" size="lg" />
                  {level === 'hard' && <SayAnotherWay subject="Reading" text={q.explain} cacheKey={`${q.id}-help`} />}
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
                  setPlaced(Array(blankCount).fill(null));
                  if (smallQ) speakText(smallQ.prompt);
                }}
              >
                Try a smaller one
              </button>
            </div>
          ) : (
            <div
              key={`${q?.id}-${sub}`}
              className={`card problem-card r11-card-in r12-question ${inSmall ? 'r12-question--small' : ''} ${answeredRight ? 'r12-question--right' : ''}`}
              data-question={q?.id}
              data-sub={sub}
            >
              <div className="problem-card__chips">
                {inSmall ? (
                  <span className="chip chip--retry">Smaller question</span>
                ) : q?.type === 'tiles' ? (
                  <span className="chip chip--guided">Build the word</span>
                ) : q?.story ? (
                  <span className="chip chip--guided">Story Time</span>
                ) : (
                  <span className="chip chip--guided">Your turn</span>
                )}
                <span className="problem-card__count">
                  {qIndex + 1} of {questions.length}
                </span>
              </div>

              {shown?.story && !inSmall && (
                <div className="r12-story" data-story={shown.story.title}>
                  <div className="r12-story__art">
                    <ReadingPicture id={shown.story.picture} size={128} />
                  </div>
                  <div className="r12-story__text">
                    <div className="r12-story__head">
                      <h3>{shown.story.title}</h3>
                      <SpeakButton text={shown.story.text} label="Hear the story" size="lg" />
                    </div>
                    <p className="r12-story__body">{shown.story.text}</p>
                  </div>
                </div>
              )}

              <div className="r12-promptrow">
                <p className="r12-prompt">{shown?.prompt}</p>
                <SpeakButton text={shown?.prompt ?? ''} label="Hear the question" />
              </div>

              {!inSmall && q && (
                <div className="r12-readrow">
                  {(level !== 'hard' || wrongs > 0) && q.picture && <ReadingPicture id={q.picture} size={q.type === 'tiles' || q.story ? 128 : 150} />}
                  <div className="r12-readrow__main">
                    {q.story ? (
                      <div className="r12-bigread r12-bigread--soft">
                        <span className="r12-bigread__label">Story:</span>
                        <span className="r12-bigread__text r12-bigread__text--small">{q.story.title}</span>
                        <SpeakButton text={q.story.text} label="Hear the story" size="lg" />
                      </div>
                    ) : (
                      <>
                        <div className="r12-bigread">
                          <span className="r12-bigread__text">{q.target ?? q.readAloud}</span>
                          <SpeakButton text={q.readAloud} label="Hear it" size="lg" />
                        </div>

                        {q.type === 'tiles' && (
                          <div className="r12-tiles" data-word={q.word}>
                            <div className="r12-word" aria-label={`Build the word ${q.word}`}>
                              {q.word?.split('').map((ch, i) => {
                                const slot = blankSlotFor(i);
                                if (slot < 0) {
                                  return (
                                    <span key={i} className="r12-letter r12-letter--fixed">
                                      {ch}
                                    </span>
                                  );
                                }
                                const tileIdx = placed[slot];
                                const letter = tileIdx === null || tileIdx === undefined ? '' : tiles[tileIdx];
                                return (
                                  <button
                                    key={i}
                                    type="button"
                                    className={`r12-letter r12-blank ${letter ? 'r12-blank--full' : ''}`}
                                    data-blank={slot}
                                    aria-label={letter ? `Letter ${letter}. Tap to remove.` : 'Empty letter spot'}
                                    onClick={() => removeBlank(slot)}
                                    disabled={answeredRight || sub !== 'main'}
                                  >
                                    {letter || <span className="r12-blank__dot" />}
                                  </button>
                                );
                              })}
                            </div>
                            <div className="r12-bank" role="group" aria-label="Letter tiles">
                              {tiles.map((t, i) => {
                                const used = tileUsed(i);
                                return (
                                  <button
                                    key={`${t}-${i}`}
                                    type="button"
                                    className={`r12-tile ${used ? 'r12-tile--used' : ''} ${dragging?.tileIndex === i ? 'r12-tile--dragging' : ''}`}
                                    data-tile={t}
                                    data-tile-index={i}
                                    aria-label={`Letter tile ${t}`}
                                    disabled={used || answeredRight}
                                    onPointerDown={(e) => startTileDrag(e, i)}
                                    onPointerMove={moveTileDrag}
                                    onPointerUp={endTileDrag}
                                    onPointerCancel={() => {
                                      dragRef.current = null;
                                      setDragging(null);
                                    }}
                                    onClick={() => tapTile(i)}
                                  >
                                    {t}
                                  </button>
                                );
                              })}
                            </div>
                            <p className="r12-tiles__hint">Drag a tile to the empty spot, or tap a tile.</p>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                </div>
              )}

              {inSmall && fallbackPic && (
                <div className="r12-readrow r12-readrow--small">
                  <ReadingPicture id={fallbackPic} size={112} />
                  <div className="r12-readrow__main">
                    <div className="r12-bigread r12-bigread--soft">
                      <span className="r12-bigread__label">Hear it again:</span>
                      <span className="r12-bigread__text r12-bigread__text--small">{q?.target ?? q?.readAloud}</span>
                      <SpeakButton text={q?.readAloud ?? ''} label="Hear it again" size="lg" />
                    </div>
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

              {!inHelp && (
                <div
                  className={`r12-options ${inSmall ? 'r12-options--two' : ''}`}
                  role="group"
                  aria-label="Answer choices"
                >
                  {currentOptions.map((o) => {
                    const active = sub === 'small' ? smallQ : q;
                    const isRightChoice = answeredRight && active && o.id === active.answer;
                    return (
                      <div key={o.id} className={`r12-option ${isRightChoice ? 'r12-option--right' : ''}`}>
                        <button
                          type="button"
                          className="r12-option__pick"
                          data-option={o.id}
                          onClick={() => chooseOption(o, inSmall)}
                          disabled={answeredRight || (inSmall && smallWrong)}
                        >
                          {o.picture && <ReadingPicture id={o.picture} size={78} />}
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
        <div className="r12-dragghost" style={{ left: dragging.x, top: dragging.y }} aria-hidden="true">
          {dragging.letter}
        </div>
      )}

      <Confetti burst={burst} />
    </div>
  );
}
