import { useEffect, useRef, useState } from 'react';
import { PET_BY_ID, type PetId } from '../game/pet-data';
import { PROFILE_AVATARS, cleanProfileName, type ProfileInput } from '../game/profiles';
import { sfx } from '../game/audio';
import { Mathling, type MathlingPose } from './Mathling';
import { PetArt } from './PetArt';
import { BackButton, BerryIcon, StarIcon } from './Controls';

type Props = {
  /** How many players already exist, used for the default name and pet. */
  profileCount: number;
  onDone: (input: ProfileInput) => void;
  /** Shown when a kid is adding another player from the picker. */
  onCancel?: () => void;
};

function TrailBackdrop() {
  return (
    <svg className="r11-scene" viewBox="0 0 1000 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="r11-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFE9AE" />
          <stop offset="0.55" stopColor="#FFD58F" />
          <stop offset="1" stopColor="#FFC3A1" />
        </linearGradient>
        <linearGradient id="r11-hill-a" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C9EFA8" />
          <stop offset="1" stopColor="#9FDB88" />
        </linearGradient>
        <linearGradient id="r11-hill-b" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#B4E796" />
          <stop offset="1" stopColor="#86CC78" />
        </linearGradient>
        <linearGradient id="r11-trail" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#FFF3D8" />
          <stop offset="1" stopColor="#FFE4B4" />
        </linearGradient>
        <radialGradient id="r11-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFF6C9" />
          <stop offset="0.7" stopColor="#FFE27A" />
          <stop offset="1" stopColor="#FFD447" />
        </radialGradient>
      </defs>

      {/* sky */}
      <rect width="1000" height="700" fill="url(#r11-sky)" />
      {/* tiny dotted sky pattern, same as the map */}
      <g fill="#FFFFFF" opacity="0.45">
        {Array.from({ length: 9 }).map((_, r) =>
          Array.from({ length: 14 }).map((__, c) => <circle key={`${r}-${c}`} cx={20 + c * 72} cy={22 + r * 58} r="2.6" />),
        )}
      </g>

      {/* sun and clouds */}
      <circle cx="855" cy="112" r="54" fill="url(#r11-sun)" />
      <circle cx="855" cy="112" r="68" fill="#FFE27A" opacity="0.25" />
      <g fill="#FFFDF6" opacity="0.94">
        <g transform="translate(110 96)">
          <ellipse cx="0" cy="18" rx="44" ry="20" />
          <circle cx="12" cy="4" r="24" />
          <circle cx="40" cy="12" r="18" />
        </g>
        <g transform="translate(520 70)">
          <ellipse cx="0" cy="16" rx="38" ry="17" />
          <circle cx="-12" cy="4" r="20" />
          <circle cx="18" cy="8" r="16" />
        </g>
      </g>

      {/* distant hills */}
      <path d="M0 430 Q140 320 300 400 Q430 320 580 400 Q740 300 1000 390 L1000 700 L0 700 Z" fill="url(#r11-hill-b)" opacity="0.9" />
      <path d="M0 500 Q170 410 360 480 Q520 410 700 480 Q840 420 1000 470 L1000 700 L0 700 Z" fill="url(#r11-hill-a)" />

      {/* trees and bushes on the hills */}
      <g>
        <g transform="translate(88 452)">
          <rect x="-7" y="10" width="14" height="34" rx="6" fill="#B07A4A" />
          <circle cx="0" cy="-2" r="28" fill="#7FCB74" stroke="#4F9E58" strokeWidth="4" />
          <circle cx="-14" cy="10" r="17" fill="#8FD783" stroke="#4F9E58" strokeWidth="3.5" />
          <circle cx="16" cy="10" r="18" fill="#8FD783" stroke="#4F9E58" strokeWidth="3.5" />
        </g>
        <g transform="translate(922 430)">
          <rect x="-7" y="10" width="14" height="36" rx="6" fill="#B07A4A" />
          <circle cx="0" cy="-4" r="30" fill="#79C36E" stroke="#4F9E58" strokeWidth="4" />
          <circle cx="-16" cy="10" r="18" fill="#8FD783" stroke="#4F9E58" strokeWidth="3.5" />
          <circle cx="17" cy="10" r="19" fill="#8FD783" stroke="#4F9E58" strokeWidth="3.5" />
        </g>
        <g transform="translate(700 505)">
          <ellipse cx="0" cy="12" rx="34" ry="20" fill="#7FCB74" stroke="#4F9E58" strokeWidth="4" />
          <circle cx="-16" cy="6" r="12" fill="#FF8FB0" stroke="#C24E78" strokeWidth="3" />
          <circle cx="4" cy="0" r="12" fill="#FFE066" stroke="#D9A400" strokeWidth="3" />
          <circle cx="20" cy="8" r="11" fill="#FF8FB0" stroke="#C24E78" strokeWidth="3" />
        </g>
        <g transform="translate(300 545)">
          <ellipse cx="0" cy="10" rx="30" ry="17" fill="#8FD783" stroke="#4F9E58" strokeWidth="4" />
          <circle cx="-10" cy="2" r="11" fill="#FF8FB0" stroke="#C24E78" strokeWidth="3" />
          <circle cx="10" cy="4" r="10" fill="#FFE066" stroke="#D9A400" strokeWidth="3" />
        </g>
      </g>

      {/* winding trail */}
      <path d="M-40 720 C 170 610, 250 560, 400 570 C 560 582, 600 520, 720 500 C 850 478, 900 420, 1040 400" fill="none" stroke="#E8B978" strokeWidth="108" strokeLinecap="round" opacity="0.55" />
      <path d="M-40 720 C 170 610, 250 560, 400 570 C 560 582, 600 520, 720 500 C 850 478, 900 420, 1040 400" fill="none" stroke="url(#r11-trail)" strokeWidth="92" strokeLinecap="round" />
      <path d="M-40 720 C 170 610, 250 560, 400 570 C 560 582, 600 520, 720 500 C 850 478, 900 420, 1040 400" fill="none" stroke="#FFC65C" strokeWidth="8" strokeLinecap="round" strokeDasharray="2 26" opacity="0.85" />

      {/* little flowers in the grass */}
      <g>
        {[
          [60, 610],
          [210, 660],
          [520, 630],
          [880, 590],
          [960, 660],
          [620, 448],
        ].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <path d="M0 14 Q2 4 0 -2" stroke="#4F9E58" strokeWidth="3.5" fill="none" strokeLinecap="round" />
            <circle cx="-7" cy="-6" r="6" fill={i % 2 ? '#FFE066' : '#FF9DBB'} stroke={i % 2 ? '#D9A400' : '#C24E78'} strokeWidth="2.5" />
            <circle cx="7" cy="-6" r="6" fill={i % 2 ? '#FFE066' : '#FF9DBB'} stroke={i % 2 ? '#D9A400' : '#C24E78'} strokeWidth="2.5" />
            <circle cx="0" cy="-13" r="6" fill={i % 2 ? '#FFE066' : '#FF9DBB'} stroke={i % 2 ? '#D9A400' : '#C24E78'} strokeWidth="2.5" />
            <circle cx="0" cy="-6" r="4.5" fill="#FFF6D8" />
          </g>
        ))}
      </g>

      {/* soft grass tufts */}
      <g stroke="#5FAE5F" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.8">
        <path d="M150 668 l-6 -16 M150 668 l4 -20 M150 668 l12 -12" />
        <path d="M790 610 l-6 -16 M790 610 l4 -20 M790 610 l12 -12" />
        <path d="M440 692 l-6 -16 M440 692 l4 -20 M440 692 l12 -12" />
      </g>

      {/* sign post pointing down the trail */}
      <g transform="translate(640 520)">
        <rect x="-7" y="-6" width="14" height="76" rx="6" fill="#B07A4A" stroke="#8A5A32" strokeWidth="3" />
        <g transform="rotate(-4)">
          <path d="M-52 -20 H40 L64 0 L40 20 H-52 Z" fill="#FFF3D8" stroke="#C98B4A" strokeWidth="4" strokeLinejoin="round" />
          <circle cx="-28" cy="0" r="5" fill="#FFB627" />
          <path d="M-14 0 H42" stroke="#C98B4A" strokeWidth="4" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}

