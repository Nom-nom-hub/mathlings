/** Round 12: hand-drawn reading picture cards (SVG), one for each PicId. */
import type { PicId } from '../game/reading';

const S = {
  stroke: '#4A2A22',
  strokeWidth: 5,
  strokeLinejoin: 'round' as const,
  strokeLinecap: 'round' as const,
};

const LABELS: Record<PicId, string> = {
  cat: 'cat', hat: 'hat', bat: 'bat', rat: 'rat', mat: 'mat', sun: 'sun', bug: 'bug', cup: 'cup', bus: 'bus',
  fox: 'fox', box: 'box', hen: 'hen', pen: 'pen', pig: 'pig', wig: 'wig', dog: 'dog', log: 'log', frog: 'frog',
  map: 'map', cap: 'cap', star: 'star', car: 'car', fish: 'fish', dish: 'dish', cake: 'cake', snake: 'snake',
  tree: 'tree', bee: 'bee', key: 'key', book: 'book', sock: 'sock', ship: 'ship', apple: 'apple', banana: 'banana',
  bed: 'bed', milk: 'milk', moon: 'moon', rain: 'rain', leaf: 'leaf', nest: 'nest', hand: 'hand', bell: 'bell',
  ball: 'ball', chair: 'chair', duck: 'duck', shoe: 'shoe', egg: 'egg', kite: 'kite', pot: 'pot', jam: 'jam',
  bag: 'bag', web: 'web', bird: 'bird', flower: 'flower', house: 'house', boat: 'boat', drum: 'drum',
  crab: 'crab', truck: 'truck', bread: 'bread', cheese: 'cheese', carrot: 'carrot', corn: 'corn', rabbit: 'rabbit',
  snail: 'snail', mouse: 'mouse', snow: 'snow', smile: 'smile', frown: 'frown', balloon: 'balloon', door: 'door',
  drop: 'drop', fan: 'fan', pan: 'pan', can: 'can', van: 'van', mop: 'mop', top: 'top', shop: 'shop',
  ring: 'ring', king: 'king', wing: 'wing', pin: 'pin', fin: 'fin', bin: 'bin', red: 'red', ten: 'ten',
  lake: 'lake', three: 'three', stop: 'stop',
};

function CatEars({ color }: { color: string }) {
  return (
    <g>
      <path d="M34 50 L28 20 L58 38 Z" fill={color} {...S} />
      <path d="M86 50 L92 20 L62 38 Z" fill={color} {...S} />
      <path d="M36 44 L34 30 L48 38 Z" fill="#FFB0C8" />
      <path d="M84 44 L86 30 L72 38 Z" fill="#FFB0C8" />
    </g>
  );
}

function AnimalEyes({ y = 64, lx = 46, rx = 74, r = 7 }: { y?: number; lx?: number; rx?: number; r?: number }) {
  return (
    <g>
      <circle cx={lx} cy={y} r={r} fill="#FFFDF5" {...S} strokeWidth={4} />
      <circle cx={rx} cy={y} r={r} fill="#FFFDF5" {...S} strokeWidth={4} />
      <circle cx={lx + 1} cy={y + 1} r={r * 0.45} fill="#4A2A22" />
      <circle cx={rx + 1} cy={y + 1} r={r * 0.45} fill="#4A2A22" />
    </g>
  );
}

