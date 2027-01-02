import type { WornOutfits } from '../game/home';

/**
 * Round 41: Pip's clothes, drawn on the Mathling SVG.
 * One piece can show in each slot at the same time: head, face, top,
 * bottoms, shoes and extra. All shapes use the same chunky outline style.
 */

export type ClothGeom = {
  rx: number;
  ry: number;
  cy: number;
  top: number;
  s: number;
};

function star(cx: number, cy: number, outer: number, inner: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    pts.push(`${(cx + Math.cos(a) * r).toFixed(2)} ${(cy + Math.sin(a) * r).toFixed(2)}`);
  }
  return `M${pts.join(' L')} Z`;
}

/** Shapes that sit behind Pip: cape, wings and backpack. */
export function BackClothes({ wear, rx, ry, cy, top }: { wear: WornOutfits } & ClothGeom) {
  return (
    <>
      {wear.extra === 'star-cape' && (
        <g className="mathling__outfit mathling__outfit--star-cape">
          <path
            d={`M${130 - rx + 8} ${top + 34} Q${130 - rx - 34} ${cy + 8} ${130 - rx - 40} ${cy + ry + 18} Q130 ${cy + ry + 34} ${130 + rx + 40} ${cy + ry + 18} Q${130 + rx + 34} ${cy + 8} ${130 + rx - 8} ${top + 34} Z`}
            fill="#6C63D9"
            stroke="#41379B"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path d={`M${130 - rx - 18} ${cy + ry + 6} Q${130 - rx - 10} ${cy + 18} ${130 - rx - 2} ${top + 48}`} stroke="#8F87F0" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d={`M${130 + rx + 18} ${cy + ry + 6} Q${130 + rx + 10} ${cy + 18} ${130 + rx + 2} ${top + 48}`} stroke="#8F87F0" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d={star(130 - rx - 24, cy + ry + 2, 10, 4.5)} fill="#FFD45C" stroke="#D9952B" strokeWidth="2" />
          <path d={star(130 + rx + 24, cy + ry + 2, 10, 4.5)} fill="#FFD45C" stroke="#D9952B" strokeWidth="2" />
          <path d={star(130 - rx - 28, cy + 6, 6, 2.8)} fill="#FFF3B8" />
          <path d={star(130 + rx + 28, cy + 6, 6, 2.8)} fill="#FFF3B8" />
        </g>
      )}

      {wear.extra === 'fairy-wings' && (
        <g className="mathling__outfit mathling__outfit--fairy-wings">
          {[-1, 1].map((side) => (
            <g key={side} transform={`translate(${130 + side * (rx - 8)} ${cy - 10}) scale(${side} 1)`}>
              <path d="M0 0 C -26 -48, -74 -56, -70 -16 C -68 10, -32 14, -2 6 Z" fill="#CDEFFF" fillOpacity="0.85" stroke="#7AB8E8" strokeWidth="4" strokeLinejoin="round" />
              <path d="M-4 12 C -24 20, -58 34, -44 52 C -30 66, -10 40, -2 20 Z" fill="#FFE0F0" fillOpacity="0.9" stroke="#E89AC0" strokeWidth="4" strokeLinejoin="round" />
              <path d="M-14 -4 Q-38 -26 -56 -22 M-12 18 Q-28 30 -38 38" stroke="#7AB8E8" strokeWidth="3" fill="none" strokeLinecap="round" />
              <circle cx="-30" cy="-8" r="4" fill="#FFFFFF" />
              <circle cx="-24" cy="36" r="3" fill="#FFFFFF" />
            </g>
          ))}
        </g>
      )}

      {wear.extra === 'explorer-pack' && (
        <g className="mathling__outfit mathling__outfit--explorer-pack">
          <rect x={130 + rx - 30} y={cy - 22} width="52" height="64" rx="16" fill="#C97A4A" stroke="#8A4A22" strokeWidth="4" />
          <rect x={130 + rx - 18} y={cy - 6} width="30" height="22" rx="8" fill="#FFD45C" stroke="#8A4A22" strokeWidth="3.5" />
          <path d={`M${130 + rx - 26} ${cy + 16} Q${130 + rx + 2} ${cy + 28} ${130 + rx + 22} ${cy + 14}`} stroke="#8A4A22" strokeWidth="3" fill="none" />
          <path d="M130 140 Q136 152 130 164" stroke="#FFE3BE" strokeWidth="6" fill="none" strokeLinecap="round" />
        </g>
      )}
    </>
  );
}

