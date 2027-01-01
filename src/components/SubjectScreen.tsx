import type { CSSProperties } from 'react';
import { MATH_WORLDS, REGIONS, WORLDS, worldsInRegion } from '../game/curriculum';
import { completedWorlds, isWorldCompleted, type SaveState } from '../game/storage';
import { totalYummies } from '../game/growth';
import type { Profile } from '../game/profiles';
import type { WorldId } from '../game/types';
import { WorldScene } from './worldArt';
import { SummitRegionScene } from './art/SummitArt';
import { PetArt } from './PetArt';
import { BackButton, BerryIcon, MuteButton, StarIcon } from './Controls';
import type { SubjectId } from './HomeScreen';

type Props = {
  subject: SubjectId;
  save: SaveState;
  profile: Pick<Profile, 'name' | 'avatar'>;
  onBack: () => void;
  onOpenWorld: (worldId: WorldId) => void;
  onOpenProfiles: () => void;
  onToggleMute: () => void;
};

const SUBJECT_INFO: Record<SubjectId, { name: string; tagline: string }> = {
  math: { name: 'Math', tagline: 'Pick any world. Every world is open!' },
  reading: { name: 'Reading', tagline: 'Word Woods. Pick any world to start!' },
  science: { name: 'Science', tagline: 'Science Trail. Pick any world to start!' },
  world: { name: 'World', tagline: 'World Trail. Pick any world to start!' },
  art: { name: 'Art and Music', tagline: 'Art and Music Trail. Pick any world to start!' },
  life: { name: 'Life Skills', tagline: 'Life Skills Trail. Pick any world to start!' },
};

export function SubjectScreen({ subject, save, profile, onBack, onOpenWorld, onOpenProfiles, onToggleMute }: Props) {
  const info = SUBJECT_INFO[subject];
  const subjectWorlds = subject === 'math' ? MATH_WORLDS : WORLDS.filter((w) => w.region === (subject === 'reading' ? 'woods' : subject));
  const regions = REGIONS.filter((r) => subjectWorlds.some((w) => w.region === r.id));
  const doneHere = subjectWorlds.filter((w) => isWorldCompleted(save, w.id)).length;
  const worldsDone = completedWorlds(save);
  const yummies = totalYummies(save.lessons);

  return (
    <div className={`subject-screen r14-subject r14-subject--${subject}`}>
      <div className="r14-subject__bg" aria-hidden="true" />
      <header className="topbar r14-subject__top">
        <BackButton onClick={onBack} label="Back to home" />
        <div className="lesson-chip r14-subject__chip">
          <span>{info.name}</span>
        </div>
        <div className="topbar__spacer" />
        <div className="chip chip--yum r2-chip-worlds" title="Worlds finished in this subject" aria-label={`${doneHere} of ${subjectWorlds.length} worlds done in ${info.name}`}>
          <StarIcon size={20} />
          <span data-count="subject-worlds">{doneHere}/{subjectWorlds.length}</span>
        </div>
        <div className="chip chip--yum" title="Yummies fed to Pip" aria-label={`${yummies} yummies`}>
          <BerryIcon size={20} tone="gold" />
          <span data-count="yummies">{yummies}</span>
        </div>
        <div className="chip chip--yum r14-total-worlds" title="All worlds finished" aria-label={`${worldsDone} of ${WORLDS.length} worlds done in the whole game`}>
          <StarIcon size={18} />
          <span data-count="total-worlds">{worldsDone}/{WORLDS.length}</span>
        </div>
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
      </header>

      <main className="r14-subject__main">
        <section className="r14-subject__plaque">
          <h1 className="r14-subject__title">{info.name}</h1>
          <p className="r14-subject__sub">{info.tagline}</p>
        </section>

        {regions.map((region) => {
          const list = worldsInRegion(region.id).filter((w) => subjectWorlds.some((sw) => sw.id === w.id));
          if (list.length === 0) return null;
          return (
            <section key={region.id} className={`r14-region${region.id === 'summit' ? ' r14-region--summit' : ''}`} data-region={region.id} aria-label={region.name}>
              {region.id === 'summit' && (
                <div className="r14-summit-banner" aria-hidden="true">
                  <SummitRegionScene className="r14-summit-banner__art" />
                </div>
              )}
              <h2 className="r14-region__head" style={{ '--rg': region.color } as CSSProperties}>
                <span className="r14-region__dot" aria-hidden="true" />
                {region.name}
              </h2>
              <div className="r14-grid">
                {list.map((world) => {
                  const finished = isWorldCompleted(save, world.id);
                  const lessonsDone = world.lessons.filter((l) => save.lessons[l.id]?.completed).length;
                  const style = { '--wc': world.color, '--wcd': world.colorDark, '--wa': world.accent } as CSSProperties;
                  return (
                    <button
                      key={world.id}
                      type="button"
                      className={`r14-world ${finished ? 'is-done' : ''}`}
                      style={style}
                      onClick={() => onOpenWorld(world.id)}
                      data-world={world.id}
                      data-done={finished ? 'yes' : 'no'}
                      aria-label={`${world.name}. ${lessonsDone} of ${world.lessons.length} lessons done. Open world.`}
                    >
                      <span className="r14-world__scene">
                        <WorldScene icon={world.icon} className="r14-world__art" />
                        {finished && (
                          <span className="r14-world__tick" aria-hidden="true">
                            <svg viewBox="0 0 24 24" width="22" height="22">
                              <path d="M5 12.5 L10 17.5 L19 7" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </span>
                        )}
                      </span>
                      <span className="r14-world__name">{world.name}</span>
                      <span className="r14-world__meta">{lessonsDone} of {world.lessons.length} lessons</span>
                      <span
                        className="r23-worldbar"
                        data-world-progress={world.id}
                        data-lessons-done={lessonsDone}
                        aria-hidden="true"
                      >
                        {world.lessons.map((l, i) => (
                          <span key={l.id} className={`r23-worldbar__seg ${i < lessonsDone ? 'is-on' : ''}`} />
                        ))}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
        <p className="r14-subject__note">{subjectWorlds.length} worlds · every lesson is open from the start</p>
      </main>
    </div>
  );
}