function ArrowGlyph({ dir }: { dir: 'left' | 'right' }) {
  return (
    <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
      <path
        d={dir === 'left' ? 'M20 6 L9 16 L20 26' : 'M12 6 L23 16 L12 26'}
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TickGlyph() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
      <path d="M4.5 12.5 L9.5 17.5 L19.5 6.5" fill="none" stroke="#fff" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Round 11 first-run welcome: a hand-drawn trail scene where Pip (big, blinking
 * and bobbing) asks for a name and a pet friend, then the kid taps the big
 * round "Let's go!" sign. No white form card, no accounts, nothing leaves the device.
 */
export function WelcomeScene({ profileCount, onDone, onCancel }: Props) {
  const [name, setName] = useState('');
  const [confirmedName, setConfirmedName] = useState<string | null>(null);
  const [petIndex, setPetIndex] = useState(profileCount % PROFILE_AVATARS.length);
  const [hopKey, setHopKey] = useState(0);
  const [introStep, setIntroStep] = useState(0);
  const [pipCheer, setPipCheer] = useState(false);
  const [nudge, setNudge] = useState(0);
  const [going, setGoing] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const t = window.setTimeout(() => setIntroStep(1), 1900);
    timers.current.push(t);
    return () => {
      for (const id of timers.current) window.clearTimeout(id);
    };
  }, []);

  useEffect(() => {
    if (pipCheer) {
      const t = window.setTimeout(() => setPipCheer(false), 520);
      timers.current.push(t);
      return () => window.clearTimeout(t);
    }
    return undefined;
  }, [pipCheer]);

  const petId: PetId = PROFILE_AVATARS[petIndex];
  const pet = PET_BY_ID[petId];

  let speech: string;
  if (confirmedName) speech = `Hi, ${confirmedName}! Pick your friend.`;
  else if (introStep === 1 || name.trim() !== '' || confirmedName !== null) speech = 'Type your name, then pick your friend.';
  else speech = "Hi! I'm Pip. Who are you?";

  /** Move the pet carousel; the new pet does a small happy hop. */
  const pickIndex = (next: number) => {
    const wrapped = ((next % PROFILE_AVATARS.length) + PROFILE_AVATARS.length) % PROFILE_AVATARS.length;
    setPetIndex(wrapped);
    setHopKey((k) => k + 1);
    const nextPet = PROFILE_AVATARS[wrapped];
    sfx.petCall(nextPet);
  };

  const confirmName = () => {
    const clean = cleanProfileName(name, '');
    if (!clean) {
      setNudge((n) => n + 1);
      inputRef.current?.focus();
      return;
    }
    setName(clean);
    setConfirmedName(clean);
    setIntroStep(1);
    setPipCheer(true);
    sfx.pop();
  };

  const finish = () => {
    if (going) return;
    setGoing(true);
    sfx.pop();
    const finalName = cleanProfileName(name, `Player ${profileCount + 1}`) || `Player ${profileCount + 1}`;
    const done = () => onDone({ name: finalName, avatar: petId });
    const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      done();
      return;
    }
    timers.current.push(window.setTimeout(done, 430));
  };

  const pipPose: MathlingPose = going || pipCheer ? 'happy' : introStep === 0 && name === '' ? 'wave' : 'idle';

  return (
    <div className={`r10-profiles r11-welcome ${going ? 'is-going' : ''}`}>
      <TrailBackdrop />

      <header className="topbar r11-top">
        {onCancel ? (
          <BackButton onClick={onCancel} label="Back to players" />
        ) : (
          <div className="r10-logo">
            <BerryIcon size={28} />
            <span className="r10-logo__word">PipTrail</span>
          </div>
        )}
        <div className="topbar__spacer" />
        {onCancel && (
          <div className="r10-logo r11-logo--small">
            <BerryIcon size={22} />
            <span className="r10-logo__word">PipTrail</span>
          </div>
        )}
      </header>

      <main className="r11-main">
        <div className="r11-pipzone">
          <div className="r11-pip">
            <Mathling stage={0} pose={pipPose} className="r11-pip__art" title="Pip" />
          </div>
          <div className="bubble r11-speech" key={speech} role="status" aria-live="polite">
            <strong className="bubble__name">Pip</strong>
            <span>{speech}</span>
          </div>
        </div>

        <div className="r11-playzone">
          <div className="r11-name">
            <label className="r11-pilllabel" htmlFor="r11-name-input">
              My name
            </label>
            <div className="r11-namerow">
              <input
                id="r11-name-input"
                ref={inputRef}
                className={`r11-nameinput ${nudge ? 'is-nudge' : ''} ${confirmedName ? 'is-ok' : ''}`}
                key={`nudge-${nudge}`}
                data-field="profile-name"
                type="text"
                value={name}
                maxLength={16}
                placeholder="Type your name"
                autoComplete="off"
                autoCapitalize="words"
                spellCheck={false}
                onChange={(e) => {
                  setName(e.target.value);
                  if (confirmedName && e.target.value.trim() !== confirmedName) setConfirmedName(null);
                }}
                onFocus={() => setIntroStep(1)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    confirmName();
                  }
                }}
              />
              <button
                type="button"
                className={`r11-me ${confirmedName ? 'is-done' : ''}`}
                onClick={confirmName}
                data-action="confirm-name"
                aria-label="That's me!"
                title="That's me!"
              >
                <span className="r11-me__tick" aria-hidden="true">
                  {confirmedName ? <StarIcon size={22} /> : <TickGlyph />}
                </span>
                <span className="r11-me__label">That&apos;s me!</span>
              </button>
            </div>
          </div>

          <div className="r11-petpick" role="group" aria-label="Pick your pet friend">
            <button type="button" className="r11-arrow r11-arrow--prev" onClick={() => pickIndex(petIndex - 1)} data-action="pet-prev" aria-label="Previous pet">
              <ArrowGlyph dir="left" />
            </button>
            <div className="r11-petstage">
              <button
                type="button"
                className="r11-pet"
                onClick={() => pickIndex(petIndex)}
                data-action="pet-pick"
                data-avatar={petId}
                aria-label={`${pet.name}. Tap to pick this friend.`}
                title={`Tap to pick ${pet.name}`}
              >
                <span key={hopKey} className="r11-pet__hop">
                  <PetArt id={petId} className="r10-pet" />
                </span>
              </button>
              <div className="r11-petname" key={petId}>
                {pet.name}
              </div>
            </div>
            <button type="button" className="r11-arrow r11-arrow--next" onClick={() => pickIndex(petIndex + 1)} data-action="pet-next" aria-label="Next pet">
              <ArrowGlyph dir="right" />
            </button>
          </div>

          <div className="r11-dots" aria-hidden="true">
            {PROFILE_AVATARS.map((id, i) => (
              <span key={id} className={`r11-dot ${i === petIndex ? 'is-on' : ''}`} />
            ))}
          </div>

          <button type="button" className="r11-go" onClick={finish} data-action="save-profile" aria-label="Let's go!">
            <span className="r11-go__ring" aria-hidden="true" />
            <span className="r11-go__text">
              Let&apos;s
              <br />
              go!
            </span>
          </button>
        </div>

        {going && (
          <div className="r11-popstars" aria-hidden="true">
            {Array.from({ length: 7 }).map((_, i) => (
              <span key={i} className={`r11-popstar r11-popstar--${i}`}>
                <StarIcon size={26 + (i % 3) * 6} />
              </span>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