/** Shoes on the feet. */
export function ShoeClothes({ wear, ry, cy }: { wear: WornOutfits } & ClothGeom) {
  const fy = cy + ry - 6;
  if (wear.shoes === 'red-boots') {
    return (
      <g className="mathling__outfit mathling__outfit--red-boots">
        {[-30, 30].map((dx) => (
          <g key={dx}>
            <path d={`M${130 + dx - 24} ${fy - 14} H${130 + dx + 24} V${fy + 4} Q${130 + dx + 24} ${fy + 14} ${130 + dx} ${fy + 14} Q${130 + dx - 24} ${fy + 14} ${130 + dx - 24} ${fy + 4} Z`} fill="#E85A5A" stroke="#A83232" strokeWidth="4.5" strokeLinejoin="round" />
            <path d={`M${130 + dx - 22} ${fy - 8} H${130 + dx + 22}`} stroke="#FFD0C0" strokeWidth="4" strokeLinecap="round" />
            <path d={`M${130 + dx - 18} ${fy + 10} H${130 + dx + 18}`} stroke="#7A2424" strokeWidth="4" strokeLinecap="round" />
          </g>
        ))}
      </g>
    );
  }
  if (wear.shoes === 'sunny-sneakers') {
    return (
      <g className="mathling__outfit mathling__outfit--sunny-sneakers">
        {[-30, 30].map((dx) => (
          <g key={dx}>
            <ellipse cx={130 + dx} cy={fy + 1} rx="25" ry="14" fill="#FFD45C" stroke="#D9952B" strokeWidth="4.5" />
            <path d={`M${130 + dx - 22} ${fy + 7} Q${130 + dx} ${fy + 16} ${130 + dx + 22} ${fy + 7}`} stroke="#FFFFFF" strokeWidth="5" fill="none" strokeLinecap="round" />
            <path d={`M${130 + dx - 8} ${fy - 8} l8 6 M${130 + dx + 2} ${fy - 8} l8 6`} stroke="#D96B3B" strokeWidth="3.5" strokeLinecap="round" />
          </g>
        ))}
      </g>
    );
  }
  if (wear.shoes === 'bunny-slippers') {
    return (
      <g className="mathling__outfit mathling__outfit--bunny-slippers">
        {[-30, 30].map((dx) => (
          <g key={dx}>
            <ellipse cx={130 + dx - 6} cy={fy - 16} rx="7" ry="14" fill="#FFB7C8" stroke="#C9557A" strokeWidth="3.5" transform={`rotate(-18 ${130 + dx - 6} ${fy - 16})`} />
            <ellipse cx={130 + dx + 8} cy={fy - 16} rx="7" ry="14" fill="#FFB7C8" stroke="#C9557A" strokeWidth="3.5" transform={`rotate(14 ${130 + dx + 8} ${fy - 16})`} />
            <ellipse cx={130 + dx} cy={fy + 1} rx="25" ry="14" fill="#FFD6E0" stroke="#C9557A" strokeWidth="4.5" />
            <circle cx={130 + dx - 9} cy={fy - 2} r="3" fill="#4A2A22" />
            <circle cx={130 + dx + 9} cy={fy - 2} r="3" fill="#4A2A22" />
            <path d={`M${130 + dx - 5} ${fy + 4} Q${130 + dx} ${fy + 8} ${130 + dx + 5} ${fy + 4}`} stroke="#C9557A" strokeWidth="2.8" fill="none" strokeLinecap="round" />
          </g>
        ))}
      </g>
    );
  }
  return null;
}

