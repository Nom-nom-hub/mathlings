import { useEffect, useRef, useState } from 'react';
import { getPipQuiz } from '../game/ai';
import { PIP_AI_CONFIG } from '../game/ai-config';
import { sfx } from '../game/audio';
import { feedScale, stageForWorlds, stageInfo, totalYummies } from '../game/growth';
import { browserStorage, completedWorlds, type SaveState } from '../game/storage';
import {
  TEACH_TOPICS,
  answerQuiz,
  cheerLine,
  createQuizState,
  loadTeachPip,
  localQuiz,
  recordRight,
  rightToday,
  saveTeachPip,
  topicById,
  type PipQuiz,
  type QuizState,
  type TeachPipState,
  type TeachTopicId,
} from '../game/teachpip';
import { BackButton, MuteButton, StarIcon } from './Controls';
import { Mathling, type MathlingPose } from './Mathling';
import { TopicArt, TeachPipIcon } from './art/TeachPipArt';
import type { AgeLevel } from '../game/levels';

type Props = {
  save: SaveState;
  profileId: string;
  level?: AgeLevel;
  onBack: () => void;
  onToggleMute: () => void;
};

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">
      <path d="M5 12.5 L10 17.5 L19 7" fill="none" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CrossIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
      <path d="M6 6 L18 18 M18 6 L6 18" fill="none" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Round 39: Teach Pip. A designed screen (never a chat box, no text input):
 * kid picks a picture topic, Pip asks one short question with three big
 * answer buttons, cheers when right, and gives a hint bubble when wrong so
 * the kid can try again. Local fallback works with no worker at all.
 */
