import { useState } from 'react';
import { PET_BY_ID, type PetId } from '../game/pet-data';
import { completedCount } from '../game/storage';
import { MAX_PROFILES, PROFILE_AVATARS, type Profile, type ProfileInput } from '../game/profiles';
import { AGE_LEVELS, levelForAge, type AgeLevel } from '../game/levels';
import { PetArt } from './PetArt';
import { BackButton, BerryIcon, StarIcon } from './Controls';
import { WelcomeScene } from './WelcomeScene';

type Props = {
  profiles: Profile[];
  activeId: string | null;
  canClose: boolean;
  onPick: (id: string) => void;
  onCreate: (input: ProfileInput) => void;
  onUpdate: (id: string, input: ProfileInput) => void;
  onSetLevel: (id: string, level: AgeLevel) => void;
  onClose: () => void;
};

type Editing = { id: string | null; name: string; avatar: PetId; level: AgeLevel; age: string };

function PencilIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path d="M4 20 l1.2 -5 L16.5 3.7 a1.6 1.6 0 0 1 2.3 0 l1.5 1.5 a1.6 1.6 0 0 1 0 2.3 L9 18.8 Z" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M14.5 5.8 l3.7 3.7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

/**
 * "Who's playing?": big profile tiles for up to 4 kids, plus a simple editor to
 * add a player, change a name or pick a new pet picture. No sign-in, no PIN.
 */