function PictureArt({ id }: { id: PicId }) {
  switch (id) {
    case 'cat':
      return (
        <g>
          <CatEars color="#F2A65A" />
          <ellipse cx="60" cy="68" rx="36" ry="32" fill="#F2A65A" {...S} />
          <ellipse cx="60" cy="80" rx="18" ry="12" fill="#FFF1D6" />
          <AnimalEyes />
          <path d="M54 76 Q60 72 66 76 L60 82 Z" fill="#FF8FB0" {...S} strokeWidth={3.5} />
          <path d="M20 76 L38 80 M22 88 L38 86 M100 76 L82 80 M98 88 L82 86" {...S} strokeWidth={3.5} />
          <path d="M52 90 Q60 98 68 90" fill="none" {...S} strokeWidth={3.5} />
        </g>
      );
    case 'hat':
      return (
        <g>
          <path d="M28 78 C 28 30, 92 30, 92 78 Z" fill="#E05558" {...S} />
          <path d="M28 68 H92" {...S} stroke="#FFE066" strokeWidth={9} />
          <rect x="14" y="78" width="92" height="16" rx="8" fill="#C94045" {...S} />
          <circle cx="60" cy="36" r="7" fill="#FFE066" {...S} strokeWidth={4} />
        </g>
      );
    case 'bat':
      return (
        <g>
          <path d="M60 48 C 42 24, 18 24, 8 44 C 20 46, 22 58, 30 60 C 24 68, 28 78, 40 76 C 48 82, 54 76, 60 66 Z" fill="#8A74D8" {...S} />
          <path d="M60 48 C 78 24, 102 24, 112 44 C 100 46, 98 58, 90 60 C 96 68, 92 78, 80 76 C 72 82, 66 76, 60 66 Z" fill="#8A74D8" {...S} />
          <path d="M48 40 L44 24 L58 34 Z M72 40 L76 24 L62 34 Z" fill="#8A74D8" {...S} strokeWidth={4} />
          <ellipse cx="60" cy="58" rx="17" ry="20" fill="#B3A2F0" {...S} />
          <circle cx="53" cy="54" r="4.5" fill="#FFFDF5" /><circle cx="67" cy="54" r="4.5" fill="#FFFDF5" />
          <circle cx="53.5" cy="54.5" r="2.2" fill="#4A2A22" /><circle cx="67.5" cy="54.5" r="2.2" fill="#4A2A22" />
          <path d="M54 68 L57 74 L60 68 L63 74 L66 68" fill="#FFFDF5" {...S} strokeWidth={2.8} />
        </g>
      );
    case 'rat':
      return (
        <g>
          <circle cx="28" cy="42" r="18" fill="#B8B0A8" {...S} /><circle cx="28" cy="42" r="10" fill="#FFB0C8" />
          <circle cx="92" cy="42" r="18" fill="#B8B0A8" {...S} /><circle cx="92" cy="42" r="10" fill="#FFB0C8" />
          <path d="M60 44 C 48 64, 36 78, 28 100 C 42 92, 52 74, 60 56 Z" fill="#D8D0C8" {...S} strokeWidth={4} />
          <path d="M88 86 Q108 96 100 108" fill="none" stroke="#FFB0C8" strokeWidth={7} strokeLinecap="round" />
          <ellipse cx="60" cy="68" rx="34" ry="30" fill="#B8B0A8" {...S} />
          <AnimalEyes y={62} />
          <ellipse cx="60" cy="78" rx="11" ry="8" fill="#FFB0C8" {...S} strokeWidth={3.5} />
          <path d="M26 70 L42 74 M26 82 L42 80 M94 70 L78 74 M94 82 L78 80" {...S} strokeWidth={3} />
        </g>
      );
    case 'mat':
      return (
        <g>
          <path d="M14 44 H106 L96 92 H24 Z" fill="#3FB8A8" {...S} />
          <path d="M26 58 H94 M30 72 H90" stroke="#FFF1D6" strokeWidth={5} strokeLinecap="round" />
          <path d="M18 92 L14 102 M32 92 L30 102 M46 92 L46 102 M60 92 V102 M74 92 L74 102 M88 92 L90 102 M102 92 L106 102" {...S} strokeWidth={4} />
        </g>
      );
    case 'sun':
      return (
        <g>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((d) => (
            <line key={d} x1="60" y1="12" x2="60" y2="26" stroke="#FFB627" strokeWidth={8} strokeLinecap="round" transform={`rotate(${d} 60 60)`} />
          ))}
          <circle cx="60" cy="60" r="28" fill="#FFE066" {...S} stroke="#D9A000" />
          <circle cx="50" cy="54" r="4" fill="#4A2A22" /><circle cx="70" cy="54" r="4" fill="#4A2A22" />
          <path d="M48 68 Q60 80 72 68" fill="none" {...S} strokeWidth={4} />
          <circle cx="43" cy="66" r="6" fill="#FFA0A0" opacity="0.65" /><circle cx="77" cy="66" r="6" fill="#FFA0A0" opacity="0.65" />
        </g>
      );
    case 'bug':
      return (
        <g>
          <path d="M44 34 L34 20 M76 34 L86 20" {...S} strokeWidth={4} />
          <circle cx="34" cy="18" r="4" fill="#4A2A22" /><circle cx="86" cy="18" r="4" fill="#4A2A22" />
          <path d="M30 62 H18 M30 74 H16 M34 86 L24 96 M90 62 H102 M90 74 H104 M86 86 L96 96" {...S} strokeWidth={4} />
          <ellipse cx="60" cy="66" rx="28" ry="30" fill="#58C46A" {...S} />
          <path d="M60 36 V96" {...S} strokeWidth={4} />
          <circle cx="46" cy="58" r="6" fill="#FFF1D6" {...S} strokeWidth={3} />
          <circle cx="74" cy="58" r="6" fill="#FFF1D6" {...S} strokeWidth={3} />
          <circle cx="46" cy="78" r="5" fill="#2F9E6A" /><circle cx="74" cy="78" r="5" fill="#2F9E6A" />
          <circle cx="60" cy="36" r="15" fill="#3E9E52" {...S} />
          <circle cx="54" cy="34" r="3" fill="#FFFDF5" /><circle cx="66" cy="34" r="3" fill="#FFFDF5" />
        </g>
      );
    case 'cup':
      return (
        <g>
          <path d="M78 52 C 102 52, 102 82, 78 82" fill="none" {...S} strokeWidth={7} />
          <path d="M26 44 H84 V82 A18 18 0 0 1 66 100 H44 A18 18 0 0 1 26 82 Z" fill="#6AB8F0" {...S} />
          <ellipse cx="55" cy="44" rx="29" ry="8" fill="#4A2A22" {...S} />
          <ellipse cx="55" cy="45" rx="21" ry="4" fill="#8A5A3A" />
          <path d="M44 26 C 38 18, 48 12, 42 4 M62 26 C 56 18, 66 12, 60 4" fill="none" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" opacity="0.85" />
        </g>
      );
    case 'bus':
      return (
        <g>
          <rect x="12" y="38" width="96" height="48" rx="14" fill="#FFD447" {...S} />
          <rect x="22" y="48" width="20" height="16" rx="4" fill="#BFE8FF" {...S} strokeWidth={3.5} />
          <rect x="48" y="48" width="20" height="16" rx="4" fill="#BFE8FF" {...S} strokeWidth={3.5} />
          <rect x="74" y="48" width="22" height="16" rx="4" fill="#BFE8FF" {...S} strokeWidth={3.5} />
          <circle cx="32" cy="88" r="12" fill="#4A4A52" {...S} /><circle cx="32" cy="88" r="4" fill="#D8D8E0" />
          <circle cx="88" cy="88" r="12" fill="#4A4A52" {...S} /><circle cx="88" cy="88" r="4" fill="#D8D8E0" />
          <circle cx="18" cy="68" r="4" fill="#FFF4B8" />
        </g>
      );
    case 'fox':
      return (
        <g>
          <path d="M30 50 L24 20 L56 40 Z" fill="#F28A3A" {...S} />
          <path d="M90 50 L96 20 L64 40 Z" fill="#F28A3A" {...S} />
          <path d="M33 43 L31 30 L46 39 Z" fill="#4A2A22" /><path d="M87 43 L89 30 L74 39 Z" fill="#4A2A22" />
          <path d="M60 42 L34 62 L44 96 H76 L86 62 Z" fill="#F28A3A" {...S} />
          <ellipse cx="60" cy="86" rx="20" ry="14" fill="#FFF1D6" />
          <circle cx="45" cy="62" r="5" fill="#4A2A22" /><circle cx="75" cy="62" r="5" fill="#4A2A22" />
          <circle cx="60" cy="80" r="6" fill="#4A2A22" />
          <path d="M60 86 Q60 92 52 92 M60 86 Q60 92 68 92" fill="none" {...S} strokeWidth={3.5} />
        </g>
      );
    case 'box':
      return (
        <g>
          <rect x="20" y="46" width="80" height="54" rx="6" fill="#D9A05A" {...S} />
          <path d="M20 46 L28 34 H92 L100 46 Z" fill="#E8B873" {...S} />
          <path d="M60 34 V100" stroke="#B9803A" strokeWidth={8} />
          <path d="M60 34 C 44 20, 34 26, 44 34 M60 34 C 76 20, 86 26, 76 34" fill="none" stroke="#E05558" strokeWidth={6} strokeLinecap="round" />
        </g>
      );
    case 'hen':
      return (
        <g>
          <path d="M84 48 C 104 40, 108 62, 92 70 C 100 62, 96 54, 84 58 Z" fill="#E05558" {...S} strokeWidth={4} />
          <ellipse cx="56" cy="68" rx="34" ry="30" fill="#FFFDF5" {...S} />
          <ellipse cx="52" cy="74" rx="18" ry="14" fill="#F2E8D8" />
          <path d="M60 38 C 52 28, 60 22, 64 30 C 68 20, 78 24, 72 36 C 78 36, 78 44, 70 44 H62 Z" fill="#E05558" {...S} strokeWidth={4} />
          <circle cx="52" cy="62" r="5" fill="#4A2A22" />
          <path d="M40 72 L24 78 L40 82 Z" fill="#FFB627" {...S} strokeWidth={4} />
          <path d="M48 96 V106 M48 106 L40 110 M48 106 L56 110 M68 94 V104 M68 104 L60 108 M68 104 L76 108" {...S} strokeWidth={4} />
        </g>
      );
    case 'pen':
      return (
        <g>
          <g transform="rotate(-38 60 60)">
            <rect x="26" y="48" width="62" height="22" rx="8" fill="#3E9FE8" {...S} />
            <path d="M88 48 L104 59 L88 70 Z" fill="#FFF1D6" {...S} />
            <path d="M96 56 L104 59 L96 62 Z" fill="#4A2A22" />
            <rect x="20" y="48" width="12" height="22" rx="5" fill="#E05558" {...S} />
            <path d="M30 64 H80" stroke="#FFE066" strokeWidth={4} strokeLinecap="round" />
          </g>
        </g>
      );
    case 'pig':
      return (
        <g>
          <path d="M30 48 L24 24 L52 38 Z" fill="#FFA8C0" {...S} />
          <path d="M90 48 L96 24 L68 38 Z" fill="#FFA8C0" {...S} />
          <ellipse cx="60" cy="66" rx="36" ry="32" fill="#FFA8C0" {...S} />
          <ellipse cx="60" cy="78" rx="17" ry="13" fill="#FF8FB0" {...S} strokeWidth={4} />
          <circle cx="54" cy="78" r="3.2" fill="#4A2A22" /><circle cx="66" cy="78" r="3.2" fill="#4A2A22" />
          <AnimalEyes y={60} r={5.5} />
          <circle cx="36" cy="82" r="6" fill="#FF6A9A" opacity="0.45" /><circle cx="84" cy="82" r="6" fill="#FF6A9A" opacity="0.45" />
        </g>
      );
    case 'wig':
      return (
        <g>
          <path d="M24 56 C 18 28, 46 16, 60 28 C 74 16, 102 28, 96 56 C 106 70, 98 90, 84 88 C 78 100, 60 98, 60 86 C 60 98, 42 100, 36 88 C 22 90, 14 70, 24 56 Z" fill="#8A5A3A" {...S} />
          <path d="M36 48 C 42 34, 56 34, 58 46 M84 48 C 78 34, 64 34, 62 46 M34 70 C 40 82, 50 82, 52 72 M86 70 C 80 82, 70 82, 68 72" fill="none" stroke="#B9805A" strokeWidth={5} strokeLinecap="round" />
          <ellipse cx="44" cy="62" rx="8" ry="5" fill="#FFE066" opacity="0.8" /><ellipse cx="76" cy="62" rx="8" ry="5" fill="#FFE066" opacity="0.8" />
          <rect x="48" y="92" width="24" height="12" rx="5" fill="#D9A05A" {...S} strokeWidth={4} />
        </g>
      );
    case 'dog':
      return (
        <g>
          <ellipse cx="26" cy="56" rx="14" ry="26" fill="#9A6A3A" {...S} transform="rotate(14 26 56)" />
          <ellipse cx="94" cy="56" rx="14" ry="26" fill="#9A6A3A" {...S} transform="rotate(-14 94 56)" />
          <ellipse cx="60" cy="64" rx="34" ry="32" fill="#C98A4A" {...S} />
          <ellipse cx="60" cy="78" rx="18" ry="13" fill="#FFF1D6" />
          <AnimalEyes y={58} r={6} />
          <ellipse cx="60" cy="74" rx="8" ry="6" fill="#4A2A22" />
          <path d="M60 80 V86 M52 90 Q60 98 68 90" fill="none" {...S} strokeWidth={4} />
          <path d="M56 90 Q60 100 64 90 Z" fill="#FF8FB0" {...S} strokeWidth={3} />
        </g>
      );
    case 'log':
      return (
        <g>
          <rect x="14" y="42" width="84" height="40" rx="16" fill="#B9804A" {...S} />
          <ellipse cx="94" cy="62" rx="14" ry="20" fill="#E8B873" {...S} />
          <ellipse cx="94" cy="62" rx="7" ry="11" fill="none" stroke="#B9804A" strokeWidth={4} />
          <path d="M24 52 H66 M20 64 H70" stroke="#8A5A2E" strokeWidth={4} strokeLinecap="round" opacity="0.7" />
          <path d="M46 42 C 44 28, 54 22, 58 32 C 64 24, 72 30, 64 42 Z" fill="#58C46A" {...S} strokeWidth={4} />
        </g>
      );
    case 'frog':
      return (
        <g>
          <circle cx="36" cy="34" r="16" fill="#58C46A" {...S} /><circle cx="84" cy="34" r="16" fill="#58C46A" {...S} />
          <circle cx="36" cy="34" r="8" fill="#FFFDF5" {...S} strokeWidth={3} /><circle cx="84" cy="34" r="8" fill="#FFFDF5" {...S} strokeWidth={3} />
          <circle cx="37" cy="35" r="4" fill="#4A2A22" /><circle cx="85" cy="35" r="4" fill="#4A2A22" />
          <ellipse cx="60" cy="72" rx="40" ry="30" fill="#58C46A" {...S} />
          <ellipse cx="60" cy="78" rx="16" ry="10" fill="#A8E8A0" />
          <path d="M34 78 Q60 104 86 78" fill="none" {...S} strokeWidth={5} />
          <circle cx="40" cy="64" r="6" fill="#FFB0C8" opacity="0.65" /><circle cx="80" cy="64" r="6" fill="#FFB0C8" opacity="0.65" />
        </g>
      );
    case 'map':
      return (
        <g>
          <path d="M18 38 L44 28 L76 40 L102 30 V92 L76 102 L44 90 L18 100 Z" fill="#FFF1C8" {...S} />
          <path d="M44 28 V90 M76 40 V102" {...S} strokeWidth={4} />
          <path d="M28 64 Q44 48 58 68 T90 54" fill="none" stroke="#E05558" strokeWidth={5} strokeDasharray="7 6" strokeLinecap="round" />
          <path d="M84 42 C 94 42, 98 50, 98 56 C 98 66, 84 80, 84 80 C 84 80, 70 66, 70 56 C 70 50, 74 42, 84 42 Z" fill="#E05558" {...S} strokeWidth={4} />
          <circle cx="84" cy="55" r="5" fill="#FFFDF5" />
        </g>
      );
    case 'cap':
      return (
        <g>
          <path d="M26 74 C 26 34, 92 34, 92 74 Z" fill="#3E9FE8" {...S} />
          <path d="M24 72 C 40 64, 76 64, 102 78 L 98 84 C 70 76, 44 76, 26 82 Z" fill="#2A78C8" {...S} />
          <path d="M60 38 V48" {...S} strokeWidth={4} />
          <circle cx="60" cy="36" r="6" fill="#FFE066" {...S} strokeWidth={3.5} />
          <path d="M38 62 Q60 52 82 62" fill="none" stroke="#BFE8FF" strokeWidth={4} opacity="0.7" />
        </g>
      );
    case 'star':
      return (
        <g>
          <path d="M60 16 L73 46 L105 50 L82 72 L88 104 L60 88 L32 104 L38 72 L15 50 L47 46 Z" fill="#FFD447" {...S} stroke="#C98A00" />
          <circle cx="50" cy="58" r="4" fill="#4A2A22" /><circle cx="70" cy="58" r="4" fill="#4A2A22" />
          <path d="M52 70 Q60 78 68 70" fill="none" {...S} strokeWidth={4} />
          <circle cx="42" cy="68" r="5" fill="#FFA0A0" opacity="0.6" /><circle cx="78" cy="68" r="5" fill="#FFA0A0" opacity="0.6" />
        </g>
      );
    case 'car':
      return (
        <g>
          <path d="M14 74 L22 52 C 26 46, 34 44, 42 44 H74 C 82 44, 88 48, 92 56 L100 60 C 106 62, 108 68, 108 74 V82 H12 Z" fill="#E05558" {...S} />
          <path d="M36 50 H56 V64 H28 Z M62 50 H74 C 80 50, 84 54, 86 60 L 86 64 H62 Z" fill="#BFE8FF" {...S} strokeWidth={3.5} />
          <circle cx="34" cy="84" r="12" fill="#4A4A52" {...S} /><circle cx="34" cy="84" r="4" fill="#D8D8E0" />
          <circle cx="86" cy="84" r="12" fill="#4A4A52" {...S} /><circle cx="86" cy="84" r="4" fill="#D8D8E0" />
          <circle cx="102" cy="68" r="4" fill="#FFE066" {...S} strokeWidth={3} />
        </g>
      );
    case 'fish':
      return (
        <g>
          <path d="M34 60 L10 38 V82 Z" fill="#F28A3A" {...S} />
          <path d="M46 40 Q60 22 78 42 Z" fill="#FFB06A" {...S} strokeWidth={4} />
          <ellipse cx="66" cy="60" rx="34" ry="24" fill="#F2A65A" {...S} />
          <path d="M58 58 Q68 70 84 66 M66 46 Q72 60 66 74" fill="none" stroke="#D97A2E" strokeWidth={4} strokeLinecap="round" />
          <circle cx="82" cy="54" r="6" fill="#FFFDF5" {...S} strokeWidth={3} /><circle cx="83" cy="55" r="3" fill="#4A2A22" />
          <circle cx="100" cy="36" r="7" fill="#BFE8FF" {...S} strokeWidth={3} /><circle cx="108" cy="22" r="4" fill="#BFE8FF" {...S} strokeWidth={3} />
        </g>
      );
    case 'dish':
      return (
        <g>
          <ellipse cx="60" cy="64" rx="46" ry="30" fill="#FFFDF5" {...S} />
          <ellipse cx="60" cy="64" rx="34" ry="20" fill="#E8F4FF" {...S} strokeWidth={3.5} />
          <ellipse cx="60" cy="64" rx="22" ry="12" fill="#FFFFFF" stroke="#BFD8F0" strokeWidth={3} />
          <path d="M26 48 Q60 28 94 48" fill="none" stroke="#BFE8FF" strokeWidth={4} opacity="0.8" />
        </g>
      );
    case 'cake':
      return (
        <g>
          <ellipse cx="60" cy="98" rx="44" ry="8" fill="#E8C8A0" opacity="0.6" />
          <rect x="26" y="58" width="68" height="38" rx="8" fill="#FFB0C8" {...S} />
          <path d="M26 66 Q36 78 46 66 Q56 78 66 66 Q76 78 86 66 Q92 74 94 64 V58 H26 Z" fill="#FFF1D6" {...S} strokeWidth={4} />
          <rect x="36" y="42" width="48" height="18" rx="6" fill="#FF8FB0" {...S} />
          <path d="M38 48 Q48 58 58 48 Q68 58 80 48" fill="none" stroke="#FFF1D6" strokeWidth={4} />
          <rect x="58" y="22" width="6" height="20" rx="2" fill="#3E9FE8" {...S} strokeWidth={3} />
          <path d="M61 22 C 60 12, 68 10, 68 16 C 68 20, 64 22, 61 22 Z" fill="#FFD447" {...S} strokeWidth={3} />
          <circle cx="42" cy="80" r="4" fill="#FFE066" /><circle cx="60" cy="84" r="4" fill="#58C46A" /><circle cx="78" cy="80" r="4" fill="#FFE066" />
        </g>
      );
    case 'snake':
      return (
        <g>
          <path d="M16 92 C 16 62, 104 94, 104 68 C 104 44, 56 44, 52 64 C 50 78, 74 80, 82 66" fill="none" stroke="#4A2A22" strokeWidth={19} strokeLinecap="round" />
          <path d="M16 92 C 16 62, 104 94, 104 68 C 104 44, 56 44, 52 64 C 50 78, 74 80, 82 66" fill="none" stroke="#58C46A" strokeWidth={11} strokeLinecap="round" />
          <path d="M88 62 C 82 42, 104 34, 108 50 C 110 60, 98 68, 88 62 Z" fill="#7AD87A" {...S} strokeWidth={4} />
          <circle cx="98" cy="50" r="4" fill="#4A2A22" />
          <path d="M106 56 L116 60 M106 58 L114 66" stroke="#E05558" strokeWidth={3.5} strokeLinecap="round" />
          <circle cx="36" cy="80" r="5" fill="#A8E8A0" /><circle cx="66" cy="66" r="5" fill="#A8E8A0" /><circle cx="86" cy="76" r="5" fill="#A8E8A0" />
        </g>
      );
    case 'tree':
      return (
        <g>
          <rect x="50" y="66" width="20" height="42" rx="6" fill="#B9804A" {...S} />
          <circle cx="60" cy="46" r="30" fill="#2F9E6A" {...S} />
          <circle cx="34" cy="60" r="20" fill="#2F9E6A" {...S} />
          <circle cx="86" cy="60" r="20" fill="#2F9E6A" {...S} />
          <circle cx="48" cy="38" r="12" fill="#58C46A" opacity="0.7" />
          <circle cx="78" cy="54" r="8" fill="#FF8A5A" {...S} strokeWidth={3} />
          <circle cx="38" cy="70" r="7" fill="#FF8A5A" {...S} strokeWidth={3} />
        </g>
      );
    case 'bee':
      return (
        <g>
          <path d="M48 38 C 34 18, 16 28, 28 44 Z" fill="#DFF6FF" {...S} strokeWidth={4} />
          <path d="M68 38 C 82 18, 100 28, 88 44 Z" fill="#DFF6FF" {...S} strokeWidth={4} />
          <ellipse cx="58" cy="64" rx="34" ry="24" fill="#FFD447" {...S} />
          <path d="M42 44 Q36 64 42 84 M58 40 Q54 64 58 88 M74 44 Q70 64 74 84" fill="none" stroke="#4A2A22" strokeWidth={7} />
          <circle cx="86" cy="56" r="4" fill="#4A2A22" />
          <path d="M90 64 Q98 68 90 72" fill="none" {...S} strokeWidth={3.5} />
          <path d="M22 62 H34 M24 70 H34" {...S} strokeWidth={3.5} />
          <path d="M58 40 L54 24 M64 40 L70 24" {...S} strokeWidth={3.5} />
          <circle cx="53" cy="22" r="4" fill="#4A2A22" /><circle cx="71" cy="22" r="4" fill="#4A2A22" />
        </g>
      );
    case 'key':
      return (
        <g>
          <g transform="rotate(-30 60 60)">
            <circle cx="34" cy="60" r="18" fill="#FFD447" {...S} stroke="#C98A00" />
            <circle cx="34" cy="60" r="7" fill="#FFF7E8" {...S} strokeWidth={4} />
            <rect x="50" y="54" width="52" height="12" rx="5" fill="#FFD447" {...S} stroke="#C98A00" />
            <path d="M84 66 V82 H94 V66 M68 66 V78 H76 V66" fill="#FFD447" {...S} stroke="#C98A00" strokeWidth={4} />
            <circle cx="26" cy="52" r="4" fill="#FFF7E8" opacity="0.8" />
          </g>
        </g>
      );
    case 'book':
      return (
        <g>
          <path d="M12 38 C 28 28, 48 30, 60 40 C 72 30, 92 28, 108 38 V90 C 92 82, 72 84, 60 94 C 48 84, 28 82, 12 90 Z" fill="#3FB8A8" {...S} />
          <path d="M20 40 C 32 34, 48 36, 58 44 V84 C 48 78, 34 76, 20 82 Z" fill="#FFFDF5" {...S} strokeWidth={4} />
          <path d="M100 40 C 88 34, 72 36, 62 44 V84 C 72 78, 86 76, 100 82 Z" fill="#FFF8E8" {...S} strokeWidth={4} />
          <path d="M28 52 H48 M28 62 H48 M28 72 H44 M72 52 H92 M72 62 H92 M76 72 H92" stroke="#8A9AA8" strokeWidth={4} strokeLinecap="round" />
        </g>
      );
    case 'sock':
      return (
        <g>
          <path d="M40 20 H78 V62 L90 78 C 98 92, 84 104, 70 100 L42 88 C 30 82, 30 68, 40 60 Z" fill="#E0558F" {...S} />
          <path d="M40 30 H78 M40 40 H78" stroke="#FFF1D6" strokeWidth={7} />
          <path d="M40 62 Q54 72 68 62 M44 74 Q58 82 72 74" fill="none" stroke="#FFD447" strokeWidth={5} strokeLinecap="round" />
          <path d="M66 98 C 78 102, 88 96, 90 84 C 94 96, 82 108, 68 104 Z" fill="#FFB0C8" {...S} strokeWidth={4} />
        </g>
      );
    case 'ship':
      return (
        <g>
          <path d="M12 74 H108 L94 96 H26 Z" fill="#3E6FE0" {...S} />
          <path d="M60 74 V18" {...S} strokeWidth={6} />
          <path d="M64 24 C 88 32, 92 52, 88 68 H64 Z" fill="#FFFDF5" {...S} />
          <path d="M56 38 C 40 44, 36 56, 40 68 H56 Z" fill="#FFB0C8" {...S} />
          <path d="M72 44 C 82 46, 86 52, 86 58" fill="none" stroke="#BFE8FF" strokeWidth={4} strokeLinecap="round" />
          <path d="M16 98 Q26 90 36 98 T56 98 T76 98 T96 98 T110 96" fill="none" stroke="#7AC8F0" strokeWidth={6} strokeLinecap="round" />
        </g>
      );
    case 'apple':
      return (
        <g>
          <path d="M60 38 C 42 20, 14 34, 22 64 C 26 86, 46 102, 60 96 C 74 102, 94 86, 98 64 C 106 34, 78 20, 60 38 Z" fill="#E05558" {...S} />
          <path d="M60 38 C 60 26, 66 18, 74 14" fill="none" {...S} strokeWidth={6} />
          <path d="M68 28 C 80 14, 98 18, 96 30 C 86 36, 74 36, 68 28 Z" fill="#58C46A" {...S} strokeWidth={4} />
          <path d="M38 48 C 34 58, 36 70, 42 78" fill="none" stroke="#FFB0B0" strokeWidth={6} strokeLinecap="round" opacity="0.8" />
        </g>
      );
    case 'banana':
      return (
        <g>
          <path d="M22 36 C 26 78, 64 102, 104 82 C 76 88, 48 68, 42 36 Z" fill="#FFD447" {...S} stroke="#C98A00" />
          <path d="M24 36 L18 26 L34 28 L42 36 Z" fill="#8A6A2E" {...S} strokeWidth={4} />
          <path d="M98 82 L108 78 L104 92 L92 90 Z" fill="#8A6A2E" {...S} strokeWidth={4} />
          <path d="M42 52 C 52 70, 72 82, 90 84" fill="none" stroke="#FFF1A8" strokeWidth={5} strokeLinecap="round" />
        </g>
      );
    case 'bed':
      return (
        <g>
          <rect x="10" y="44" width="14" height="58" rx="5" fill="#B9804A" {...S} />
          <rect x="96" y="58" width="14" height="44" rx="5" fill="#B9804A" {...S} />
          <rect x="20" y="66" width="82" height="22" rx="6" fill="#58A8E8" {...S} />
          <rect x="28" y="54" width="30" height="16" rx="7" fill="#FFFDF5" {...S} strokeWidth={4} />
          <path d="M54 66 H100 V86 H54 Z" fill="#8A74D8" {...S} strokeWidth={4} />
          <path d="M62 70 V82 M74 70 V82 M86 70 V82" stroke="#B3A2F0" strokeWidth={4} strokeLinecap="round" />
          <path d="M22 88 H104" {...S} strokeWidth={7} />
        </g>
      );
    case 'milk':
      return (
        <g>
          <path d="M38 32 L60 16 L82 32 V98 H38 Z" fill="#FFFDF5" {...S} />
          <path d="M38 32 H82" {...S} strokeWidth={5} />
          <path d="M38 46 H82 V72 H38 Z" fill="#6AB8F0" {...S} strokeWidth={4} />
          <path d="M48 59 H72" stroke="#FFFDF5" strokeWidth={5} strokeLinecap="round" />
          <ellipse cx="60" cy="22" rx="12" ry="7" fill="#DFF6FF" {...S} strokeWidth={4} />
          <path d="M46 82 H56" stroke="#BFE8FF" strokeWidth={4} strokeLinecap="round" />
        </g>
      );
    case 'moon':
      return (
        <g>
          <path d="M72 18 C 36 20, 22 52, 40 78 C 52 96, 78 100, 94 84 C 66 86, 46 64, 52 44 C 56 30, 64 24, 72 18 Z" fill="#FFE066" {...S} stroke="#C98A00" />
          <circle cx="48" cy="48" r="5" fill="#F2C840" /><circle cx="40" cy="68" r="4" fill="#F2C840" />
          <path d="M92 26 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3 Z" fill="#FFF1A8" {...S} strokeWidth={2.5} />
          <path d="M102 58 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 Z" fill="#FFF1A8" {...S} strokeWidth={2.5} />
        </g>
      );
    case 'rain':
      return (
        <g>
          <path d="M32 62 C 16 62, 14 40, 30 36 C 32 18, 58 12, 68 28 C 84 20, 102 32, 98 48 C 110 50, 108 66, 94 66 Z" fill="#D8E8F5" {...S} />
          <path d="M34 78 L28 94 M54 78 L48 94 M74 78 L68 94 M92 78 L86 94" stroke="#3E9FE8" strokeWidth={7} strokeLinecap="round" />
          <path d="M22 80 L18 90 M104 78 L100 88" stroke="#7AC8F0" strokeWidth={5} strokeLinecap="round" />
        </g>
      );
    case 'leaf':
      return (
        <g>
          <path d="M22 94 C 14 52, 44 18, 102 16 C 104 68, 74 100, 30 96 Z" fill="#58C46A" {...S} />
          <path d="M22 94 C 46 66, 70 44, 96 24" fill="none" stroke="#2F8E4A" strokeWidth={6} strokeLinecap="round" />
          <path d="M44 74 L42 52 M60 60 L62 40 M74 46 L84 44 M50 68 L70 70 M66 54 L84 56" fill="none" stroke="#2F8E4A" strokeWidth={4} strokeLinecap="round" />
        </g>
      );
    case 'nest':
      return (
        <g>
          <path d="M14 64 C 14 92, 40 104, 60 104 C 80 104, 106 92, 106 64 C 88 74, 32 74, 14 64 Z" fill="#B9804A" {...S} />
          <path d="M20 76 Q40 88 60 82 Q80 88 100 76 M26 90 Q46 98 60 94 Q78 100 94 88 M36 68 L52 72 M68 72 L86 66" fill="none" stroke="#8A5A2E" strokeWidth={4} strokeLinecap="round" />
          <ellipse cx="42" cy="58" rx="12" ry="16" fill="#FFFDF5" {...S} strokeWidth={4} />
          <ellipse cx="62" cy="54" rx="12" ry="16" fill="#FFF1D6" {...S} strokeWidth={4} />
          <ellipse cx="82" cy="58" rx="12" ry="16" fill="#FFFDF5" {...S} strokeWidth={4} />
          <circle cx="56" cy="68" r="4" fill="#FFD447" opacity="0.7" />
        </g>
      );
    case 'hand':
      return (
        <g>
          <path d="M34 98 V56 C 34 48, 44 48, 44 56 V42 C 44 34, 54 34, 54 42 V38 C 54 30, 64 30, 64 38 V42 C 64 34, 74 34, 74 42 V60 L82 48 C 88 42, 96 48, 90 56 L76 84 C 72 94, 64 98, 56 98 Z" fill="#F2C090" {...S} />
          <path d="M44 64 C 48 58, 54 58, 58 64" fill="none" {...S} strokeWidth={4} />
          <path d="M54 72 H68" {...S} strokeWidth={4} />
        </g>
      );
    case 'bell':
      return (
        <g>
          <path d="M60 22 V30" {...S} strokeWidth={7} />
          <path d="M60 30 C 38 30, 32 52, 30 76 L 20 86 H 100 L 90 76 C 88 52, 82 30, 60 30 Z" fill="#FFD447" {...S} stroke="#C98A00" />
          <path d="M34 74 H86" stroke="#C98A00" strokeWidth={5} />
          <path d="M44 48 C 46 40, 52 36, 58 34" fill="none" stroke="#FFF7C8" strokeWidth={5} strokeLinecap="round" />
          <circle cx="60" cy="94" r="9" fill="#C98A00" {...S} strokeWidth={4} />
        </g>
      );
    case 'ball':
      return (
        <g>
          <circle cx="60" cy="60" r="42" fill="#E05558" {...S} />
          <path d="M22 42 Q60 62 98 42 M22 78 Q60 58 98 78" fill="none" stroke="#FFFDF5" strokeWidth={8} />
          <path d="M60 18 V102" stroke="#3E9FE8" strokeWidth={9} />
          <path d="M60 18 V102" stroke="#FFFDF5" strokeWidth={3} opacity="0.7" />
          <circle cx="40" cy="34" r="8" fill="#FFFFFF" opacity="0.45" />
        </g>
      );
    case 'chair':
      return (
        <g>
          <rect x="30" y="14" width="16" height="66" rx="7" fill="#C98A4A" {...S} />
          <rect x="74" y="14" width="16" height="66" rx="7" fill="#C98A4A" {...S} />
          <rect x="30" y="26" width="60" height="12" rx="5" fill="#D9A05A" {...S} strokeWidth={4} />
          <rect x="30" y="48" width="60" height="12" rx="5" fill="#D9A05A" {...S} strokeWidth={4} />
          <rect x="22" y="66" width="76" height="14" rx="6" fill="#E8B873" {...S} />
          <path d="M30 80 V106 M90 80 V106" {...S} strokeWidth={8} />
          <path d="M22 80 H36 M84 80 H98" {...S} strokeWidth={7} />
        </g>
      );
    case 'duck':
      return (
        <g>
          <ellipse cx="56" cy="72" rx="36" ry="24" fill="#FFD447" {...S} stroke="#C98A00" />
          <path d="M78 58 C 88 36, 82 22, 72 24 C 64 26, 62 40, 66 56 Z" fill="#FFD447" {...S} stroke="#C98A00" />
          <circle cx="74" cy="36" r="5" fill="#4A2A22" />
          <path d="M82 42 L100 46 L82 52 Z" fill="#FF9A3D" {...S} strokeWidth={4} />
          <path d="M34 68 C 46 58, 62 62, 66 76 C 54 84, 40 80, 34 68 Z" fill="#FFE98A" {...S} strokeWidth={4} />
          <path d="M28 86 Q56 96 84 84" fill="none" stroke="#C98A00" strokeWidth={4} strokeLinecap="round" />
          <path d="M74 32 C 70 26, 72 20, 78 18" fill="none" {...S} strokeWidth={4} />
        </g>
      );
    case 'shoe':
      return (
        <g>
          <path d="M18 54 L44 54 C 46 42, 56 38, 62 48 L84 66 C 96 68, 104 76, 104 88 H18 C 12 82, 12 62, 18 54 Z" fill="#E05558" {...S} />
          <path d="M14 88 H108 V98 H14 Z" fill="#FFFDF5" {...S} />
          <path d="M44 56 C 50 46, 58 48, 60 56 M48 64 L62 60 M56 72 L68 68" fill="none" {...S} strokeWidth={4} />
          <path d="M36 72 C 48 68, 60 74, 66 84" fill="none" stroke="#FFFDF5" strokeWidth={5} strokeLinecap="round" />
          <path d="M24 72 C 28 68, 32 68, 36 72" fill="none" stroke="#FFB0B0" strokeWidth={4} strokeLinecap="round" />
        </g>
      );
    case 'egg':
      return (
        <g>
          <ellipse cx="60" cy="64" rx="32" ry="42" fill="#FFFDF5" {...S} stroke="#D9C8A8" />
          <path d="M40 58 C 34 70, 38 86, 48 94" fill="none" stroke="#F2E8D8" strokeWidth={7} strokeLinecap="round" />
          <circle cx="68" cy="46" r="5" fill="#FFF6D8" />
          <circle cx="74" cy="78" r="4" fill="#F2E8D8" />
        </g>
      );
    case 'kite':
      return (
        <g>
          <path d="M60 12 L98 46 L60 86 L22 46 Z" fill="#E0558F" {...S} />
          <path d="M60 12 V86 M22 46 H98" {...S} strokeWidth={4} />
          <path d="M22 46 L60 12 L98 46 L60 86 Z" fill="none" stroke="#FFD447" strokeWidth={4} />
          <path d="M60 86 C 48 94, 72 100, 60 108 C 54 112, 66 116, 74 110" fill="none" {...S} strokeWidth={4} />
          <path d="M48 98 L40 94 L44 102 Z M72 106 L80 102 L76 110 Z" fill="#FFD447" {...S} strokeWidth={3} />
        </g>
      );
    case 'pot':
      return (
        <g>
          <ellipse cx="60" cy="58" rx="34" ry="8" fill="#8A8A96" {...S} />
          <path d="M28 58 V82 C 28 96, 40 102, 60 102 C 80 102, 92 96, 92 82 V58 Z" fill="#B8B8C4" {...S} />
          <path d="M20 68 H28 M92 68 H100" {...S} strokeWidth={9} />
          <path d="M44 44 C 38 34, 48 28, 42 18 M64 44 C 58 34, 68 28, 62 18" fill="none" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" opacity="0.9" />
          <circle cx="60" cy="56" r="6" fill="#4A4A52" {...S} strokeWidth={4} />
        </g>
      );
    case 'jam':
      return (
        <g>
          <rect x="32" y="34" width="56" height="66" rx="12" fill="#E05558" {...S} />
          <rect x="28" y="24" width="64" height="14" rx="6" fill="#FFD447" {...S} />
          <rect x="42" y="52" width="36" height="26" rx="6" fill="#FFFDF5" {...S} strokeWidth={4} />
          <circle cx="52" cy="64" r="6" fill="#E05558" /><circle cx="66" cy="68" r="5" fill="#FF8A5A" />
          <path d="M44 84 H72" stroke="#FFB0B0" strokeWidth={4} strokeLinecap="round" />
        </g>
      );
    case 'bag':
      return (
        <g>
          <path d="M26 44 H94 L102 98 H18 Z" fill="#58C9A5" {...S} />
          <path d="M42 44 C 42 20, 78 20, 78 44" fill="none" {...S} strokeWidth={7} />
          <path d="M18 58 H102" stroke="#2F9E7A" strokeWidth={5} />
          <circle cx="60" cy="74" r="12" fill="#FFFDF5" {...S} strokeWidth={4} />
          <path d="M54 74 L58 79 L67 69" fill="none" stroke="#2F9E7A" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
    case 'web':
      return (
        <g>
          {[0, 45, 90, 135].map((d) => (
            <line key={d} x1="60" y1="10" x2="60" y2="110" stroke="#8A9AA8" strokeWidth={4} strokeLinecap="round" transform={`rotate(${d} 60 60)`} />
          ))}
          <path d="M60 26 L78 42 L60 58 L42 42 Z M60 10 L94 38 L94 82 L60 110 L26 82 L26 38 Z" fill="none" stroke="#8A9AA8" strokeWidth={4} strokeLinejoin="round" />
          <path d="M38 60 Q60 74 82 60 M38 86 Q60 98 82 86" fill="none" stroke="#8A9AA8" strokeWidth={4} />
          <ellipse cx="60" cy="76" rx="10" ry="12" fill="#4A4A52" {...S} strokeWidth={3.5} />
          <circle cx="58" cy="72" r="2.5" fill="#FFFDF5" /><circle cx="64" cy="72" r="2.5" fill="#FFFDF5" />
          <path d="M52 82 L42 90 M56 86 L50 96 M64 86 L70 96 M68 82 L78 90" stroke="#4A4A52" strokeWidth={3.5} strokeLinecap="round" />
        </g>
      );
    case 'bird':
      return (
        <g>
          <path d="M86 62 C 106 58, 110 74, 98 80 C 102 72, 96 66, 86 68 Z" fill="#3E9FE8" {...S} strokeWidth={4} />
          <ellipse cx="58" cy="68" rx="34" ry="28" fill="#58A8F0" {...S} />
          <ellipse cx="52" cy="76" rx="18" ry="14" fill="#BFE0FF" />
          <circle cx="46" cy="56" r="6" fill="#FFFDF5" {...S} strokeWidth={3.5} /><circle cx="47" cy="57" r="3" fill="#4A2A22" />
          <path d="M26 62 L12 66 L26 72 Z" fill="#FFB627" {...S} strokeWidth={4} />
          <path d="M54 94 V104 M46 104 H54 M70 94 V104 M62 104 H70" {...S} strokeWidth={4} />
          <path d="M66 40 C 70 48, 76 52, 82 52" fill="none" {...S} strokeWidth={4} />
        </g>
      );
    case 'flower':
      return (
        <g>
          <path d="M60 60 V104" stroke="#2F8E4A" strokeWidth={8} strokeLinecap="round" />
          <path d="M60 86 C 44 82, 36 72, 38 64 C 50 66, 58 74, 60 86 Z" fill="#58C46A" {...S} strokeWidth={4} />
          <path d="M60 92 C 76 88, 86 78, 84 70 C 72 72, 64 80, 60 92 Z" fill="#58C46A" {...S} strokeWidth={4} />
          {[0, 60, 120, 180, 240, 300].map((d) => (
            <ellipse key={d} cx="60" cy="30" rx="10" ry="18" fill="#FF8FB0" {...S} strokeWidth={4} transform={`rotate(${d} 60 50)`} />
          ))}
          <circle cx="60" cy="50" r="14" fill="#FFE066" {...S} stroke="#C98A00" strokeWidth={4} />
        </g>
      );
    case 'house':
      return (
        <g>
          <rect x="24" y="52" width="72" height="48" rx="4" fill="#FFF1D6" {...S} />
          <path d="M14 56 L60 18 L106 56 Z" fill="#E05558" {...S} />
          <rect x="48" y="72" width="24" height="28" rx="3" fill="#B9804A" {...S} strokeWidth={4} />
          <circle cx="67" cy="86" r="2.5" fill="#FFE066" />
          <rect x="32" y="64" width="16" height="16" rx="3" fill="#BFE8FF" {...S} strokeWidth={3.5} />
          <rect x="72" y="64" width="16" height="16" rx="3" fill="#BFE8FF" {...S} strokeWidth={3.5} />
          <path d="M40 64 V80 M32 72 H48 M80 64 V80 M72 72 H88" stroke="#4A2A22" strokeWidth={2.5} />
          <rect x="76" y="24" width="12" height="20" rx="3" fill="#C98A4A" {...S} strokeWidth={4} />
        </g>
      );
    case 'boat':
      return (
        <g>
          <path d="M14 76 H106 L90 98 H30 Z" fill="#E05558" {...S} />
          <path d="M60 76 V22" {...S} strokeWidth={6} />
          <path d="M66 28 C 90 36, 92 56, 88 70 H66 Z" fill="#FFFDF5" {...S} />
          <path d="M54 40 C 38 46, 34 58, 38 70 H54 Z" fill="#FFD447" {...S} />
          <path d="M8 102 Q22 94 36 102 T64 102 T92 102 T112 100" fill="none" stroke="#3E9FE8" strokeWidth={6} strokeLinecap="round" />
        </g>
      );
    case 'drum':
      return (
        <g>
          <rect x="30" y="40" width="60" height="48" rx="10" fill="#E05558" {...S} />
          <ellipse cx="60" cy="40" rx="30" ry="10" fill="#FFF1D6" {...S} />
          <path d="M34 56 L46 70 L60 56 L74 70 L86 56" fill="none" stroke="#FFE066" strokeWidth={5} strokeLinejoin="round" />
          <path d="M34 80 H86" stroke="#FFE066" strokeWidth={5} />
          <path d="M26 92 L22 106 M94 92 L98 106" {...S} strokeWidth={7} />
          <path d="M84 26 L102 12 M96 30 L110 22" {...S} strokeWidth={6} />
          <ellipse cx="84" cy="26" rx="6" ry="5" fill="#FFD447" {...S} strokeWidth={3.5} />
          <ellipse cx="98" cy="28" rx="6" ry="5" fill="#FFD447" {...S} strokeWidth={3.5} />
        </g>
      );
    case 'crab':
      return (
        <g>
          <path d="M28 62 C 18 48, 22 32, 34 28 C 42 26, 46 34, 40 38" fill="none" {...S} strokeWidth={6} />
          <path d="M92 62 C 102 48, 98 32, 86 28 C 78 26, 74 34, 80 38" fill="none" {...S} strokeWidth={6} />
          <path d="M24 26 C 34 14, 48 22, 42 38 C 32 44, 20 38, 24 26 Z" fill="#E05558" {...S} />
          <path d="M96 26 C 86 14, 72 22, 78 38 C 88 44, 100 38, 96 26 Z" fill="#E05558" {...S} />
          <ellipse cx="60" cy="66" rx="34" ry="24" fill="#F26A4A" {...S} />
          <circle cx="48" cy="52" r="7" fill="#FFFDF5" {...S} strokeWidth={3.5} /><circle cx="72" cy="52" r="7" fill="#FFFDF5" {...S} strokeWidth={3.5} />
          <circle cx="48" cy="53" r="3" fill="#4A2A22" /><circle cx="72" cy="53" r="3" fill="#4A2A22" />
          <path d="M50 72 Q60 82 70 72" fill="none" {...S} strokeWidth={4} />
          <path d="M32 86 L22 98 M44 90 L38 104 M56 92 V106 M68 90 L74 104 M80 86 L90 98 M90 78 L102 86" {...S} strokeWidth={5} />
        </g>
      );
    case 'truck':
      return (
        <g>
          <rect x="12" y="46" width="94" height="38" rx="8" fill="#3E9FE8" {...S} />
          <rect x="20" y="54" width="32" height="20" rx="4" fill="#BFE8FF" {...S} strokeWidth={3.5} />
          <rect x="60" y="54" width="28" height="20" rx="4" fill="#FFF1D6" {...S} strokeWidth={3.5} />
          <path d="M92 44 H104 C 108 44, 110 50, 110 56 V84 H92 Z" fill="#FFD447" {...S} />
          <rect x="96" y="50" width="12" height="12" rx="3" fill="#BFE8FF" {...S} strokeWidth={3} />
          <circle cx="36" cy="88" r="12" fill="#4A4A52" {...S} /><circle cx="36" cy="88" r="4" fill="#D8D8E0" />
          <circle cx="92" cy="88" r="12" fill="#4A4A52" {...S} /><circle cx="92" cy="88" r="4" fill="#D8D8E0" />
        </g>
      );
    case 'bread':
      return (
        <g>
          <path d="M18 62 C 10 44, 26 30, 44 34 C 52 24, 76 24, 84 34 C 100 30, 114 46, 102 62 Z" fill="#D9A05A" {...S} />
          <rect x="18" y="62" width="84" height="34" rx="8" fill="#F2C580" {...S} />
          <path d="M32 34 L38 44 M52 30 L58 42 M74 32 L80 44" {...S} strokeWidth={4} />
          <path d="M32 74 H88 M32 86 H80" stroke="#D9A05A" strokeWidth={4} strokeLinecap="round" />
        </g>
      );
    case 'cheese':
      return (
        <g>
          <path d="M16 82 L16 58 L84 26 L106 58 V82 Z" fill="#FFD447" {...S} stroke="#C98A00" />
          <path d="M16 58 L106 58" stroke="#C98A00" strokeWidth={4} />
          <path d="M84 26 L74 58 H106 Z" fill="#FFE98A" opacity="0.8" />
          <ellipse cx="42" cy="70" rx="8" ry="6" fill="#E8B020" {...S} strokeWidth={3.5} />
          <ellipse cx="68" cy="72" rx="6" ry="5" fill="#E8B020" {...S} strokeWidth={3.5} />
          <ellipse cx="86" cy="70" rx="5" ry="4" fill="#E8B020" {...S} strokeWidth={3} />
          <ellipse cx="58" cy="48" rx="6" ry="4.5" fill="#E8B020" {...S} strokeWidth={3} />
          <ellipse cx="34" cy="58" rx="5" ry="4" fill="#E8B020" {...S} strokeWidth={3} />
        </g>
      );
    case 'carrot':
      return (
        <g>
          <path d="M42 40 L54 16 L60 34 L70 14 L72 38 L86 22 L78 44 Z" fill="#58C46A" {...S} strokeWidth={4} />
          <path d="M36 42 H82 C 80 70, 64 96, 54 108 C 44 92, 34 68, 36 42 Z" fill="#F28A3A" {...S} />
          <path d="M46 56 H70 M48 70 H66 M52 84 H62" stroke="#D96A1E" strokeWidth={4} strokeLinecap="round" />
        </g>
      );
    case 'corn':
      return (
        <g>
          <path d="M42 40 C 24 54, 24 86, 42 104 C 36 80, 38 58, 50 44 Z" fill="#58C46A" {...S} />
          <path d="M78 40 C 96 54, 96 86, 78 104 C 84 80, 82 58, 70 44 Z" fill="#58C46A" {...S} />
          <ellipse cx="60" cy="62" rx="22" ry="38" fill="#FFD447" {...S} stroke="#C98A00" />
          <path d="M46 42 Q60 36 74 42 M42 56 H78 M42 70 H78 M46 84 H74 M52 96 Q60 100 68 96" fill="none" stroke="#C98A00" strokeWidth={4} />
          <path d="M54 30 L60 20 L66 30" fill="#58C46A" {...S} strokeWidth={4} />
          {[[50, 50], [62, 50], [55, 63], [68, 63], [48, 76], [61, 76], [56, 88], [68, 88]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="4" fill="#FFE98A" />
          ))}
        </g>
      );
    case 'rabbit':
      return (
        <g>
          <ellipse cx="42" cy="30" rx="11" ry="26" fill="#FFFDF5" {...S} transform="rotate(-12 42 30)" />
          <ellipse cx="78" cy="30" rx="11" ry="26" fill="#FFFDF5" {...S} transform="rotate(12 78 30)" />
          <ellipse cx="42" cy="32" rx="5" ry="16" fill="#FFB0C8" transform="rotate(-12 42 32)" />
          <ellipse cx="78" cy="32" rx="5" ry="16" fill="#FFB0C8" transform="rotate(12 78 32)" />
          <ellipse cx="60" cy="74" rx="34" ry="30" fill="#FFFDF5" {...S} />
          <AnimalEyes y={68} r={6} />
          <path d="M54 78 L66 78 L60 84 Z" fill="#FF8FB0" {...S} strokeWidth={3.5} />
          <path d="M60 84 Q60 92 52 92 M60 84 Q60 92 68 92" fill="none" {...S} strokeWidth={3.5} />
          <rect x="54" y="90" width="6" height="10" rx="2" fill="#FFFDF5" {...S} strokeWidth={3} />
          <rect x="60" y="90" width="6" height="10" rx="2" fill="#FFFDF5" {...S} strokeWidth={3} />
          <circle cx="38" cy="80" r="6" fill="#FFB0C8" opacity="0.6" /><circle cx="82" cy="80" r="6" fill="#FFB0C8" opacity="0.6" />
        </g>
      );
    case 'snail':
      return (
        <g>
          <path d="M14 92 C 14 84, 26 82, 40 84 L 88 84 C 98 84, 100 92, 92 96 H22 C 16 96, 14 94, 14 92 Z" fill="#7AD87A" {...S} />
          <circle cx="66" cy="58" r="32" fill="#FFD447" {...S} stroke="#C98A00" />
          <path d="M66 58 C 66 44, 84 44, 84 58 C 84 74, 58 78, 52 62 C 46 46, 64 34, 76 38" fill="none" stroke="#C98A00" strokeWidth={6} strokeLinecap="round" />
          <path d="M22 84 C 18 72, 20 60, 26 52" fill="none" {...S} strokeWidth={5} />
          <path d="M34 84 C 32 72, 34 62, 38 56" fill="none" {...S} strokeWidth={5} />
          <circle cx="26" cy="50" r="6" fill="#FFFDF5" {...S} strokeWidth={3.5} /><circle cx="38" cy="54" r="6" fill="#FFFDF5" {...S} strokeWidth={3.5} />
          <circle cx="27" cy="51" r="2.5" fill="#4A2A22" /><circle cx="39" cy="55" r="2.5" fill="#4A2A22" />
          <path d="M18 88 Q26 84 32 88" fill="none" {...S} strokeWidth={3.5} />
        </g>
      );
    case 'mouse':
      return (
        <g>
          <circle cx="28" cy="42" r="20" fill="#B8B0A8" {...S} /><circle cx="28" cy="42" r="11" fill="#FFB0C8" />
          <circle cx="92" cy="42" r="20" fill="#B8B0A8" {...S} /><circle cx="92" cy="42" r="11" fill="#FFB0C8" />
          <path d="M88 88 C 110 92, 108 108, 92 106" fill="none" stroke="#FFB0C8" strokeWidth={7} strokeLinecap="round" />
          <ellipse cx="60" cy="72" rx="34" ry="30" fill="#B8B0A8" {...S} />
          <AnimalEyes y={66} r={6} />
          <ellipse cx="60" cy="82" rx="10" ry="7" fill="#FFB0C8" {...S} strokeWidth={3.5} />
          <path d="M24 74 L40 78 M24 86 L40 84 M96 74 L80 78 M96 86 L80 84" {...S} strokeWidth={3} />
          <path d="M57 84 H63" {...S} strokeWidth={3} />
        </g>
      );
    case 'snow':
      return (
        <g>
          {[[26, 24], [94, 22], [96, 52], [22, 76], [100, 84]].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y})`}>
              <path d="M0 -8 V8 M-7 -4 L7 4 M-7 4 L7 -4" stroke="#7AC8F0" strokeWidth={3.5} strokeLinecap="round" />
            </g>
          ))}
          <circle cx="60" cy="46" r="18" fill="#FFFDF5" {...S} stroke="#B8D8E8" />
          <circle cx="60" cy="74" r="26" fill="#FFFDF5" {...S} stroke="#B8D8E8" />
          <ellipse cx="60" cy="102" rx="36" ry="8" fill="#FFFDF5" {...S} stroke="#B8D8E8" />
          <path d="M48 46 L52 30 L68 30 L72 46 Z" fill="#3EB8E8" {...S} strokeWidth={4} />
          <circle cx="53" cy="42" r="3" fill="#4A2A22" /><circle cx="67" cy="42" r="3" fill="#4A2A22" />
          <path d="M58 46 L62 54 L54 54 Z" fill="#F28A3A" {...S} strokeWidth={3} />
          <circle cx="60" cy="68" r="4" fill="#4A2A22" /><circle cx="60" cy="80" r="4" fill="#4A2A22" />
          <path d="M36 70 L52 62 M84 70 L68 62" {...S} strokeWidth={4} />
        </g>
      );
    case 'smile':
      return (
        <g>
          <circle cx="60" cy="60" r="42" fill="#FFE066" {...S} stroke="#C98A00" />
          <circle cx="46" cy="50" r="6" fill="#4A2A22" /><circle cx="74" cy="50" r="6" fill="#4A2A22" />
          <path d="M38 70 Q60 94 82 70" fill="none" {...S} strokeWidth={6} />
          <circle cx="34" cy="64" r="7" fill="#FF9A8A" opacity="0.65" /><circle cx="86" cy="64" r="7" fill="#FF9A8A" opacity="0.65" />
        </g>
      );
    case 'frown':
      return (
        <g>
          <circle cx="60" cy="60" r="42" fill="#BFD8F0" {...S} stroke="#4A78A8" />
          <circle cx="46" cy="52" r="6" fill="#4A2A22" /><circle cx="74" cy="52" r="6" fill="#4A2A22" />
          <path d="M42 84 Q60 64 78 84" fill="none" {...S} strokeWidth={6} />
          <path d="M40 42 L52 46 M80 42 L68 46" {...S} strokeWidth={4} />
          <path d="M52 98 C 50 104, 54 108, 58 108 C 64 108, 64 100, 60 96 C 58 94, 54 94, 52 98 Z" fill="#7AC8F0" {...S} strokeWidth={3} />
        </g>
      );
    case 'balloon':
      return (
        <g>
          <path d="M60 78 C 54 90, 68 98, 60 112" fill="none" {...S} strokeWidth={4} />
          <path d="M60 12 C 84 12, 98 32, 94 54 C 90 72, 72 84, 60 84 C 48 84, 30 72, 26 54 C 22 32, 36 12, 60 12 Z" fill="#E05558" {...S} />
          <path d="M60 84 L52 94 L68 94 Z" fill="#C94045" {...S} strokeWidth={4} />
          <path d="M42 32 C 38 42, 38 54, 44 64" fill="none" stroke="#FFB0B0" strokeWidth={6} strokeLinecap="round" opacity="0.8" />
        </g>
      );
    case 'door':
      return (
        <g>
          <rect x="30" y="14" width="60" height="92" rx="6" fill="#B9804A" {...S} />
          <rect x="38" y="22" width="44" height="30" rx="4" fill="#E0A868" {...S} strokeWidth={4} />
          <rect x="38" y="60" width="44" height="36" rx="4" fill="#E0A868" {...S} strokeWidth={4} />
          <circle cx="78" cy="64" r="5" fill="#FFD447" {...S} strokeWidth={3.5} />
          <rect x="24" y="100" width="72" height="8" rx="4" fill="#8A5A2E" {...S} strokeWidth={4} />
        </g>
      );
    case 'drop':
      return (
        <g>
          <path d="M60 12 C 60 12, 92 52, 92 74 C 92 92, 78 104, 60 104 C 42 104, 28 92, 28 74 C 28 52, 60 12, 60 12 Z" fill="#6AB8F0" {...S} stroke="#2E78B8" />
          <path d="M44 70 C 44 58, 52 48, 58 42" fill="none" stroke="#DFF6FF" strokeWidth={7} strokeLinecap="round" />
          <circle cx="72" cy="82" r="5" fill="#DFF6FF" opacity="0.7" />
        </g>
      );
    case 'fan':
      return (
        <g>
          {[0, 120, 240].map((d) => (
            <path key={d} d="M60 56 C 50 38, 46 20, 60 14 C 74 20, 70 38, 60 56 Z" fill="#6AB8F0" {...S} strokeWidth={4} transform={`rotate(${d} 60 56)`} />
          ))}
          <circle cx="60" cy="56" r="12" fill="#FFF1D6" {...S} />
          <path d="M60 68 V98" {...S} strokeWidth={8} />
          <path d="M38 102 H82" {...S} strokeWidth={8} />
          <path d="M24 40 Q18 56 24 72 M96 40 Q102 56 96 72" fill="none" stroke="#8A9AA8" strokeWidth={4} strokeLinecap="round" />
        </g>
      );
    case 'pan':
      return (
        <g>
          <path d="M78 62 L106 54 C 112 52, 116 60, 110 64 L80 76 Z" fill="#4A4A52" {...S} />
          <ellipse cx="50" cy="68" rx="36" ry="24" fill="#686874" {...S} />
          <ellipse cx="50" cy="68" rx="27" ry="17" fill="#8A8A96" {...S} strokeWidth={4} />
          <ellipse cx="36" cy="56" rx="8" ry="4" fill="#D8D8E0" opacity="0.6" />
          <circle cx="84" cy="49" r="3" fill="#D8D8E0" />
        </g>
      );
    case 'can':
      return (
        <g>
          <rect x="32" y="28" width="56" height="72" rx="8" fill="#B8B8C4" {...S} />
          <ellipse cx="60" cy="28" rx="28" ry="8" fill="#D8D8E0" {...S} />
          <ellipse cx="60" cy="28" rx="18" ry="4" fill="#8A8A96" />
          <rect x="32" y="48" width="56" height="34" fill="#E05558" {...S} strokeWidth={4} />
          <circle cx="60" cy="65" r="11" fill="#FFD447" {...S} strokeWidth={3.5} />
          <path d="M40 92 H80" stroke="#8A8A96" strokeWidth={4} strokeLinecap="round" />
        </g>
      );
    case 'van':
      return (
        <g>
          <path d="M12 80 V46 C 12 42, 16 40, 20 40 H76 C 82 40, 86 42, 90 48 L104 62 C 106 64, 108 68, 108 72 V80 Z" fill="#F28A3A" {...S} />
          <rect x="22" y="48" width="22" height="18" rx="4" fill="#BFE8FF" {...S} strokeWidth={3.5} />
          <rect x="50" y="48" width="22" height="18" rx="4" fill="#BFE8FF" {...S} strokeWidth={3.5} />
          <path d="M80 48 L96 62 H80 Z" fill="#BFE8FF" {...S} strokeWidth={3.5} />
          <circle cx="34" cy="82" r="12" fill="#4A4A52" {...S} /><circle cx="34" cy="82" r="4" fill="#D8D8E0" />
          <circle cx="86" cy="82" r="12" fill="#4A4A52" {...S} /><circle cx="86" cy="82" r="4" fill="#D8D8E0" />
          <circle cx="104" cy="70" r="4" fill="#FFE066" {...S} strokeWidth={3} />
        </g>
      );
    case 'mop':
      return (
        <g>
          <path d="M84 12 L58 68" {...S} strokeWidth={9} />
          <path d="M84 12 L90 6" {...S} strokeWidth={7} />
          <path d="M40 66 H76 L84 96 C 76 104, 68 96, 64 104 C 58 96, 50 104, 44 96 C 38 102, 32 98, 32 92 Z" fill="#B8C0C8" {...S} />
          <path d="M46 72 L42 94 M56 72 L54 96 M66 72 L66 96 M74 72 L78 94" stroke="#8A96A0" strokeWidth={4} strokeLinecap="round" />
          <rect x="38" y="58" width="40" height="14" rx="6" fill="#E05558" {...S} strokeWidth={4} />
        </g>
      );
    case 'top':
      return (
        <g>
          <path d="M60 18 L92 58 C 82 78, 38 78, 28 58 Z" fill="#E05558" {...S} />
          <path d="M28 58 C 34 44, 50 38, 60 38 C 70 38, 86 44, 92 58 Z" fill="#FFD447" {...S} strokeWidth={4} />
          <path d="M38 52 Q60 44 82 52" fill="none" stroke="#3E9FE8" strokeWidth={6} strokeLinecap="round" />
          <rect x="56" y="10" width="8" height="14" rx="3" fill="#8A5A3A" {...S} strokeWidth={4} />
          <path d="M60 76 V90" {...S} strokeWidth={5} />
          <circle cx="60" cy="92" r="6" fill="#8A5A3A" {...S} strokeWidth={4} />
          <path d="M22 72 Q16 66 20 58 M98 72 Q104 66 100 58" fill="none" stroke="#8A9AA8" strokeWidth={4} strokeLinecap="round" />
        </g>
      );
    case 'shop':
      return (
        <g>
          <rect x="22" y="46" width="76" height="54" rx="4" fill="#FFF1D6" {...S} />
          <rect x="26" y="24" width="68" height="12" rx="4" fill="#E05558" {...S} />
          <path d="M26 36 H94 L98 48 H22 Z" fill="#E05558" {...S} />
          <path d="M34 36 V48 M48 36 V48 M62 36 V48 M76 36 V48 M88 36 V48" stroke="#FFFDF5" strokeWidth={6} />
          <rect x="32" y="62" width="24" height="24" rx="3" fill="#BFE8FF" {...S} strokeWidth={4} />
          <rect x="66" y="58" width="22" height="42" rx="3" fill="#B9804A" {...S} strokeWidth={4} />
          <circle cx="83" cy="80" r="3" fill="#FFE066" />
          <path d="M12 100 H108" {...S} strokeWidth={6} />
        </g>
      );
    case 'ring':
      return (
        <g>
          <circle cx="60" cy="70" r="26" fill="none" stroke="#FFD447" strokeWidth={14} />
          <circle cx="60" cy="70" r="26" fill="none" {...S} strokeWidth={4} opacity="0.35" />
          <path d="M42 48 L52 28 H68 L78 48 L60 64 Z" fill="#6AD8F0" {...S} />
          <path d="M52 28 L60 44 L68 28 M42 48 H78 M60 44 V64" fill="none" {...S} strokeWidth={3.5} />
          <path d="M38 74 C 38 62, 44 54, 50 52" fill="none" stroke="#FFF7E8" strokeWidth={5} strokeLinecap="round" opacity="0.8" />
        </g>
      );
    case 'king':
      return (
        <g>
          <path d="M22 86 L16 40 L40 58 L60 26 L80 58 L104 40 L98 86 Z" fill="#FFD447" {...S} stroke="#C98A00" />
          <rect x="22" y="82" width="76" height="16" rx="6" fill="#E8B020" {...S} stroke="#C98A00" />
          <circle cx="22" cy="40" r="7" fill="#FF8FB0" {...S} strokeWidth={4} />
          <circle cx="60" cy="26" r="8" fill="#3E9FE8" {...S} strokeWidth={4} />
          <circle cx="98" cy="40" r="7" fill="#FF8FB0" {...S} strokeWidth={4} />
          <circle cx="44" cy="90" r="5" fill="#E05558" /><circle cx="60" cy="90" r="5" fill="#3E9FE8" /><circle cx="76" cy="90" r="5" fill="#E05558" />
          <path d="M42 68 L60 52 L78 68" fill="none" stroke="#FFF7C8" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
    case 'wing':
      return (
        <g>
          <path d="M18 42 C 34 18, 80 14, 102 32 C 88 40, 86 46, 98 50 C 80 58, 76 64, 86 70 C 66 78, 58 84, 64 92 C 42 88, 26 74, 24 58 C 22 52, 20 48, 18 42 Z" fill="#FFFDF5" {...S} />
          <path d="M40 38 C 58 34, 74 36, 88 40 M36 56 C 52 52, 68 54, 80 58 M42 72 C 52 72, 58 74, 66 80" fill="none" stroke="#B8C8E0" strokeWidth={4} strokeLinecap="round" />
          <path d="M24 42 L32 52 L28 62 L38 68" fill="none" stroke="#8A74D8" strokeWidth={5} strokeLinecap="round" />
        </g>
      );
    case 'pin':
      return (
        <g>
          <path d="M76 44 L44 76" stroke="#8A8A96" strokeWidth={8} strokeLinecap="round" />
          <path d="M76 44 L86 34" stroke="#D8D8E0" strokeWidth={4} strokeLinecap="round" />
          <ellipse cx="48" cy="38" rx="24" ry="18" fill="#E05558" {...S} transform="rotate(-35 48 38)" />
          <ellipse cx="42" cy="32" rx="8" ry="5" fill="#FFB0B0" transform="rotate(-35 42 32)" opacity="0.85" />
          <path d="M32 60 L40 68" stroke="#8A8A96" strokeWidth={6} strokeLinecap="round" />
        </g>
      );
    case 'fin':
      return (
        <g>
          <path d="M24 72 C 30 34, 60 18, 92 28 C 78 44, 76 58, 92 78 C 66 88, 40 86, 24 72 Z" fill="#3FB8C8" {...S} />
          <path d="M38 68 C 46 48, 62 38, 78 36 M44 74 C 54 58, 66 50, 80 48 M52 78 C 60 68, 68 62, 80 60" fill="none" stroke="#8AE0E8" strokeWidth={4} strokeLinecap="round" />
          <circle cx="40" cy="74" r="6" fill="#BFE8FF" opacity="0.8" />
          <circle cx="98" cy="58" r="7" fill="#BFE8FF" {...S} strokeWidth={3} />
          <circle cx="106" cy="42" r="4" fill="#BFE8FF" {...S} strokeWidth={3} />
        </g>
      );
    case 'bin':
      return (
        <g>
          <path d="M28 40 H92 L86 102 H34 Z" fill="#58C46A" {...S} />
          <rect x="22" y="28" width="76" height="14" rx="6" fill="#3E9E52" {...S} />
          <rect x="50" y="18" width="20" height="12" rx="4" fill="#3E9E52" {...S} />
          <path d="M44 54 L46 88 M60 54 V88 M76 54 L74 88" stroke="#2F7A3E" strokeWidth={5} strokeLinecap="round" />
          <path d="M40 48 H80" stroke="#A8E8A0" strokeWidth={4} strokeLinecap="round" opacity="0.7" />
        </g>
      );
    case 'red':
      return (
        <g>
          <path d="M20 64 C 16 44, 34 34, 48 42 C 58 26, 86 28, 92 46 C 108 46, 112 68, 98 76 C 102 92, 82 102, 68 94 C 54 104, 32 96, 32 82 C 18 82, 14 72, 20 64 Z" fill="#E05558" {...S} />
          <path d="M44 56 C 50 48, 60 46, 68 48" fill="none" stroke="#FFB0B0" strokeWidth={6} strokeLinecap="round" />
          <circle cx="86" cy="68" r="6" fill="#FFB0B0" opacity="0.7" />
        </g>
      );
    case 'ten':
      return (
        <g>
          {[0, 1, 2, 3, 4].map((i) => (
            <circle key={`a${i}`} cx={22 + i * 19} cy={44} r="9" fill="#E05558" {...S} strokeWidth={4} />
          ))}
          {[0, 1, 2, 3, 4].map((i) => (
            <circle key={`b${i}`} cx={22 + i * 19} cy={76} r="9" fill="#3E9FE8" {...S} strokeWidth={4} />
          ))}
        </g>
      );
    case 'lake':
      return (
        <g>
          <path d="M8 70 C 26 50, 44 48, 60 56 C 78 44, 98 48, 112 66 C 114 86, 96 98, 60 98 C 24 98, 6 88, 8 70 Z" fill="#6AB8F0" {...S} />
          <path d="M22 72 Q32 64 42 72 M54 82 Q66 72 78 82 M84 68 Q92 62 100 68 M40 88 Q48 82 56 88" fill="none" stroke="#DFF6FF" strokeWidth={5} strokeLinecap="round" />
          <path d="M8 60 C 22 46, 40 44, 54 52 L48 58 C 36 52, 22 54, 12 66 Z" fill="#58C46A" {...S} strokeWidth={4} />
          <path d="M74 50 L78 32 L88 36 L84 52 Z" fill="#58C46A" {...S} strokeWidth={4} />
          <circle cx="78" cy="30" r="5" fill="#FFB0C8" {...S} strokeWidth={3} />
        </g>
      );
    case 'three':
      return (
        <g>
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${18 + i * 32} ${28 + (i === 1 ? -4 : 6)})`}>
              <path d="M12 2 L15 9 L23 10 L17 15 L19 23 L12 19 L5 23 L7 15 L1 10 L9 9 Z" fill={['#FFD447', '#FF8FB0', '#58C46A'][i]} {...S} strokeWidth={3.5} />
            </g>
          ))}
          <circle cx="60" cy="80" r="22" fill="#FFFDF5" {...S} stroke="#C98A00" />
          <text x="60" y="82" textAnchor="middle" dominantBaseline="central" fontFamily="'Fredoka', system-ui, sans-serif" fontWeight="800" fontSize="30" fill="#4A2A22">3</text>
        </g>
      );
    case 'stop':
      return (
        <g>
          <path d="M40 16 H80 L104 40 V80 L80 104 H40 L16 80 V40 Z" fill="#E05558" {...S} />
          <path d="M46 22 H74 L98 46 V74 L74 98 H46 L22 74 V46 Z" fill="none" stroke="#FFFDF5" strokeWidth={4} />
          <path d="M40 48 H80 M60 48 V82 M38 68 H82" fill="none" stroke="#FFFDF5" strokeWidth={10} strokeLinecap="round" />
        </g>
      );
    default:
      return <circle cx="60" cy="60" r="34" fill="#FFE066" {...S} />;
  }
}

export function ReadingPicture({ id, size = 120, className = '' }: { id: PicId; size?: number; className?: string }) {
  return (
    <span className={`r12-pic ${className}`} style={{ width: size, height: size }} role="img" aria-label={LABELS[id] ?? id}>
      <svg viewBox="0 0 120 120" width={size} height={size} aria-hidden="true" focusable="false">
        <rect x="4" y="4" width="112" height="112" rx="26" fill="#FFF7E6" stroke="#F0D9B5" strokeWidth="3" />
        <PictureArt id={id} />
      </svg>
    </span>
  );
}