/** Bottoms around the lower body. */
export function BottomClothes({ wear, rx, ry, cy }: { wear: WornOutfits } & ClothGeom) {
  const y0 = cy + 18;
  const y1 = cy + ry - 4;
  if (wear.bottoms === 'denim-shorts') {
    return (
      <g className="mathling__outfit mathling__outfit--denim-shorts">
        <path d={`M${130 - rx + 16} ${y0} Q130 ${y0 + 10} ${130 + rx - 16} ${y0} L${130 + rx - 12} ${y1} Q${130 + rx - 26} ${y1 + 12} ${130 + 18} ${y1 - 2} L130 ${y1 - 12} L${130 - 18} ${y1 - 2} Q${130 - rx + 26} ${y1 + 12} ${130 - rx + 12} ${y1} Z`} fill="#5C8ED6" stroke="#345A9C" strokeWidth="4" strokeLinejoin="round" />
        <path d={`M${130 - rx + 22} ${y0 + 8} Q130 ${y0 + 18} ${130 + rx - 22} ${y0 + 8}`} stroke="#FFE066" strokeWidth="4" fill="none" strokeLinecap="round" />
        <circle cx="130" cy={y0 + 12} r="5" fill="#FFE066" stroke="#345A9C" strokeWidth="2.5" />
      </g>
    );
  }
  if (wear.bottoms === 'rainbow-skirt') {
    return (
      <g className="mathling__outfit mathling__outfit--rainbow-skirt">
        <path d={`M${130 - rx + 18} ${y0} Q130 ${y0 + 8} ${130 + rx - 18} ${y0} L${130 + rx + 6} ${y1 + 6} Q130 ${y1 + 22} ${130 - rx - 6} ${y1 + 6} Z`} fill="#FF8FB0" stroke="#C9557A" strokeWidth="4" strokeLinejoin="round" />
        <path d={`M${130 - rx + 6} ${y0 + 14} Q130 ${y0 + 22} ${130 + rx - 6} ${y0 + 14}`} stroke="#FFD45C" strokeWidth="8" fill="none" />
        <path d={`M${130 - rx - 2} ${y0 + 28} Q130 ${y0 + 36} ${130 + rx + 2} ${y0 + 28}`} stroke="#7ADDBD" strokeWidth="8" fill="none" />
        <path d={`M${130 - rx + 20} ${y0 + 4} Q130 ${y0 + 12} ${130 + rx - 20} ${y0 + 4}`} stroke="#FFFFFF" strokeWidth="3" fill="none" opacity="0.7" />
      </g>
    );
  }
  if (wear.bottoms === 'star-trousers') {
    return (
      <g className="mathling__outfit mathling__outfit--star-trousers">
        <path d={`M${130 - rx + 14} ${y0} Q130 ${y0 + 10} ${130 + rx - 14} ${y0} L${130 + rx - 18} ${y1 + 6} Q${130 + rx - 40} ${y1 + 14} ${130 + 14} ${y1 + 2} L130 ${y1 - 10} L${130 - 14} ${y1 + 2} Q${130 - rx + 40} ${y1 + 14} ${130 - rx + 18} ${y1 + 6} Z`} fill="#4A4E9C" stroke="#2C2E6E" strokeWidth="4" strokeLinejoin="round" />
        <path d={star(130 - 26, y0 + 22, 7, 3.1)} fill="#FFD45C" />
        <path d={star(130 + 24, y0 + 28, 6, 2.7)} fill="#FFD45C" />
        <path d={star(130 + 2, y0 + 12, 5, 2.2)} fill="#FFF3B8" />
        <path d={`M${130 - rx + 20} ${y0 + 8} Q130 ${y0 + 16} ${130 + rx - 20} ${y0 + 8}`} stroke="#8F93E0" strokeWidth="4" fill="none" strokeLinecap="round" />
      </g>
    );
  }
  return null;
}

