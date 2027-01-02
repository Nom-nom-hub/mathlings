import type { TeachTopicId } from '../../game/teachpip';

/** Tiny Pip face for the home-screen Teach Pip button. */
export function TeachPipIcon({ size = 18 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" focusable="false" className="r39-pip-icon">
      <path d="M6 9 L5 3 L10 7 Z" fill="#F9A24A" stroke="#7A3B1E" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M18 9 L19 3 L14 7 Z" fill="#F9A24A" stroke="#7A3B1E" strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="12" cy="13" r="8.2" fill="#F9A24A" stroke="#7A3B1E" strokeWidth="2" />
      <circle cx="9" cy="12" r="1.35" fill="#4A2C23" />
      <circle cx="15" cy="12" r="1.35" fill="#4A2C23" />
      <path d="M9.5 16 Q12 18.3 14.5 16" fill="none" stroke="#4A2C23" strokeWidth="1.7" strokeLinecap="round" />
      <ellipse cx="14.9" cy="14.9" rx="1.3" ry="0.85" fill="#FFD9B0" />
    </svg>
  );
}

/** Hand-drawn PipTrail art for the eight Teach Pip topic tiles. */
export function TopicArt({ id }: { id: TeachTopicId }) {
  return (
    <svg className="r39-art" viewBox="0 0 120 100" role="img" aria-hidden="true" focusable="false">
      {id === 'animals' && <AnimalsArt />}
      {id === 'space' && <SpaceArt />}
      {id === 'numbers' && <NumbersArt />}
      {id === 'words' && <WordsArt />}
      {id === 'body' && <BodyArt />}
      {id === 'weather' && <WeatherArt />}
      {id === 'nature' && <NatureArt />}
      {id === 'world' && <WorldArt />}
    </svg>
  );
}

const INK = '#4A2C23';

function AnimalsArt() {
  return (
    <g stroke={INK} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
      {/* ears */}
      <path d="M28 44 L25 16 L48 31 Z" fill="#F28B3C" />
      <path d="M92 44 L95 16 L72 31 Z" fill="#F28B3C" />
      <path d="M31 36 L30 24 L42 32 Z" fill="#FFE3B8" strokeWidth="0" />
      <path d="M89 36 L90 24 L78 32 Z" fill="#FFE3B8" strokeWidth="0" />
      {/* face */}
      <path d="M60 27 C 88 27, 100 47, 96 68 C 92 86, 76 91, 60 91 C 44 91, 28 86, 24 68 C 20 47, 32 27, 60 27 Z" fill="#F9A24A" />
      {/* cheeks */}
      <ellipse cx="34" cy="66" rx="11" ry="8" fill="#FFE3B8" strokeWidth="0" />
      <ellipse cx="86" cy="66" rx="11" ry="8" fill="#FFE3B8" strokeWidth="0" />
      <path d="M45 72 C 50 84, 70 84, 75 72 C 69 74, 62 75, 60 75 C 58 75, 51 74, 45 72 Z" fill="#FFF3DF" strokeWidth="0" />
      {/* eyes */}
      <circle cx="47" cy="52" r="4.2" fill={INK} strokeWidth="0" />
      <circle cx="73" cy="52" r="4.2" fill={INK} strokeWidth="0" />
      <circle cx="48.5" cy="50.5" r="1.4" fill="#fff" strokeWidth="0" />
      <circle cx="74.5" cy="50.5" r="1.4" fill="#fff" strokeWidth="0" />
      {/* nose and smile */}
      <path d="M55 63 Q60 59 65 63 Q63 68 60 68 Q57 68 55 63 Z" fill={INK} strokeWidth="2" />
      <path d="M60 68 V73 M60 73 Q54 77 50 72 M60 73 Q66 77 70 72" fill="none" strokeWidth="2.4" />
    </g>
  );
}

function SpaceArt() {
  return (
    <g stroke={INK} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
      {/* stars */}
      <path d="M22 22 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3 Z" fill="#FFD54A" strokeWidth="2" />
      <path d="M97 18 l2.2 5 5 2.2 -5 2.2 -2.2 5 -2.2 -5 -5 -2.2 5 -2.2 Z" fill="#FFE98A" strokeWidth="2" />
      <circle cx="25" cy="72" r="3" fill="#FFE98A" strokeWidth="2" />
      <circle cx="101" cy="77" r="2.5" fill="#FFE98A" strokeWidth="2" />
      {/* planet */}
      <circle cx="62" cy="52" r="27" fill="#8B6FE8" />
      <path d="M43 42 Q54 34 66 39 Q76 42 82 37 Q85 47 76 50 Q63 53 48 50 Z" fill="#A893F7" strokeWidth="0" />
      <path d="M43 62 Q52 57 62 60 Q74 64 82 59 Q79 70 67 72 Q52 73 43 62 Z" fill="#7256D4" strokeWidth="0" />
      <ellipse cx="62" cy="57" rx="42" ry="12" fill="none" stroke="#FFB74A" strokeWidth="5" />
      <ellipse cx="62" cy="57" rx="42" ry="12" fill="none" stroke={INK} strokeWidth="2" strokeDasharray="1 0" opacity="0" />
      <circle cx="42" cy="40" r="4" fill="#FFE98A" strokeWidth="0" />
      <path d="M36 72 Q61 86 88 68" fill="none" stroke={INK} strokeWidth="3" />
    </g>
  );
}

