import { useEffect, useState } from 'react';
import { MATH_WORLDS, WORLDS } from '../game/curriculum';
import type { Profile } from '../game/profiles';
import { levelInfo, type AgeLevel } from '../game/levels';
import { activePetId, pendingEggs, petCountLabel } from '../game/pets';
import { PET_BY_ID, type PetId } from '../game/pet-data';
import { allDone, completedWorlds, isWorldCompleted, type SaveState } from '../game/storage';
import { feedScale, stageForWorlds, stageInfo, totalYummies } from '../game/growth';
import { Mathling } from './Mathling';
import { PetArt } from './PetArt';
import { EggStrip } from './EggStrip';
import { Egg } from './Egg';
import { LettersScene } from './art/ReadingScenes';
import { ScienceDoorScene } from './art/ScienceScenes';
import { WorldTrailDoorScene } from './art/WorldTrailScenes';
import { ArtDoorScene } from './art/ArtScenes';
import { LifeDoorScene } from './art/LifeScenes';
import { WorldScene } from './worldArt';
import { BerryIcon, BoltIcon, MuteButton, StarIcon, StreakIcon } from './Controls';
import { HouseIcon } from './art/HomeArt';
import { TeachPipIcon } from './art/TeachPipArt';

export type SubjectId = 'math' | 'reading' | 'science' | 'world' | 'art' | 'life';

type Props = {
  save: SaveState;
  profile: Pick<Profile, 'name' | 'avatar'>;
  level: AgeLevel;
  onOpenProfiles: () => void;
  onOpenSubject: (subject: SubjectId) => void;
  dailyDone: boolean;
  dailyStreak: number;
  onOpenDaily: () => void;
  onQuickPlay: () => void;
  onOpenPetBook: () => void;
  onOpenPipHome: () => void;
  onOpenTeachPip: () => void;
  onHatchEgg: (petId: PetId) => void;
  onToggleMute: () => void;
};

const READING_WORLDS = WORLDS.filter((w) => w.region === 'woods');
const SCIENCE_WORLDS = WORLDS.filter((w) => w.region === 'science');
const WORLD_TRAIL_WORLDS = WORLDS.filter((w) => w.region === 'world');
const ART_WORLDS = WORLDS.filter((w) => w.region === 'art');
const LIFE_WORLDS = WORLDS.filter((w) => w.region === 'life');