/** Tops over the body. */
export function TopClothes({ wear, rx, ry, cy, top }: { wear: WornOutfits } & ClothGeom) {
  if (wear.top === 'scarf') {
    return (
      <g className="mathling__outfit mathling__outfit--scarf">
        <path
          d={`M${130 - rx + 4} ${cy + ry - 34} Q130 ${cy + ry - 22} ${130 + rx - 4} ${cy + ry - 34} L${130 + rx - 2} ${cy + ry - 14} Q130 ${cy + ry - 2} ${130 - rx + 2} ${cy + ry - 14} Z`}
          fill="#7ADDBD"
          stroke="#2E9A7C"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path d={`M${130 - rx + 8} ${cy + ry - 27} Q130 ${cy + ry - 16} ${130 + rx - 8} ${cy + ry - 27}`} stroke="#FFF3D6" strokeWidth="4" fill="none" opacity="0.85" />
        <path
          d={`M${130 + rx - 18} ${cy + ry - 22} Q${130 + rx + 4} ${cy + ry - 10} ${130 + rx + 10} ${cy + ry + 10} L${130 + rx - 2} ${cy + ry + 14} Q${130 + rx - 8} ${cy + ry - 2} ${130 + rx - 24} ${cy + ry - 10} Z`}
          fill="#7ADDBD"
          stroke="#2E9A7C"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path d={`M${130 + rx + 4} ${cy + ry + 10} l-2 8 M${130 + rx + 10} ${cy + ry + 8} l0 8`} stroke="#2E9A7C" strokeWidth="3" strokeLinecap="round" />
      </g>
    );
  }
  const yTop = top + ry - 8;
  const yBot = cy + ry - 12;
  if (wear.top === 'striped-tee') {
    return (
      <g className="mathling__outfit mathling__outfit--striped-tee">
        <path d={`M${130 - rx + 12} ${yTop} Q130 ${yTop + 12} ${130 + rx - 12} ${yTop} L${130 + rx - 18} ${yBot} Q130 ${yBot + 14} ${130 - rx + 18} ${yBot} Z`} fill="#FF8FB0" stroke="#C9557A" strokeWidth="4" strokeLinejoin="round" />
        <path d={`M${130 - rx + 14} ${yTop + 18} Q130 ${yTop + 28} ${130 + rx - 14} ${yTop + 18}`} stroke="#FFFFFF" strokeWidth="6" fill="none" />
        <path d={`M${130 - rx + 16} ${yTop + 34} Q130 ${yTop + 44} ${130 + rx - 16} ${yTop + 34}`} stroke="#FFFFFF" strokeWidth="6" fill="none" />
        <path d={`M${130 - rx + 18} ${yTop + 50} Q130 ${yTop + 60} ${130 + rx - 18} ${yTop + 50}`} stroke="#FFFFFF" strokeWidth="6" fill="none" />
        <path d={`M${130 - rx + 14} ${yTop + 2} Q130 ${yTop + 14} ${130 + rx - 14} ${yTop + 2}`} stroke="#FFE066" strokeWidth="5" fill="none" strokeLinecap="round" />
      </g>
    );
  }
  if (wear.top === 'painter-overalls') {
    return (
      <g className="mathling__outfit mathling__outfit--painter-overalls">
        <path d={`M${130 - 26} ${cy - 22} L${130 - 20} ${yTop + 4} M${130 + 26} ${cy - 22} L${130 + 20} ${yTop + 4}`} stroke="#345A9C" strokeWidth="7" fill="none" strokeLinecap="round" />
        <path d={`M${130 - 34} ${yTop + 2} H${130 + 34} V${yBot} Q130 ${yBot + 16} ${130 - 34} ${yBot} Z`} fill="#6C9BE0" stroke="#345A9C" strokeWidth="4" strokeLinejoin="round" />
        <path d={`M${130 - 34} ${yTop + 2} Q130 ${yTop + 12} ${130 + 34} ${yTop + 2}`} stroke="#345A9C" strokeWidth="4" fill="none" />
        <rect x={130 - 14} y={cy + 2} width="28" height="20" rx="5" fill="#FFE9B8" stroke="#345A9C" strokeWidth="3" />
        <circle cx={130 - 16} cy={yTop + 8} r="4.5" fill="#FFD45C" stroke="#345A9C" strokeWidth="2.5" />
        <circle cx={130 + 16} cy={yTop + 8} r="4.5" fill="#FFD45C" stroke="#345A9C" strokeWidth="2.5" />
        <path d={`M${130 - 6} ${cy + 10} l4 -4 4 3`} stroke="#FF7C8D" strokeWidth="3" fill="none" strokeLinecap="round" />
      </g>
    );
  }
  if (wear.top === 'cozy-hoodie') {
    return (
      <g className="mathling__outfit mathling__outfit--cozy-hoodie">
        <path d={`M${130 - rx + 10} ${yTop + 2} Q130 ${yTop + 16} ${130 + rx - 10} ${yTop + 2} L${130 + rx - 16} ${yBot + 2} Q130 ${yBot + 18} ${130 - rx + 16} ${yBot + 2} Z`} fill="#FF9B6A" stroke="#B95A36" strokeWidth="4" strokeLinejoin="round" />
        <path d={`M${130 - rx + 22} ${yTop + 12} Q130 ${yTop + 30} ${130 + rx - 22} ${yTop + 12}`} stroke="#FFD0A8" strokeWidth="6" fill="none" strokeLinecap="round" />
        <path d={`M${130 - 24} ${yBot - 4} Q130 ${yBot - 14} ${130 + 24} ${yBot - 4} L${130 + 20} ${yBot + 8} Q130 ${yBot + 2} ${130 - 20} ${yBot + 8} Z`} fill="#FFD0A8" stroke="#B95A36" strokeWidth="3" strokeLinejoin="round" />
        <path d={`M${130 - 10} ${yTop + 12} V${yTop + 28} M${130 + 10} ${yTop + 12} V${yTop + 28}`} stroke="#FFF3D6" strokeWidth="3.5" strokeLinecap="round" />
      </g>
    );
  }
  if (wear.top === 'raincoat') {
    return (
      <g className="mathling__outfit mathling__outfit--raincoat">
        <path d={`M${130 - rx + 8} ${yTop} Q130 ${yTop + 14} ${130 + rx - 8} ${yTop} L${130 + rx - 6} ${yBot + 10} Q130 ${yBot + 22} ${130 - rx + 6} ${yBot + 10} Z`} fill="#FFE066" stroke="#C99A1E" strokeWidth="4" strokeLinejoin="round" />
        <path d={`M${130 - rx + 14} ${yTop + 8} Q${130 - 20} ${yTop + 26} 130 ${yTop + 12} Q${130 + 20} ${yTop + 26} ${130 + rx - 14} ${yTop + 8}`} fill="#FFF3B8" stroke="#C99A1E" strokeWidth="3.5" strokeLinejoin="round" />
        <path d={`M130 ${yTop + 14} V${yBot + 14}`} stroke="#C99A1E" strokeWidth="3.5" />
        <circle cx="130" cy={yTop + 30} r="4.5" fill="#FF9B6A" stroke="#C99A1E" strokeWidth="2.5" />
        <circle cx="130" cy={yTop + 48} r="4.5" fill="#FF9B6A" stroke="#C99A1E" strokeWidth="2.5" />
        <path d={`M${130 - rx + 24} ${yBot - 2} q10 8 20 0`} stroke="#C99A1E" strokeWidth="3" fill="none" />
        <path d={`M${130 + rx - 44} ${yBot - 2} q10 8 20 0`} stroke="#C99A1E" strokeWidth="3" fill="none" />
      </g>
    );
  }
  return null;
}