function NumbersArt() {
  return (
    <g stroke={INK} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
      {/* abacus frame */}
      <rect x="16" y="22" width="88" height="60" rx="12" fill="#D98C45" />
      <rect x="25" y="31" width="70" height="42" rx="6" fill="#FFF1D2" strokeWidth="2.4" />
      {/* rods */}
      <path d="M38 33 V71 M60 33 V71 M82 33 V71" stroke="#B97436" strokeWidth="3" />
      {/* beads row 1 */}
      <circle cx="38" cy="40" r="6" fill="#F25C54" strokeWidth="2.2" />
      <circle cx="60" cy="40" r="6" fill="#FFC93C" strokeWidth="2.2" />
      <circle cx="82" cy="40" r="6" fill="#4EC5B5" strokeWidth="2.2" />
      {/* beads row 2 */}
      <circle cx="38" cy="61" r="6" fill="#5B9BF2" strokeWidth="2.2" />
      <circle cx="82" cy="61" r="6" fill="#F28B3C" strokeWidth="2.2" />
      {/* little counter stand */}
      <path d="M28 82 H92" strokeWidth="4" />
      <path d="M34 82 L30 90 M86 82 L90 90" strokeWidth="4" />
    </g>
  );
}

function WordsArt() {
  return (
    <g stroke={INK} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
      {/* open book */}
      <path d="M14 34 Q36 24 60 34 Q84 24 106 34 V76 Q84 66 60 78 Q36 66 14 76 Z" fill="#FFF4D8" />
      <path d="M60 34 V78" fill="none" strokeWidth="3.2" />
      <path d="M20 40 Q36 34 54 40 M20 50 Q36 44 54 50 M20 60 Q36 54 54 60" fill="none" stroke="#D9B98A" strokeWidth="2.4" />
      <path d="M66 40 Q84 34 100 40 M66 50 Q84 44 100 50 M66 60 Q84 54 100 60" fill="none" stroke="#D9B98A" strokeWidth="2.4" />
      {/* letters on pages */}
      <path d="M28 56 L36 44 L44 56 M31 52 H41" fill="none" stroke="#E0533D" strokeWidth="3.4" />
      <path d="M76 44 V56 M76 44 Q86 43 86 48 Q86 52 76 52 M76 52 Q88 51 88 54 Q88 58 76 56" fill="none" stroke="#3D7DE0" strokeWidth="3.4" />
      {/* bookmark */}
      <path d="M82 26 L82 12 L90 12 L90 26 L86 22 Z" fill="#F25C54" strokeWidth="2.2" />
    </g>
  );
}

function BodyArt() {
  return (
    <g stroke={INK} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
      {/* heart */}
      <path d="M60 84 C 38 69, 17 52, 19 35 C 21 19, 44 15, 60 33 C 76 15, 99 19, 101 35 C 103 52, 82 69, 60 84 Z" fill="#F0626C" />
      <path d="M35 28 Q43 23 49 28" fill="none" stroke="#FFB3B9" strokeWidth="5" />
      {/* face */}
      <circle cx="48" cy="47" r="3.8" fill={INK} strokeWidth="0" />
      <circle cx="72" cy="47" r="3.8" fill={INK} strokeWidth="0" />
      <path d="M50 59 Q60 67 70 59" fill="none" strokeWidth="3" />
      <ellipse cx="38" cy="57" rx="5" ry="3.4" fill="#FFB0B6" strokeWidth="0" />
      <ellipse cx="82" cy="57" rx="5" ry="3.4" fill="#FFB0B6" strokeWidth="0" />
      {/* sparkles */}
      <path d="M22 72 l2.4 5 5 2.4 -5 2.4 -2.4 5 -2.4 -5 -5 -2.4 5 -2.4 Z" fill="#FFD54A" strokeWidth="1.8" />
      <path d="M98 69 l2 4 4 2 -4 2 -2 4 -2 -4 -4 -2 4 -2 Z" fill="#FFD54A" strokeWidth="1.8" />
    </g>
  );
}