export function TeachPipScreen({ save, profileId, level = 'medium', onBack, onToggleMute }: Props) {
  const stage = stageForWorlds(completedWorlds(save));
  const info = stageInfo(stage);
  const feed = feedScale(totalYummies(save.lessons));

  const [pipState, setPipState] = useState<TeachPipState>(() => loadTeachPip(browserStorage()));
  const [topic, setTopic] = useState<TeachTopicId | null>(null);
  const [quiz, setQuiz] = useState<PipQuiz | null>(null);
  const [quizState, setQuizState] = useState<QuizState | null>(null);
  const [loading, setLoading] = useState(false);
  const reqRef = useRef(0);
  const aliveRef = useRef(true);

  useEffect(() => {
    aliveRef.current = true;
    return () => {
      aliveRef.current = false;
      reqRef.current += 1;
    };
  }, []);

  useEffect(() => {
    saveTeachPip(browserStorage(), pipState);
  }, [pipState]);

  const right = rightToday(pipState, profileId);

  function loadQuestion(topicId: TeachTopicId, avoid?: string) {
    const req = ++reqRef.current;
    // With no worker URL, use the local bank at once: no thinking spinner at all.
    if (!(PIP_AI_CONFIG.workerUrl || '').trim()) {
      const q = localQuiz(topicId, avoid, level);
      setQuiz(q);
      setQuizState(createQuizState(q));
      setLoading(false);
      return;
    }
    setLoading(true);
    setQuiz(null);
    setQuizState(null);
    void getPipQuiz(topicId, avoid, level).then((q) => {
      if (!aliveRef.current || req !== reqRef.current) return;
      setQuiz(q);
      setQuizState(createQuizState(q));
      setLoading(false);
    });
  }

  function pickTopic(id: TeachTopicId) {
    sfx.tap();
    setTopic(id);
    loadQuestion(id);
  }

  function changeTopic() {
    sfx.tap();
    reqRef.current += 1;
    setTopic(null);
    setQuiz(null);
    setQuizState(null);
    setLoading(false);
  }

  function anotherOne() {
    if (!topic) return;
    sfx.tap();
    loadQuestion(topic, quiz?.question);
  }

  function answer(choiceIndex: number) {
    if (!quizState || quizState.solved) return;
    const result = answerQuiz(quizState, choiceIndex);
    setQuizState(result.state);
    if (result.correct) {
      sfx.correct();
      window.setTimeout(() => sfx.feed(), 150);
      setPipState((prev) => recordRight(prev, profileId, Date.now()));
    } else {
      sfx.wrong();
      window.setTimeout(() => sfx.pipTalk(), 180);
    }
  }

  const activeTopic = topic ? topicById(topic) : null;
  const wrong = quizState?.wrong ?? [];
  const solved = quizState?.solved === true;

  let pose: MathlingPose = 'wave';
  if (loading) pose = 'think';
  else if (solved) pose = 'cheer';
  else if (wrong.length > 0) pose = 'kind';

  let bubble: string;
  if (loading) bubble = 'Hmm, let me think of a question...';
  else if (solved) bubble = cheerLine(right);
  else if (wrong.length > 0 && quiz) bubble = quiz.hint;
  else if (activeTopic) bubble = `I have a question about ${activeTopic.label.toLowerCase()}!`;
  else bubble = 'What will you teach me today? Pick a topic!';

  return (
    <div className="r39-screen" data-screen="teach-pip">
      <div className="r39-bg" aria-hidden="true">
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" focusable="false">
          <rect width="1440" height="900" fill="#FFF3D6" />
          <circle cx="1210" cy="130" r="92" fill="#FFE48A" opacity="0.85" />
          <circle cx="160" cy="90" r="58" fill="#FFE9B5" opacity="0.7" />
          <path d="M0 690 C 300 610, 600 650, 860 700 C 1100 746, 1300 670, 1440 690 L1440 900 L0 900 Z" fill="#BDE7B4" />
          <path d="M0 790 C 320 740, 660 780, 960 810 C 1180 832, 1340 800, 1440 790 L1440 900 L0 900 Z" fill="#8FD88E" />
        </svg>
      </div>

      <header className="r39-topbar">
        <div className="r39-topbar__left">
          <BackButton onClick={onBack} label="Back to home" />
          <span className="r39-brand">
            <TeachPipIcon size={22} />
            <span>Teach Pip</span>
          </span>
        </div>
        <div className="r39-topbar__right">
          <div className="r39-count" data-testid="teachpip-count" aria-label={`${right} questions right today`}>
            <StarIcon size={19} fill="#FFF3A8" stroke="#B87800" />
            <span>
              <strong>{right}</strong> right today
            </span>
          </div>
          <MuteButton muted={save.muted} onToggle={onToggleMute} />
        </div>
      </header>

      <main className="r39-main">
        {!topic && (
          <>
            <section className="r39-hello" aria-label="Pip says hello">
              <div className="r39-hello__pip">
                <Mathling stage={stage} pose="wave" feed={feed} title={`${info.title}, your Mathling`} />
              </div>
              <div className="bubble r39-hello__bubble">
                <strong className="bubble__name">Teach Pip</strong>
                <span>What will you teach me today? Pick a topic!</span>
              </div>
            </section>

            <h2 className="r39-h2">Pick a topic</h2>
            <div className="r39-topics" role="list" aria-label="Topics to teach Pip">
              {TEACH_TOPICS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="listitem"
                  className={`r39-topic r39-topic--${t.id}`}
                  data-topic={t.id}
                  onClick={() => pickTopic(t.id)}
                  aria-label={`Teach Pip about ${t.label}`}
                >
                  <span className="r39-topic__art" aria-hidden="true">
                    <TopicArt id={t.id} />
                  </span>
                  <span className="r39-topic__name">{t.label}</span>
                </button>
              ))}
            </div>
          </>
        )}

        {topic && activeTopic && (
          <>
            <div className="r39-quizbar">
              <span className={`r39-topic-chip r39-topic-chip--${topic}`}>
                <span className="r39-topic-chip__dot" aria-hidden="true" />
                {activeTopic.label}
              </span>
              {!solved && (
                <button type="button" className="r39-change-top" data-action="change-topic-top" onClick={changeTopic}>
                  Change topic
                </button>
              )}
            </div>

            <section className="r39-hello r39-hello--quiz" aria-label="Pip talks to you">
              <div className={`r39-hello__pip r39-hello__pip--${pose}`}>
                <Mathling stage={stage} pose={pose} feed={feed} />
              </div>
              <div className={`bubble r39-hello__bubble r39-hello__bubble--${solved ? 'cheer' : wrong.length > 0 ? 'hint' : 'ask'}`}>
                <strong className="bubble__name">Pip</strong>
                <span data-testid={solved ? 'teachpip-cheer' : wrong.length > 0 ? 'teachpip-hint' : 'teachpip-say'}>{bubble}</span>
              </div>
            </section>

            {loading ? (
              <section className="r39-card r39-card--loading" data-status="loading" aria-live="polite">
                <div className="r39-thinking" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <p>Pip is thinking of a question...</p>
              </section>
            ) : quiz && quizState ? (
              <section className={`r39-card r39-card--quiz ${solved ? 'is-solved' : ''}`} data-status={solved ? 'solved' : wrong.length > 0 ? 'hint' : 'question'} aria-live="polite">
                <div className="r39-qhead">
                  <span className="r39-qtag">Pip asks</span>
                  <span className="r39-qcount">Right today: {right}</span>
                </div>
                <h2 className="r39-question" data-testid="teachpip-question">
                  {quiz.question}
                </h2>

                <div className="r39-choices" role="group" aria-label="Choose an answer">
                  {quiz.choices.map((choice, i) => {
                    const isWrong = wrong.includes(i);
                    const isRight = solved && i === quiz.answer;
                    const badge = ['A', 'B', 'C'][i] ?? String(i + 1);
                    return (
                      <button
                        key={`${choice}-${i}`}
                        type="button"
                        className={`r39-choice ${isRight ? 'is-right' : ''} ${isWrong ? 'is-wrong' : ''}`}
                        data-action="choose-answer"
                        data-choice={i}
                        data-choice-index={i}
                        onClick={() => answer(i)}
                        disabled={solved || isWrong}
                      >
                        <span className="r39-choice__badge" aria-hidden="true">
                          {badge}
                        </span>
                        <span className="r39-choice__text">{choice}</span>
                        {isRight && (
                          <span className="r39-choice__mark" aria-hidden="true">
                            <CheckIcon />
                          </span>
                        )}
                        {isWrong && (
                          <span className="r39-choice__mark" aria-hidden="true">
                            <CrossIcon />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {wrong.length > 0 && !solved && <p className="r39-try">Try again! You can do it.</p>}

                {solved && (
                  <div className="r39-done">
                    <div className="r39-reward" data-testid="teachpip-reward">
                      <span className="r39-reward__star" aria-hidden="true">
                        <StarIcon size={30} fill="#FFE45C" stroke="#B87800" />
                      </span>
                      <span className="r39-reward__text">+1 star</span>
                      <span className="r39-reward__yum">Yum, thank you!</span>
                    </div>
                    <div className="r39-done__actions">
                      <button type="button" className="r39-btn r39-btn--primary" data-action="another-question" onClick={anotherOne}>
                        Another one
                      </button>
                      <button type="button" className="r39-btn r39-btn--ghost" data-action="change-topic" onClick={changeTopic}>
                        Change topic
                      </button>
                    </div>
                  </div>
                )}
              </section>
            ) : null}
          </>
        )}
      </main>
    </div>
  );
}