/** Glasses and masks over the eyes. */
export function FaceClothes({ wear, rx, cy }: { wear: WornOutfits } & ClothGeom) {
  const ey = cy - 8;
  if (wear.face === 'round-glasses') {
    return (
      <g className="mathling__outfit mathling__outfit--round-glasses">
        <circle cx={130 - 27} cy={ey} r="19" fill="#FFFFFF" fillOpacity="0.18" stroke="#5C3A22" strokeWidth="4.5" />
        <circle cx={130 + 27} cy={ey} r="19" fill="#FFFFFF" fillOpacity="0.18" stroke="#5C3A22" strokeWidth="4.5" />
        <path d={`M${130 - 8} ${ey - 2} Q130 ${ey - 8} ${130 + 8} ${ey - 2}`} stroke="#5C3A22" strokeWidth="4.5" fill="none" strokeLinecap="round" />
        <path d={`M${130 - 45} ${ey - 4} L${130 - rx - 2} ${ey - 8} M${130 + 45} ${ey - 4} L${130 + rx + 2} ${ey - 8}`} stroke="#5C3A22" strokeWidth="4" strokeLinecap="round" />
        <path d={`M${130 - 36} ${ey - 11} l7 7`} stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
      </g>
    );
  }
  if (wear.face === 'star-shades') {
    return (
      <g className="mathling__outfit mathling__outfit--star-shades">
        <rect x={130 - 46} y={ey - 15} width="39" height="29" rx="12" fill="#3C3260" stroke="#221B3C" strokeWidth="4.5" />
        <rect x={130 + 7} y={ey - 15} width="39" height="29" rx="12" fill="#3C3260" stroke="#221B3C" strokeWidth="4.5" />
        <path d={`M${130 - 7} ${ey - 2} H${130 + 7}`} stroke="#221B3C" strokeWidth="5" />
        <path d={star(130 - 30, ey - 2, 8, 3.5)} fill="#FFD45C" />
        <path d={star(130 + 30, ey - 2, 8, 3.5)} fill="#FFD45C" />
        <path d={`M${130 - 46} ${ey - 8} L${130 - rx + 2} ${ey - 10} M${130 + 46} ${ey - 8} L${130 + rx - 2} ${ey - 10}`} stroke="#221B3C" strokeWidth="4" strokeLinecap="round" />
      </g>
    );
  }
  if (wear.face === 'fox-mask') {
    return (
      <g className="mathling__outfit mathling__outfit--fox-mask">
        <path d={`M${130 - 52} ${ey - 6} L${130 - 64} ${ey - 30} L${130 - 38} ${ey - 16} Q130 ${ey - 24} ${130 + 38} ${ey - 16} L${130 + 64} ${ey - 30} L${130 + 52} ${ey - 6} Q130 ${ey + 32} ${130 - 52} ${ey - 6} Z`} fill="#FF9B4A" stroke="#C96A24" strokeWidth="4" strokeLinejoin="round" />
        <path d={`M${130 - 46} ${ey + 4} Q${130 - 30} ${ey + 22} 130 ${ey + 12} Q${130 + 30} ${ey + 22} ${130 + 46} ${ey + 4} Q130 ${ey + 30} ${130 - 46} ${ey + 4} Z`} fill="#FFF3D6" />
        <circle cx={130 - 27} cy={ey - 2} r="8" fill="#3C2A22" />
        <circle cx={130 + 27} cy={ey - 2} r="8" fill="#3C2A22" />
        <circle cx={130 - 24} cy={ey - 5} r="2.6" fill="#FFFFFF" />
        <circle cx={130 + 30} cy={ey - 5} r="2.6" fill="#FFFFFF" />
        <ellipse cx="130" cy={ey + 14} rx="6" ry="4.5" fill="#3C2A22" />
      </g>
    );
  }
  if (wear.face === 'hero-mask') {
    return (
      <g className="mathling__outfit mathling__outfit--hero-mask">
        <path d={`M${130 - 56} ${ey - 10} Q${130 - 46} ${ey - 22} ${130 - 27} ${ey - 18} Q130 ${ey - 12} ${130 + 27} ${ey - 18} Q${130 + 46} ${ey - 22} ${130 + 56} ${ey - 10} Q${130 + 50} ${ey + 20} ${130 + 24} ${ey + 16} Q130 ${ey + 10} ${130 - 24} ${ey + 16} Q${130 - 50} ${ey + 20} ${130 - 56} ${ey - 10} Z`} fill="#2FA8A0" stroke="#1C6E68" strokeWidth="4" strokeLinejoin="round" />
        <ellipse cx={130 - 27} cy={ey - 1} rx="14" ry="11" fill="#FFF3D6" stroke="#1C6E68" strokeWidth="3" />
        <ellipse cx={130 + 27} cy={ey - 1} rx="14" ry="11" fill="#FFF3D6" stroke="#1C6E68" strokeWidth="3" />
        <circle cx={130 - 27} cy={ey - 1} r="6" fill="#3C2A22" />
        <circle cx={130 + 27} cy={ey - 1} r="6" fill="#3C2A22" />
        <path d={star(130, ey - 18, 7, 3)} fill="#FFD45C" />
      </g>
    );
  }
  return null;
}