function WeatherArt() {
  return (
    <g stroke={INK} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
      {/* sun */}
      <circle cx="40" cy="36" r="19" fill="#FFD54A" />
      <path d="M40 8 V12 M40 60 V64 M12 36 H16 M64 36 H68 M20 16 L23 19 M57 53 L60 56 M60 16 L57 19 M23 53 L20 56" strokeWidth="3.2" />
      <circle cx="34" cy="34" r="2.6" fill={INK} strokeWidth="0" />
      <circle cx="46" cy="34" r="2.6" fill={INK} strokeWidth="0" />
      <path d="M34 42 Q40 47 46 42" fill="none" strokeWidth="2.6" />
      {/* cloud */}
      <path d="M42 64 C 34 64, 31 56, 37 52 C 36 42, 49 38, 56 44 C 62 35, 79 37, 80 49 C 91 47, 96 61, 85 66 Z" fill="#F4FAFF" />
      <path d="M48 62 Q58 58 70 62" fill="none" stroke="#B9D9EE" strokeWidth="2.4" />
      {/* raindrops */}
      <path d="M44 75 Q39 83 44 85 Q49 83 44 75 Z" fill="#5B9BF2" strokeWidth="2.2" />
      <path d="M64 77 Q59 85 64 87 Q69 85 64 77 Z" fill="#5B9BF2" strokeWidth="2.2" />
      <path d="M84 75 Q79 83 84 85 Q89 83 84 75 Z" fill="#5B9BF2" strokeWidth="2.2" />
    </g>
  );
}

function NatureArt() {
  return (
    <g stroke={INK} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
      {/* tree canopy */}
      <path d="M60 14 C 78 12, 90 25, 86 38 C 100 44, 98 64, 82 68 C 76 80, 45 80, 39 68 C 22 66, 20 46, 34 40 C 30 25, 44 14, 60 14 Z" fill="#63B85C" />
      <path d="M43 34 Q50 27 59 30 M66 50 Q75 45 82 51" fill="none" stroke="#3F9445" strokeWidth="2.6" />
      {/* trunk */}
      <path d="M54 66 L52 88 Q60 93 68 88 L66 66 Z" fill="#B97436" />
      <path d="M58 74 L54 78 M63 72 L67 77" fill="none" strokeWidth="2.2" />
      {/* bird */}
      <path d="M72 26 Q81 19 88 25 Q81 31 72 26 Z" fill="#FFD54A" strokeWidth="2.2" />
      <circle cx="84" cy="24" r="1.6" fill={INK} strokeWidth="0" />
      {/* flower */}
      <path d="M30 90 V77" fill="none" strokeWidth="2.8" />
      <circle cx="30" cy="72" r="4.2" fill="#F28BB5" strokeWidth="2.2" />
      <circle cx="26" cy="76" r="4.2" fill="#F28BB5" strokeWidth="2.2" />
      <circle cx="34" cy="76" r="4.2" fill="#F28BB5" strokeWidth="2.2" />
      <circle cx="30" cy="75" r="3" fill="#FFD54A" strokeWidth="1.8" />
      {/* grass */}
      <path d="M44 91 Q48 84 52 90 M80 91 Q84 84 89 90" fill="none" stroke="#3F9445" strokeWidth="2.6" />
    </g>
  );
}

function WorldArt() {
  return (
    <g stroke={INK} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
      {/* globe */}
      <circle cx="60" cy="48" r="32" fill="#5AA9F0" />
      <path d="M40 36 Q46 26 57 29 Q64 32 60 40 Q54 46 44 44 Z" fill="#6FCB6B" strokeWidth="2.2" />
      <path d="M65 47 Q76 41 84 49 Q87 57 77 60 Q67 58 65 47 Z" fill="#6FCB6B" strokeWidth="2.2" />
      <path d="M45 61 Q54 57 59 64 Q58 74 50 73 Q43 69 45 61 Z" fill="#6FCB6B" strokeWidth="2.2" />
      <path d="M36 48 Q60 55 84 45 M60 17 Q54 34 56 76" fill="none" stroke="#A8D4FA" strokeWidth="2" strokeDasharray="4 5" />
      {/* stand */}
      <path d="M60 80 V87" strokeWidth="4" />
      <path d="M42 92 Q60 84 78 92 Z" fill="#B97436" strokeWidth="2.6" />
      {/* little plane */}
      <path d="M92 24 L104 20 L99 31 L96 27 Z" fill="#FFD54A" strokeWidth="2.2" />
      <path d="M88 27 Q80 28 76 24" fill="none" stroke="#B9D9EE" strokeWidth="2.2" strokeDasharray="3 4" />
    </g>
  );
}