export function HomeScreen({ save, profile, level, onOpenProfiles, onOpenSubject, dailyDone, dailyStreak, onOpenDaily, onQuickPlay, onOpenPetBook, onOpenPipHome, onOpenTeachPip, onHatchEgg, onToggleMute }: Props) {
  const eggs = pendingEggs(save);
  const buddy = activePetId(save);
  const worldsDone = completedWorlds(save);
  const stage = stageForWorlds(worldsDone);
  const info = stageInfo(stage);
  const yummies = totalYummies(save.lessons);
  const feed = feedScale(yummies);
  const done = allDone(save);
  const mathDone = MATH_WORLDS.filter((w) => isWorldCompleted(save, w.id)).length;
  const readingDone = READING_WORLDS.filter((w) => isWorldCompleted(save, w.id)).length;
  const scienceDone = SCIENCE_WORLDS.filter((w) => isWorldCompleted(save, w.id)).length;
  const worldDone = WORLD_TRAIL_WORLDS.filter((w) => isWorldCompleted(save, w.id)).length;
  const artDone = ART_WORLDS.filter((w) => isWorldCompleted(save, w.id)).length;
  const lifeDone = LIFE_WORLDS.filter((w) => isWorldCompleted(save, w.id)).length;
  const [greet, setGreet] = useState(true);

  useEffect(() => {
    const t = window.setTimeout(() => setGreet(false), 1150);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <div className="home-screen r14-home">
      <div className="r14-home__bg" aria-hidden="true">
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" focusable="false">
          <defs>
            <linearGradient id="r14-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#BFE8FF" />
              <stop offset="0.55" stopColor="#FFF1CC" />
              <stop offset="1" stopColor="#FFE0A8" />
            </linearGradient>
          </defs>
          <rect width="1440" height="900" fill="url(#r14-sky)" />
          <circle cx="1180" cy="150" r="86" fill="#FFE98A" stroke="#FFC83D" strokeWidth="8" />
          <g fill="#FFFFFF" opacity="0.9">
            <ellipse cx="270" cy="160" rx="86" ry="42" />
            <ellipse cx="210" cy="176" rx="56" ry="30" />
            <ellipse cx="330" cy="174" rx="60" ry="30" />
          </g>
          <path d="M0 640 C 280 520, 560 540, 760 620 C 980 706, 1220 570, 1440 600 L1440 900 L0 900 Z" fill="#9ADFA8" />
          <path d="M0 760 C 320 690, 620 740, 900 770 C 1120 794, 1320 750, 1440 730 L1440 900 L0 900 Z" fill="#6FCC8E" />
          <path d="M0 850 C 360 800, 720 830, 1080 850 C 1240 860, 1360 850, 1440 840 L1440 900 L0 900 Z" fill="#F5C46B" />
        </svg>
      </div>

      <header className="topbar topbar--map">
        <div className="brand">
          <BerryIcon size={30} tone="coral" />
          <span className="brand__word">PipTrail</span>
        </div>
        <div className="topbar__right">
          <div className="chip chip--yum r2-chip-worlds" title="Worlds finished" aria-label={`${worldsDone} of ${WORLDS.length} worlds done`}>
            <StarIcon size={20} />
            <span>{worldsDone}/{WORLDS.length}</span>
          </div>
          <div className="chip chip--yum" title="Yummies fed to Pip" aria-label={`${yummies} yummies`}>
            <BerryIcon size={20} tone="gold" />
            <span>{yummies}</span>
          </div>
          <button
            type="button"
            className={`r40-level-chip r40-level-chip--${level}`}
            onClick={onOpenProfiles}
            data-action="open-level"
            data-level={level}
            aria-label={`Level: ${levelInfo(level).label}, ${levelInfo(level).ages}. Tap to change level.`}
            title={`Level: ${levelInfo(level).label}. Tap to change.`}
          >
            {levelInfo(level).label}
          </button>
          <button
            type="button"
            className="r10-profile-btn"
            onClick={onOpenProfiles}
            data-action="open-profiles"
            aria-label={`Who's playing? ${profile.name}. Switch player.`}
            title={`Player: ${profile.name}. Switch player.`}
          >
            <span className="r10-profile-btn__art" aria-hidden="true">
              <PetArt id={profile.avatar} className="r10-pet" />
            </span>
          </button>
          <MuteButton muted={save.muted} onToggle={onToggleMute} />
        </div>
      </header>

      <button type="button" className="r3-petbook-btn r4-petbook" onClick={onOpenPetBook} data-action="pet-book" aria-label={`Pet Book. ${petCountLabel(save)}.`}>
        <span className="r3-petbook-btn__art">
          {buddy ? <PetArt id={buddy} className="r3-petbook-btn__pet" /> : <Egg pet={PET_BY_ID.taffy} className="r3-petbook-btn__pet" />}
        </span>
        <span className="r3-petbook-btn__text">
          <span className="r3-petbook-btn__label">Pet Book</span>
          <span className="r3-petbook-btn__count">{petCountLabel(save)}</span>
        </span>
      </button>

      <main className="r14-home__main">
        <section className="r14-hello" aria-label="Pip says hello">
          <div className="r14-hello__pip">
            <div className="r38-hello__col">
              <div className="bubble r14-hello__bubble">
                <strong className="bubble__name">{info.title}</strong>
                <span>{done ? `You did it, ${profile.name}! Pick any trail!` : `Hi, ${profile.name}! Pick a trail.`}</span>
              </div>
              <div className="r39-home-actions">
                <button type="button" className="r38-piphome-btn" onClick={onOpenPipHome} data-action="open-pip-home" aria-label="Open Pip's Home">
                  <HouseIcon size={17} />
                  <span>Pip's Home</span>
                </button>
                <button type="button" className="r38-piphome-btn r39-teachpip-btn" onClick={onOpenTeachPip} data-action="open-teach-pip" aria-label="Teach Pip. Answer Pip's questions.">
                  <TeachPipIcon size={17} />
                  <span>Teach Pip</span>
                </button>
              </div>
            </div>
            <div className={`r14-hello__art ${greet ? 'is-greet' : ''}`}>
              <Mathling stage={stage} pose={done ? 'happy' : 'idle'} feed={feed} title={`${info.title}, your Mathling`} />
            </div>
          </div>
        </section>

        <button
          type="button"
          className={`r37-daily-card ${dailyDone ? 'is-done' : ''}`}
          onClick={onOpenDaily}
          data-action="open-daily"
          aria-label={dailyDone ? `Pip's Daily is done for today. Streak: ${dailyStreak} ${dailyStreak === 1 ? 'day' : 'days'}. Open sticker calendar.` : `Pip's Daily: 5 quick questions. Streak: ${dailyStreak} ${dailyStreak === 1 ? 'day' : 'days'}. Open Pip's Daily.`}
        >
          <span className="r37-daily-card__art" aria-hidden="true">
            <Mathling stage={stage} pose={dailyDone ? 'happy' : 'wave'} feed={feed} />
          </span>
          <span className="r37-daily-card__body">
            <span className="r37-daily-card__kicker">Pip's Daily</span>
            <span className="r37-daily-card__title">{dailyDone ? 'Done for today!' : '5 quick questions'}</span>
            <span className="r37-daily-card__row">
              <span className="r37-daily-card__streak">
                <StreakIcon size={18} />
                <span>
                  {dailyStreak} {dailyStreak === 1 ? 'day' : 'days'} in a row
                </span>
              </span>
              <span className="r37-daily-card__go">{dailyDone ? 'See stickers' : "Let's go"}</span>
            </span>
          </span>
          {dailyDone && (
            <span className="r37-daily-card__tick" aria-hidden="true">
              <StarIcon size={26} fill="#FFF3A8" stroke="#B87800" />
            </span>
          )}
        </button>

        <EggStrip eggs={eggs} onHatch={onHatchEgg} />

        <section className="r14-doors" aria-label="Choose a subject">
          <button
            type="button"
            className="r14-door r14-door--math"
            onClick={() => onOpenSubject('math')}
            data-subject="math"
            aria-label={`Math. ${mathDone} of ${MATH_WORLDS.length} worlds done. Open Math.`}
          >
            <span className="r14-door__art" aria-hidden="true">
              <WorldScene icon="candy" className="r14-door__scene" />
              <span className="r14-door__badge">
                <svg viewBox="0 0 32 32" width="34" height="34" aria-hidden="true">
                  <path d="M6 10 C6 7.8 7.8 6 10 6 H22 C24.2 6 26 7.8 26 10 V22 C26 24.2 24.2 26 22 26 H10 C7.8 26 6 24.2 6 22 Z" fill="#FFFDF6" stroke="#B83C20" strokeWidth="2.6" />
                  <path d="M11 12 H21 M11 16 H21 M11 20 H17" stroke="#FF7A59" strokeWidth="2.8" strokeLinecap="round" />
                </svg>
              </span>
            </span>
            <span className="r14-door__body">
              <span className="r14-door__name">Math</span>
              <span className="r14-door__sub">Numbers and puzzles</span>
              <span className="r14-door__progress" data-progress="math">{mathDone} of {MATH_WORLDS.length} worlds done</span>
            </span>
          </button>

          <button
            type="button"
            className="r14-door r14-door--reading"
            onClick={() => onOpenSubject('reading')}
            data-subject="reading"
            aria-label={`Reading. ${readingDone} of ${READING_WORLDS.length} worlds done. Open Reading.`}
          >
            <span className="r14-door__art" aria-hidden="true">
              <LettersScene className="r14-door__scene" />
              <span className="r14-door__badge">
                <svg viewBox="0 0 32 32" width="34" height="34" aria-hidden="true">
                  <path d="M5 8 C9 6.4 12.4 6.8 15 9 C17.6 6.8 21 6.4 25 8 V24 C21 22.4 17.6 22.8 15 25 C12.4 22.8 9 22.4 5 24 Z" fill="#FFFDF6" stroke="#0E6B52" strokeWidth="2.6" strokeLinejoin="round" />
                  <path d="M15 9.4 V24" stroke="#0E6B52" strokeWidth="2" />
                </svg>
              </span>
            </span>
            <span className="r14-door__body">
              <span className="r14-door__name">Reading</span>
              <span className="r14-door__sub">Word Woods</span>
              <span className="r14-door__progress" data-progress="reading">{readingDone} of {READING_WORLDS.length} worlds done</span>
            </span>
          </button>

          <button
            type="button"
            className="r14-door r14-door--science"
            onClick={() => onOpenSubject('science')}
            data-subject="science"
            aria-label={`Science. ${scienceDone} of ${SCIENCE_WORLDS.length} worlds done. Open Science.`}
          >
            <span className="r14-door__art" aria-hidden="true">
              <ScienceDoorScene className="r14-door__scene" />
              <span className="r14-door__badge">
                <svg viewBox="0 0 32 32" width="34" height="34" aria-hidden="true">
                  <path d="M13 5 H19 M14 5 V12 L7 24 A3 3 0 0 0 9.6 28 H22.4 A3 3 0 0 0 25 24 L18 12 V5" fill="#FFFDF6" stroke="#4830A0" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M10.6 20 H21.4" stroke="#7A5CD6" strokeWidth="2.4" strokeLinecap="round" />
                  <circle cx="13.5" cy="23.5" r="1.6" fill="#7A5CD6" />
                  <circle cx="18" cy="22.5" r="1.3" fill="#18A8A0" />
                </svg>
              </span>
            </span>
            <span className="r14-door__body">
              <span className="r14-door__name">Science</span>
              <span className="r14-door__sub">Science Trail</span>
              <span className="r14-door__progress" data-progress="science">{scienceDone} of {SCIENCE_WORLDS.length} worlds done</span>
            </span>
          </button>

          <button
            type="button"
            className="r14-door r14-door--world"
            onClick={() => onOpenSubject('world')}
            data-subject="world"
            aria-label={`World. ${worldDone} of ${WORLD_TRAIL_WORLDS.length} worlds done. Open World.`}
          >
            <span className="r14-door__art" aria-hidden="true">
              <WorldTrailDoorScene className="r14-door__scene" />
              <span className="r14-door__badge">
                <svg viewBox="0 0 32 32" width="34" height="34" aria-hidden="true">
                  <circle cx="16" cy="16" r="11" fill="#FFFDF6" stroke="#8A4412" strokeWidth="2.6" />
                  <path d="M5 16 H27 M16 5 C 11 10, 11 22, 16 27 M16 5 C 21 10, 21 22, 16 27" fill="none" stroke="#C86A2E" strokeWidth="2.2" strokeLinecap="round" />
                  <path d="M9 9 C 12 11, 20 11, 23 9 M9 23 C 12 21, 20 21, 23 23" fill="none" stroke="#2FA56A" strokeWidth="2.2" strokeLinecap="round" />
                </svg>
              </span>
            </span>
            <span className="r14-door__body">
              <span className="r14-door__name">World</span>
              <span className="r14-door__sub">World Trail</span>
              <span className="r14-door__progress" data-progress="world">{worldDone} of {WORLD_TRAIL_WORLDS.length} worlds done</span>
            </span>
          </button>

          <button
            type="button"
            className="r14-door r14-door--art"
            onClick={() => onOpenSubject('art')}
            data-subject="art"
            aria-label={`Art and Music. ${artDone} of ${ART_WORLDS.length} worlds done. Open Art and Music.`}
          >
            <span className="r14-door__art" aria-hidden="true">
              <ArtDoorScene className="r14-door__scene" />
              <span className="r14-door__badge">
                <svg viewBox="0 0 32 32" width="34" height="34" aria-hidden="true">
                  <path d="M16 5 C 9 5, 5 10, 5 16 C 5 22, 9 27, 15 27 C 19 27, 18 23, 18 21 C 18 19, 20 17, 22 17 H25 C27 17, 27 14, 26 12 C 24 7, 20 5, 16 5 Z" fill="#FFFDF6" stroke="#8A2E6E" strokeWidth="2.6" strokeLinejoin="round" />
                  <circle cx="11" cy="13" r="2" fill="#E85A7A" />
                  <circle cx="16" cy="10" r="2" fill="#3E9FE8" />
                  <circle cx="21" cy="13" r="2" fill="#E8A020" />
                </svg>
              </span>
            </span>
            <span className="r14-door__body">
              <span className="r14-door__name">Art and Music</span>
              <span className="r14-door__sub">Art and Music Trail</span>
              <span className="r14-door__progress" data-progress="art">{artDone} of {ART_WORLDS.length} worlds done</span>
            </span>
          </button>

          <button
            type="button"
            className="r14-door r14-door--life"
            onClick={() => onOpenSubject('life')}
            data-subject="life"
            aria-label={`Life Skills. ${lifeDone} of ${LIFE_WORLDS.length} worlds done. Open Life Skills.`}
          >
            <span className="r14-door__art" aria-hidden="true">
              <LifeDoorScene className="r14-door__scene" />
              <span className="r14-door__badge">
                <svg viewBox="0 0 32 32" width="34" height="34" aria-hidden="true">
                  <path d="M16 27 C 8 21, 5 16, 5 12 C 5 8, 8 6, 11 6 C 13.4 6, 15 7.4, 16 9 C 17 7.4, 18.6 6, 21 6 C 24 6, 27 8, 27 12 C 27 16, 24 21, 16 27 Z" fill="#FFFDF6" stroke="#1F6A4A" strokeWidth="2.6" strokeLinejoin="round" />
                  <path d="M16 11 V17 M13 14 H19" stroke="#3B9E72" strokeWidth="2.6" strokeLinecap="round" />
                </svg>
              </span>
            </span>
            <span className="r14-door__body">
              <span className="r14-door__name">Life Skills</span>
              <span className="r14-door__sub">Life Skills Trail</span>
              <span className="r14-door__progress" data-progress="life">{lifeDone} of {LIFE_WORLDS.length} worlds done</span>
            </span>
          </button>
        </section>

        <section className="r14-home__actions">
          <button type="button" className="btn r2-quick r14-quick" onClick={onQuickPlay} data-action="quick-play">
            <span className="r2-quick__icon">
              <BoltIcon size={30} />
            </span>
            <span className="r2-quick__text">
              <span className="r2-quick__label">Quick Play</span>
              <span className="r2-quick__sub">Endless math mix</span>
            </span>
          </button>
        </section>
      </main>
    </div>
  );
}