/** Hats and helmets on top of Pip. */
export function HeadClothes({ wear, rx, ry, cy, top }: { wear: WornOutfits } & ClothGeom) {
  if (wear.head === 'sunhat') {
    return (
      <g className="mathling__outfit mathling__outfit--sunhat">
        <ellipse cx="130" cy={top + 18} rx={rx + 26} ry="13" fill="#FFE08A" stroke="#D9952B" strokeWidth="4" />
        <path d={`M${130 - 37} ${top + 14} Q${130 - 34} ${top - 22} 130 ${top - 26} Q${130 + 34} ${top - 22} ${130 + 37} ${top + 14} Z`} fill="#FFE9A8" stroke="#D9952B" strokeWidth="4" strokeLinejoin="round" />
        <path d={`M${130 - 37} ${top + 8} Q130 ${top + 14} ${130 + 37} ${top + 8}`} stroke="#F08A5D" strokeWidth="6" fill="none" strokeLinecap="round" />
        <circle cx={130 + 27} cy={top + 9} r="6" fill="#FF7C8D" stroke="#C9557A" strokeWidth="2.5" />
      </g>
    );
  }
  if (wear.head === 'flower-crown') {
    return (
      <g className="mathling__outfit mathling__outfit--flower-crown">
        {[
          { x: 130 - rx * 0.62, y: top + 18, c: '#FF8FB0', s: '#D9547A' },
          { x: 130 - rx * 0.3, y: top + 8, c: '#FFD45C', s: '#D9952B' },
          { x: 130, y: top + 5, c: '#FF9B6A', s: '#D96B3B' },
          { x: 130 + rx * 0.3, y: top + 8, c: '#FFD45C', s: '#D9952B' },
          { x: 130 + rx * 0.62, y: top + 18, c: '#A9B8FF', s: '#5C7EDB' },
        ].map((f, i) => (
          <g key={i}>
            <ellipse cx={f.x} cy={f.y + 11} rx="9" ry="5" fill="#7ADDBD" stroke="#2E9A7C" strokeWidth="2.5" transform={`rotate(${i < 2 ? -24 : 24} ${f.x} ${f.y + 11})`} />
            {[0, 1, 2, 3, 4].map((p) => {
              const a = (Math.PI * 2 * p) / 5 - Math.PI / 2;
              return <circle key={p} cx={f.x + Math.cos(a) * 8} cy={f.y + Math.sin(a) * 8} r="6.5" fill={f.c} stroke={f.s} strokeWidth="2.2" />;
            })}
            <circle cx={f.x} cy={f.y} r="5.5" fill="#FFE066" stroke="#D9952B" strokeWidth="2.2" />
          </g>
        ))}
      </g>
    );
  }
  if (wear.head === 'wizard-hat') {
    return (
      <g className="mathling__outfit mathling__outfit--wizard-hat">
        <ellipse cx="130" cy={top + 14} rx={rx + 20} ry="12" fill="#7A5CD6" stroke="#4B2E9E" strokeWidth="4" />
        <path
          d={`M${130 - 43} ${top + 12} Q${130 - 26} ${top - 28} ${130 + 12} ${top - 82} Q${130 + 26} ${top - 30} ${130 + 43} ${top + 12} Q130 ${top + 22} ${130 - 43} ${top + 12} Z`}
          fill="#8B6BE8"
          stroke="#4B2E9E"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path d={`M${130 - 40} ${top + 4} Q130 ${top + 14} ${130 + 40} ${top + 4}`} stroke="#FFD45C" strokeWidth="6" fill="none" />
        <path d={star(130 + 4, top - 34, 9, 4)} fill="#FFD45C" stroke="#D9952B" strokeWidth="2" />
        <path d={star(130 - 15, top - 16, 5, 2.3)} fill="#FFD45C" />
        <path d={star(130 + 18, top - 10, 4.5, 2)} fill="#FFD45C" />
        <circle cx={130 + 12} cy={top - 82} r="5" fill="#FFD45C" stroke="#D9952B" strokeWidth="2.5" />
      </g>
    );
  }
  if (wear.head === 'party-crown') {
    return (
      <g className="mathling__outfit mathling__outfit--party-crown">
        <path d={`M${130 - 34} ${top + 16} L${130 - 38} ${top - 22} L${130 - 18} ${top - 4} L130 ${top - 32} L${130 + 18} ${top - 4} L${130 + 38} ${top - 22} L${130 + 34} ${top + 16} Q130 ${top + 24} ${130 - 34} ${top + 16} Z`} fill="#FFD45C" stroke="#C98A00" strokeWidth="4" strokeLinejoin="round" />
        <path d={`M${130 - 33} ${top + 8} Q130 ${top + 16} ${130 + 33} ${top + 8}`} stroke="#FF8FB0" strokeWidth="6" fill="none" />
        <circle cx={130 - 38} cy={top - 24} r="5" fill="#FF7C8D" stroke="#C9557A" strokeWidth="2.5" />
        <circle cx="130" cy={top - 34} r="5.5" fill="#7ADDBD" stroke="#2E9A7C" strokeWidth="2.5" />
        <circle cx={130 + 38} cy={top - 24} r="5" fill="#FF7C8D" stroke="#C9557A" strokeWidth="2.5" />
        <circle cx={130 - 16} cy={top + 6} r="3.5" fill="#FFF3D6" />
        <circle cx={130 + 16} cy={top + 6} r="3.5" fill="#FFF3D6" />
      </g>
    );
  }
  if (wear.head === 'explorer-hat') {
    return (
      <g className="mathling__outfit mathling__outfit--explorer-hat">
        <ellipse cx="130" cy={top + 16} rx={rx + 24} ry="11" fill="#D9B07A" stroke="#9A6A3A" strokeWidth="4" />
        <path d={`M${130 - 38} ${top + 12} Q${130 - 34} ${top - 16} 130 ${top - 20} Q${130 + 34} ${top - 16} ${130 + 38} ${top + 12} Z`} fill="#E8C690" stroke="#9A6A3A" strokeWidth="4" strokeLinejoin="round" />
        <path d={`M${130 - 37} ${top + 4} Q130 ${top + 10} ${130 + 37} ${top + 4}`} stroke="#6B8E4E" strokeWidth="7" fill="none" />
        <circle cx={130 + 20} cy={top + 6} r="6" fill="#FFD45C" stroke="#9A6A3A" strokeWidth="2.5" />
        <path d={`M130 ${top - 16} V${top - 6}`} stroke="#9A6A3A" strokeWidth="3" strokeLinecap="round" />
      </g>
    );
  }
  if (wear.head === 'space-helmet') {
    return (
      <g className="mathling__outfit mathling__outfit--space-helmet">
        <ellipse cx="130" cy={cy - 22} rx={rx + 18} ry={ry * 0.86} fill="#DFF3FF" fillOpacity="0.32" stroke="#7AA8C9" strokeWidth="5" />
        <path d={`M${130 - rx - 14} ${cy + ry - 18} Q130 ${cy + ry + 8} ${130 + rx + 14} ${cy + ry - 18}`} fill="#C9D6E2" stroke="#7A8AA8" strokeWidth="4.5" strokeLinecap="round" />
        <path d={`M${130 - rx - 6} ${cy - 36} Q${130 - rx + 14} ${cy - ry - 2} ${130 - 12} ${cy - ry - 6}`} stroke="#FFFFFF" strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.85" />
        <circle cx={130 + rx + 4} cy={cy + 4} r="7" fill="#FF7C8D" stroke="#C9557A" strokeWidth="3" />
        <path d={`M${130 + rx + 4} ${cy - 3} V${cy - 16}`} stroke="#7A8AA8" strokeWidth="4" strokeLinecap="round" />
        <circle cx={130 + rx + 4} cy={cy - 19} r="4.5" fill="#FFD45C" stroke="#D9952B" strokeWidth="2.5" />
      </g>
    );
  }
  return null;
}

