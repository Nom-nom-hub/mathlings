import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { PET_GROUPS, petsInGroup, type PetId } from '../game/pet-data';
import { activePetId, ownedPets, petCountLabel } from '../game/pets';
import { DEFAULT_PIP_VOICE, PIP_VOICES, type PipVoiceId } from '../game/pip-voice';
import type { SaveState } from '../game/storage';
import { listVoiceChoices, previewPipVoice, previewVoice, sfx, subscribeVoices, type VoiceChoice } from '../game/audio';
import { BackButton, MuteButton, StarIcon } from './Controls';
import { PetArt } from './PetArt';

type Props = {
  save: SaveState;
  onBack: () => void;
  onChoose: (petId: PetId | null) => void;
  onChooseVoice: (voice: string | null) => void;
  onChoosePipVoice: (voice: PipVoiceId) => void;
  onToggleMute: () => void;
};

/** The Pet Book: every Mathling to collect, the ones she has and the silhouettes still to meet. */
export function PetBookScreen({ save, onBack, onChoose, onChooseVoice, onChoosePipVoice, onToggleMute }: Props) {
  const owned = ownedPets(save);
  const active = activePetId(save);
  const [voices, setVoices] = useState<VoiceChoice[]>(() => listVoiceChoices());
  const [playingPip, setPlayingPip] = useState<PipVoiceId | null>(null);
  const sampleTimer = useRef<number | null>(null);
  const chosenPip = save.pipVoice ?? DEFAULT_PIP_VOICE;

  useEffect(() => subscribeVoices(setVoices), []);
  useEffect(() => () => {
    if (sampleTimer.current !== null) window.clearTimeout(sampleTimer.current);
  }, []);

  const playPipSample = (id: PipVoiceId) => {
    const ok = previewPipVoice(id, save.voice ?? null);
    if (!ok) {
      setPlayingPip(null);
      return;
    }
    setPlayingPip(id);
    if (sampleTimer.current !== null) window.clearTimeout(sampleTimer.current);
    sampleTimer.current = window.setTimeout(() => {
      sampleTimer.current = null;
      setPlayingPip(null);
    }, 2300);
  };

  const pick = (id: PetId | null) => {
    if (id) sfx.petCall(id);
    else sfx.tap();
    onChoose(id);
  };

  return (
    <div className="petbook-screen r3-book">
      <header className="topbar">
        <BackButton onClick={onBack} label="Back to home" />
        <div className="lesson-chip r3-book__chip">
          <StarIcon size={20} />
          <span>Pet Book</span>
        </div>
        <div className="topbar__spacer" />
        <MuteButton muted={save.muted} onToggle={onToggleMute} />
      </header>

      <main className="r3-book__main">
        <div className="r3-book__head">
          <div>
            <h1 className="r3-book__title">My Pets</h1>
            <p className="r3-book__sub">Tap a pet to walk beside Pip. Fill the book to meet them all!</p>
          </div>
          <div className="r3-book__count" data-count={owned.length} aria-label={petCountLabel(save)}>
            {petCountLabel(save)}
          </div>
        </div>

        <section className="r16-voice" aria-label="Voice" data-panel="voice">
          <div className="r16-voice__head">
            <h2 className="r16-voice__title">Voice</h2>
            <p className="r16-voice__note">Pick Pip's voice, then choose a device voice.</p>
          </div>
          <div className="r31-pipvoices" role="group" aria-label="Pip voice style">
            <div className="r31-pipvoices__head">
              <h3 className="r31-pipvoices__title">Pip's voice</h3>
              <p className="r31-pipvoices__note">Pick how Pip sounds.</p>
            </div>
            <div className="r31-pipvoices__list">
              {PIP_VOICES.map((v) => {
                const chosen = chosenPip === v.id;
                const playing = playingPip === v.id;
                return (
                  <div
                    key={v.id}
                    className={`r31-pipvoice ${chosen ? 'is-on' : ''} ${playing ? 'is-playing' : ''}`}
                    data-pip-voice={v.id}
                  >
                    <div className="r31-pipvoice__text">
                      <span className="r31-pipvoice__name">{v.name}</span>
                      <span className="r31-pipvoice__note">{v.note}</span>
                    </div>
                    <div className="r31-pipvoice__actions">
                      <button
                        type="button"
                        className="r31-pipvoice__sample"
                        onClick={() => playPipSample(v.id)}
                        data-action="play-pip-voice"
                        aria-label={`Hear a sample of ${v.name}`}
                        aria-pressed={playing}
                      >
                        {playing ? (
                          <>
                            <span className="r31-pipvoice__bars" aria-hidden="true"><i /><i /><i /></span>
                            Playing...
                          </>
                        ) : 'Hear sample'}
                      </button>
                      <button
                        type="button"
                        className={`r31-pipvoice__pick ${chosen ? 'is-on' : ''}`}
                        onClick={() => onChoosePipVoice(v.id)}
                        data-action="pick-pip-voice"
                        aria-pressed={chosen}
                        aria-label={`Pick ${v.name} for Pip`}
                      >
                        {chosen ? 'Using' : 'Pick'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          {voices.length === 0 ? (
            <p className="r16-voice__empty">No voices on this device yet.</p>
          ) : (
            <div className="r16-voice__list">
              {voices.map((v, i) => {
                const chosen = save.voice === v.key;
                return (
                  <div key={v.key} className={`r16-voice__row ${chosen ? 'is-on' : ''}`} data-voice-key={v.key}>
                    <span className="r16-voice__num" aria-hidden="true">{i + 1}</span>
                    <span className="r16-voice__name">{v.name}</span>
                    <button
                      type="button"
                      className="r16-voice__play"
                      onClick={() => previewVoice(v.key)}
                      data-action="play-voice"
                      aria-label={`Hear ${v.name}`}
                    >
                      Hear
                    </button>
                    <button
                      type="button"
                      className={`r16-voice__pick ${chosen ? 'is-on' : ''}`}
                      onClick={() => onChooseVoice(v.key)}
                      data-action="pick-voice"
                      aria-pressed={chosen}
                      aria-label={`Pick ${v.name} for Pip`}
                    >
                      {chosen ? 'Using' : 'Pick'}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {active && (
          <button type="button" className="r3-book__pipeline" onClick={() => pick(null)} data-action="walk-pip-only">
            Walk with Pip only
          </button>
        )}

        <div className="r32-groups">
          {PET_GROUPS.map((group) => {
            const pets = petsInGroup(group.id);
            if (pets.length === 0) return null;
            const gotCount = pets.filter((p) => owned.includes(p.id)).length;
            const groupStyle = {
              '--gc': group.color,
              '--gcd': group.colorDark,
            } as CSSProperties;
            return (
              <section key={group.id} className="r32-group" style={groupStyle} data-pet-group={group.id}>
                <div className="r32-group__head">
                  <h2 className="r32-group__title">{group.name}</h2>
                  <span className="r32-group__note">{group.note}</span>
                  <span className="r32-group__count" data-group-count={gotCount}>{gotCount} of {pets.length}</span>
                </div>
                <div className="r3-book__grid r32-group__grid">
                  {pets.map((pet) => {
                    const has = owned.includes(pet.id);
                    const isActive = active === pet.id;
                    const style = {
                      '--pc': pet.color,
                      '--pcd': pet.colorDark,
                      '--pa': pet.accent,
                    } as CSSProperties;

                    if (!has) {
                      return (
                        <div key={pet.id} className="r3-petcard r3-petcard--locked" style={style} data-pet={pet.id} data-owned="no">
                          <div className="r3-petcard__stage">
                            <div className="r3-petcard__sil">
                              <PetArt id={pet.id} className="r3-pet" />
                            </div>
                            <span className="r3-petcard__lock" aria-hidden="true">
                              <span className="r3-petcard__question">?</span>
                            </span>
                          </div>
                          <div className="r3-petcard__name">? ? ?</div>
                          <div className="r3-petcard__hint">{pet.milestone.hint}</div>
                          <span className="r3-petcard__lockword">Still to meet</span>
                        </div>
                      );
                    }

                    return (
                      <button
                        key={pet.id}
                        type="button"
                        className={`r3-petcard r3-petcard--owned ${isActive ? 'r3-petcard--active' : ''}`}
                        style={style}
                        data-pet={pet.id}
                        data-owned="yes"
                        aria-pressed={isActive}
                        aria-label={`${pet.name} the ${pet.species}. ${isActive ? 'Walking with you.' : 'Tap to walk with you.'}`}
                        onClick={() => pick(pet.id)}
                      >
                        <div className="r3-petcard__stage">
                          <PetArt id={pet.id} className="r3-pet" />
                          {isActive && (
                            <span className="r3-petcard__badge" aria-hidden="true">
                              <StarIcon size={22} />
                            </span>
                          )}
                        </div>
                        <div className="r3-petcard__name">{pet.name}</div>
                        <div className="r3-petcard__species">
                          {pet.species} · {pet.personality}
                        </div>
                        <div className="r3-petcard__line">“{pet.line}”</div>
                        <span className={`r3-petcard__pick ${isActive ? 'is-on' : ''}`}>{isActive ? 'Walking with me!' : 'Walk with me'}</span>
                      </button>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </main>
    </div>
  );
}