export function ProfileScreen({ profiles, activeId, canClose, onPick, onCreate, onUpdate, onSetLevel, onClose }: Props) {
  const [editing, setEditing] = useState<Editing | null>(() =>
    profiles.length === 0 ? { id: null, name: '', avatar: PROFILE_AVATARS[0], level: 'medium', age: '' } : null,
  );

  const newAvatar = PROFILE_AVATARS[profiles.length % PROFILE_AVATARS.length];

  const startNew = () => setEditing({ id: null, name: '', avatar: newAvatar, level: 'medium', age: '' });

  const saveEdit = () => {
    if (!editing) return;
    if (editing.id) {
      onUpdate(editing.id, { name: editing.name, avatar: editing.avatar, level: editing.level, age: editing.age ? Number(editing.age) : null });
    } else {
      onCreate({ name: editing.name, avatar: editing.avatar, level: editing.level, age: editing.age ? Number(editing.age) : null });
    }
    setEditing(null);
  };

  // Round 11: first run and adding a new player open the trail scene, not a form card.
  if (editing && editing.id === null) {
    return (
      <WelcomeScene
        profileCount={profiles.length}
        onDone={(input) => {
          setEditing(null);
          onCreate(input);
        }}
        onCancel={profiles.length > 0 ? () => setEditing(null) : undefined}
      />
    );
  }

  return (
    <div className="r10-profiles">
      <div className="r10-profiles__sky" aria-hidden="true" />
      <header className="topbar r10-topbar">
        {canClose ? (
          <BackButton onClick={onClose} label="Back to map" />
        ) : (
          <div className="r10-logo">
            <BerryIcon size={28} />
            <span className="r10-logo__word">PipTrail</span>
          </div>
        )}
        <div className="topbar__spacer" />
      </header>

      <main className="r10-main">
        <div className="r10-head">
          <h1 className="r10-title">Who&apos;s playing?</h1>
          <p className="r10-sub">
            {editing
              ? editing.id
                ? 'Change your name or pick a new pet.'
                : 'Type your name and pick a pet. Then the trail is yours!'
              : 'Pick your player. Each player has their own level, map, pets and stars.'}
          </p>
        </div>

        {editing ? (
          <section className="r10-card" aria-label={editing.id ? 'Change player' : 'New player'}>
            <label className="r10-label" htmlFor="r10-name">
              Your name
            </label>
            <input
              id="r10-name"
              className="r10-input"
              data-field="profile-name"
              type="text"
              value={editing.name}
              maxLength={16}
              placeholder={`Player ${profiles.length + 1}`}
              autoComplete="off"
              autoCapitalize="words"
              spellCheck={false}
              onChange={(e) => setEditing({ ...editing, name: e.target.value })}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  saveEdit();
                }
              }}
            />
            <span className="r10-label">Pick your pet picture</span>
            <div className="r10-avatars" role="group" aria-label="Pick your pet picture">
              {PROFILE_AVATARS.map((id) => {
                const pet = PET_BY_ID[id];
                const picked = editing.avatar === id;
                return (
                  <button
                    key={id}
                    type="button"
                    className={`r10-avatarpick ${picked ? 'is-picked' : ''}`}
                    onClick={() => setEditing({ ...editing, avatar: id })}
                    aria-label={pet.name}
                    aria-pressed={picked}
                    data-avatar={id}
                  >
                    <span className="r10-avatarpick__art">
                      <PetArt id={id} className="r10-pet" />
                    </span>
                    <span className="r10-avatarpick__name">{pet.name}</span>
                    {picked && (
                      <span className="r10-avatarpick__tick" aria-hidden="true">
                        <svg viewBox="0 0 24 24" width="16" height="16">
                          <path d="M5 12.5 L10 17.5 L19 7.5" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
            <span className="r10-label">Pick a level</span>
            <div className="r40-pick" role="group" aria-label="Pick a level">
              {AGE_LEVELS.map((lv) => {
                const picked = editing.level === lv.id;
                return (
                  <button
                    key={lv.id}
                    type="button"
                    className={`r40-pick__btn r40-pick__btn--${lv.id} ${picked ? 'is-picked' : ''}`}
                    onClick={() => setEditing({ ...editing, level: lv.id })}
                    aria-pressed={picked}
                    data-level={lv.id}
                    data-action="pick-level"
                  >
                    <span className="r40-pick__name">{lv.label}</span>
                    <span className="r40-pick__ages">{lv.ages}</span>
                  </button>
                );
              })}
            </div>
            <label className="r10-label" htmlFor="r40-age">
              Age (optional, picks a starting level)
            </label>
            <select
              id="r40-age"
              className="r40-age"
              data-field="profile-age"
              value={editing.age}
              onChange={(e) => {
                const age = e.target.value;
                setEditing({ ...editing, age, level: levelForAge(Number(age)) ?? editing.level });
              }}
            >
              <option value="">Not sure</option>
              {Array.from({ length: 12 }, (_, i) => i + 5).map((n) => (
                <option key={n} value={String(n)}>
                  {n} years old
                </option>
              ))}
            </select>
            <div className="r10-actions">
              <button type="button" className="r10-btn r10-btn--big" onClick={saveEdit} data-action="save-profile">
                {editing.id ? 'Save' : 'Start playing!'}
              </button>
              {profiles.length > 0 && (
                <button type="button" className="r10-btn r10-btn--ghost" onClick={() => setEditing(null)} data-action="cancel-edit">
                  Cancel
                </button>
              )}
            </div>
          </section>
        ) : (
          <>
            <div className="r10-players">
              {profiles.map((profile) => {
                const isActive = profile.id === activeId;
                const done = completedCount(profile.save);
                return (
                  <div key={profile.id} className={`r10-player ${isActive ? 'is-active' : ''}`} data-profile-id={profile.id}>
                    <button
                      type="button"
                      className="r10-player__pick"
                      onClick={() => onPick(profile.id)}
                      data-action="pick-profile"
                      data-profile-name={profile.name}
                      aria-label={`Play as ${profile.name}`}
                    >
                      <span className="r10-avatar">
                        <PetArt id={profile.avatar} className="r10-pet" />
                      </span>
                      <span className="r10-player__name">{profile.name}</span>
                      <span className="r10-player__stat" aria-label={`${done} lessons done`}>
                        <StarIcon size={16} />
                        <span>{done} done</span>
                      </span>
                    </button>
                    <div className="r40-player-levels" role="group" aria-label={`Level for ${profile.name}`}>
                      {AGE_LEVELS.map((lv) => (
                        <button
                          key={lv.id}
                          type="button"
                          className={`r40-player-levels__btn r40-player-levels__btn--${lv.id} ${profile.level === lv.id ? 'is-picked' : ''}`}
                          onClick={() => onSetLevel(profile.id, lv.id)}
                          aria-pressed={profile.level === lv.id}
                          aria-label={`${profile.name}: ${lv.label} level, ${lv.ages}`}
                          data-action="set-level"
                          data-level={lv.id}
                          data-profile-id={profile.id}
                        >
                          {lv.label}
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      className="r10-player__edit"
                      onClick={() => setEditing({ id: profile.id, name: profile.name, avatar: profile.avatar, level: profile.level, age: profile.age ? String(profile.age) : '' })}
                      data-action="edit-profile"
                      aria-label={`Change name or pet for ${profile.name}`}
                      title="Change name or pet"
                    >
                      <PencilIcon />
                    </button>
                  </div>
                );
              })}
              {profiles.length < MAX_PROFILES && (
                <button type="button" className="r10-player r10-player--new" onClick={startNew} data-action="new-profile" aria-label="New player">
                  <span className="r10-plus" aria-hidden="true">
                    +
                  </span>
                  <span className="r10-player__name">New player</span>
                </button>
              )}
            </div>
            {profiles.length >= MAX_PROFILES && <p className="r10-note">4 players is the limit.</p>}
          </>
        )}
      </main>
    </div>
  );
}