/** Clasp and held things drawn in front of the body. */
export function FrontExtras({ wear, rx, cy, top }: { wear: WornOutfits } & ClothGeom) {
  return (
    <>
      {wear.extra === 'star-cape' && (
        <g className="mathling__outfit mathling__outfit--star-cape-clasp">
          <path d={`M${130 - 26} ${top + 40} Q130 ${top + 58} ${130 + 26} ${top + 40}`} stroke="#FFD45C" strokeWidth="6" fill="none" strokeLinecap="round" />
          <path d={star(130, top + 46, 11, 5)} fill="#FFD45C" stroke="#D9952B" strokeWidth="3" />
        </g>
      )}
      {wear.extra === 'balloon-string' && (
        <g className="mathling__outfit mathling__outfit--balloon-string">
          <path d={`M${130 + rx + 6} ${cy + 12} Q${130 + rx + 26} ${cy - 6} ${130 + rx + 22} ${cy - 40}`} stroke="#B97A3E" strokeWidth="3.5" fill="none" />
          <ellipse cx={130 + rx + 22} cy={cy - 66} rx="24" ry="28" fill="#FF8FB0" stroke="#C9557A" strokeWidth="4" />
          <ellipse cx={130 + rx + 12} cy={cy - 78} rx="7" ry="11" fill="#FFFFFF" opacity="0.6" />
          <path d={`M${130 + rx + 16} ${cy - 40} l6 6 -6 6 6 6`} stroke="#C9557A" strokeWidth="3" fill="none" />
        </g>
      )}
      {wear.extra === 'magic-wand' && (
        <g className="mathling__outfit mathling__outfit--magic-wand">
          <path d={`M${130 + rx + 2} ${cy + 24} L${130 + rx + 30} ${cy - 26}`} stroke="#B97A3E" strokeWidth="6" strokeLinecap="round" />
          <path d={`M${130 + rx + 3} ${cy + 22} L${130 + rx + 9} ${cy + 11}`} stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
          <path d={star(130 + rx + 34, cy - 36, 14, 6)} fill="#FFE066" stroke="#D9952B" strokeWidth="3" />
          <path d={star(130 + rx + 52, cy - 56, 5, 2.2)} fill="#FFF3B8" />
          <circle cx={130 + rx + 14} cy={cy - 46} r="3" fill="#FFE066" />
        </g>
      )}
    </>
  );
}
