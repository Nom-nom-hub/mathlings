import { Bird, Cloud, Flower, Sun, ScenePolish } from './parts';

/** World 1: sunny Candy Cove planet (round 1 look). */
export function CandyScene({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="candy-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFE7A0" />
          <stop offset="0.45" stopColor="#FFD08A" />
          <stop offset="1" stopColor="#FFB48C" />
        </linearGradient>
        <linearGradient id="candy-hill-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#A8EBC4" />
          <stop offset="1" stopColor="#6FD6A8" />
        </linearGradient>
        <linearGradient id="candy-hill-mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6FD6A8" />
          <stop offset="1" stopColor="#45BF95" />
        </linearGradient>
        <linearGradient id="candy-grass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4CC79C" />
          <stop offset="1" stopColor="#2FA982" />
        </linearGradient>
      </defs>

      <rect width="1440" height="900" fill="url(#candy-sky)" />

      <Sun x={800} y={168} r={80} />

      <Cloud x={560} y={120} scale={1} />
      <Cloud x={1010} y={300} scale={0.82} />
      <Cloud x={250} y={230} scale={0.72} opacity={0.8} />
      <Cloud x={1240} y={140} scale={0.66} opacity={0.8} />

      <Bird x={636} y={232} />
      <Bird x={912} y={96} scale={0.8} />

      <path d="M0 560 C 180 430, 380 450, 560 520 C 720 580, 900 440, 1080 490 C 1240 534, 1340 500, 1440 470 L1440 900 L0 900 Z" fill="url(#candy-hill-far)" />
      <path d="M0 690 C 200 590, 420 620, 640 660 C 860 700, 1020 600, 1240 640 C 1340 658, 1400 670, 1440 660 L1440 900 L0 900 Z" fill="url(#candy-hill-mid)" />
      <path d="M0 800 C 260 720, 460 760, 720 790 C 980 820, 1180 750, 1440 790 L1440 900 L0 900 Z" fill="url(#candy-grass)" />

      {/* candy swirl lollipops */}
      <g>
        <line x1="108" y1="588" x2="108" y2="760" stroke="#F2C14E" strokeWidth="12" strokeLinecap="round" />
        <circle cx="108" cy="548" r="64" fill="#FF8FB0" stroke="#E0557F" strokeWidth="7" />
        <path d="M108 506 A42 42 0 1 1 74 568 A30 30 0 1 0 110 528 A18 18 0 1 0 96 552" fill="none" stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" />
      </g>
      <g>
        <line x1="1338" y1="590" x2="1338" y2="770" stroke="#F2C14E" strokeWidth="12" strokeLinecap="round" />
        <circle cx="1338" cy="548" r="66" fill="#7ADDBD" stroke="#2FA982" strokeWidth="7" />
        <path d="M1338 504 A44 44 0 1 1 1302 570 A31 31 0 1 0 1340 528 A19 19 0 1 0 1325 554" fill="none" stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" />
      </g>

      {/* gumdrop bushes */}
      <g>
        <ellipse cx="390" cy="812" rx="96" ry="54" fill="#FF9B7B" stroke="#E0623F" strokeWidth="6" />
        <ellipse cx="470" cy="836" rx="70" ry="42" fill="#FFC83D" stroke="#D99500" strokeWidth="6" />
        <g fill="#FFFFFF" opacity="0.65">
          <circle cx="360" cy="792" r="5" />
          <circle cx="396" cy="778" r="4" />
          <circle cx="424" cy="800" r="5" />
          <circle cx="380" cy="814" r="4" />
          <circle cx="458" cy="824" r="4" />
          <circle cx="490" cy="834" r="4" />
          <circle cx="474" cy="812" r="4" />
        </g>
      </g>
      <g>
        <ellipse cx="1030" cy="826" rx="84" ry="46" fill="#FFB0C8" stroke="#E0557F" strokeWidth="6" />
        <ellipse cx="1108" cy="846" rx="58" ry="34" fill="#FF9B7B" stroke="#E0623F" strokeWidth="6" />
        <g fill="#FFFFFF" opacity="0.65">
          <circle cx="1004" cy="812" r="4" />
          <circle cx="1036" cy="802" r="4" />
          <circle cx="1062" cy="820" r="4" />
          <circle cx="1020" cy="832" r="4" />
          <circle cx="1104" cy="836" r="4" />
          <circle cx="1126" cy="850" r="4" />
        </g>
      </g>

      <Flower x={206} y={846} petal="#FFFFFF" center="#FFB627" />
      <Flower x={668} y={840} petal="#FFE066" center="#FF7A59" />
      <Flower x={902} y={848} petal="#FFFFFF" center="#E8508A" />
      <Flower x={1216} y={852} petal="#FFE066" center="#FF7A59" />
      <Flower x={560} y={862} petal="#FFB0C8" center="#FFFFFF" />
      <ScenePolish theme="candy" />
    </svg>
  );
}
