import { useId } from 'react';
import { getActivePipOutfit, type OutfitId } from '../game/home';

export type MathlingPose = 'idle' | 'think' | 'happy' | 'kind' | 'shrug' | 'wave' | 'hop' | 'cheer' | 'sleepy';

type Props = {
  stage: number;
  pose?: MathlingPose;
  className?: string;
  title?: string;
  /** How much extra growth from yummies, 0..0.16. Makes Pip a little bigger. */
  feed?: number;
  /** Round 38 outfit. Leave out to use the active profile's outfit. */
  outfit?: OutfitId | null;
};

function starPath(cx: number, cy: number, outer: number, inner: number, points = 5): string {
  const pts: string[] = [];
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const angle = (Math.PI / points) * i - Math.PI / 2;
    pts.push(`${(cx + Math.cos(angle) * r).toFixed(2)} ${(cy + Math.sin(angle) * r).toFixed(2)}`);
  }
  return `M${pts.join(' L')} Z`;
}

function sparklePath(cx: number, cy: number, r: number): string {
  const k = r * 0.28;
  return `M${cx} ${cy - r} Q${cx + k} ${cy - k} ${cx + r} ${cy} Q${cx + k} ${cy + k} ${cx} ${cy + r} Q${cx - k} ${cy + k} ${cx - r} ${cy} Q${cx - k} ${cy - k} ${cx} ${cy - r} Z`;
}

/**
 * Pip, the Mathling. One hand-built SVG, grown by stage 0..5 and posed by mood.
 */
export function Mathling({ stage, pose = 'idle', className = '', title, feed = 0, outfit }: Props) {
  const uid = useId().replace(/:/g, '');
  const wornOutfit = outfit === undefined ? getActivePipOutfit() : outfit;
  const s = Math.max(0, Math.min(5, stage));
  const rx = 61 + s * 3.2;
  const ry = 57 + s *2.8;
  const cy = 176;
  const top = cy - ry;
  const feedScale = Math.max(0, Math.min(0.2, feed));
  const scale = (0.84 + s * 0.045) * (1 + feedScale);

  const bodyGrad = `body-${uid}`;
  const bellyGrad = `belly-${uid}`;
  const wingGrad = `wing-${uid}`;

  const thinking = pose === 'think';
  const hopping = pose === 'hop';
  const cheering = pose === 'cheer';
  const happy = pose === 'happy' || hopping || cheering;
  const kind = pose === 'kind';
  const shrugging = pose === 'shrug';
  const waving = pose === 'wave';
  const sleepy = pose === 'sleepy';

  const pupilDx = thinking ? 3.5 : kind ? 0 : 0;
  const pupilDy = thinking ? -3.5 : kind ? 2 : 0;

  const armReach = cheering ? 46 : hopping ? 32 : 36;
  const armLeft =
    happy
      ? `M${130 - rx + 10} ${cy + 8} Q${130 - rx - (cheering ? 22 : 16)} ${cy - 8} ${130 - rx - 12} ${cy - armReach}`
      : shrugging
        ? `M${130 - rx + 10} ${cy + 6} Q${130 - rx - 22} ${cy + 2} ${130 - rx - 30} ${cy - 12}`
        : thinking
          ? `M${130 - rx + 10} ${cy + 12} Q${130 - rx - 12} ${cy + 22} ${130 - rx - 4} ${cy + 38}`
          : kind
            ? `M${130 - rx + 10} ${cy + 14} Q${130 - rx - 10} ${cy + 26} ${130 - rx - 4} ${cy + 40}`
            : `M${130 - rx + 10} ${cy + 12} Q${130 - rx - 12} ${cy + 18} ${130 - rx - 8} ${cy + 34}`;
  const armRight =
    happy
      ? `M${130 + rx - 10} ${cy + 8} Q${130 + rx + (cheering ? 22 : 16)} ${cy - 8} ${130 + rx + 12} ${cy - armReach}`
      : waving
        ? `M${130 + rx - 10} ${cy + 8} Q${130 + rx + 30} ${cy - 4} ${130 + rx + 26} ${cy - 50}`
        : shrugging
          ? `M${130 + rx - 10} ${cy + 6} Q${130 + rx + 22} ${cy + 2} ${130 + rx + 30} ${cy - 12}`
          : thinking
            ? `M${130 + rx - 10} ${cy + 10} Q${130 + rx + 4} ${cy + 24} ${140} ${cy + 26}`
            : kind
              ? `M${130 + rx - 10} ${cy + 14} Q${130 + rx + 10} ${cy + 26} ${130 + rx + 4} ${cy + 40}`
              : `M${130 + rx - 10} ${cy + 12} Q${130 + rx + 12} ${cy + 18} ${130 + rx + 8} ${cy + 34}`;
  const armWidth = s === 0 ? 14 : 18;
  const armColor = '#EF7A4F';

  const antennaBaseX = 130;
  const antennaBaseY = top + 10;
  const antennaD = kind
    ? `M${antennaBaseX} ${antennaBaseY} Q${antennaBaseX - 4} ${antennaBaseY - 24} ${antennaBaseX - 20} ${antennaBaseY - 30}`
    : `M${antennaBaseX} ${antennaBaseY} Q${antennaBaseX + 2} ${antennaBaseY - 30} ${antennaBaseX + 15} ${antennaBaseY - 38}`;
  const bobX = kind ? antennaBaseX - 22 : antennaBaseX + 16;
  const bobY = kind ? antennaBaseY - 32 : antennaBaseY - 42;

  const earY = top + 16;
  const earX = rx - 10;

  return (
    <svg
      viewBox="0 0 260 300"
      className={`mathling mathling--${pose} ${className}`}
      role="img"
      aria-label={title ?? 'Pip your buddy'}
    >
      <defs>
        <linearGradient id={bodyGrad} x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#FFCC73" />
          <stop offset="0.55" stopColor="#FFA45F" />
          <stop offset="1" stopColor="#FF865A" />
        </linearGradient>
        <linearGradient id={bellyGrad} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF3D2" />
          <stop offset="1" stopColor="#FFE2A8" />
        </linearGradient>
        <linearGradient id={wingGrad} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFBE6" />
          <stop offset="1" stopColor="#FFE38F" />
        </linearGradient>
      </defs>

      {/* ground shadow stays put while the body bounces */}
      <ellipse cx="130" cy="284" rx="64" ry="11" fill="#7A3B2E" opacity="0.16" />

      <g transform={`translate(130 258) scale(${scale}) translate(-130 -258)`}>
        <g className={`mathling__body mathling__body--${pose}`}>
          {/* wings (stage 4+) */}
          {s >= 4 && (
            <g className="mathling__wings">
              <g transform={`translate(${130 - rx + 14} ${cy - 8})`}>
                <path
                  d="M0 0 C -34 -38, -76 -24, -64 8 C -56 30, -22 28, -4 12 Z"
                  fill={`url(#${wingGrad})`}
                  stroke="#F0B23A"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />
                <path d="M-12 2 Q-36 -6 -52 2 M-10 10 Q-30 8 -44 16" stroke="#F0B23A" strokeWidth="3" strokeLinecap="round" fill="none" />
              </g>
              <g transform={`translate(${130 + rx - 14} ${cy - 8}) scale(-1 1)`}>
                <path
                  d="M0 0 C -34 -38, -76 -24, -64 8 C -56 30, -22 28, -4 12 Z"
                  fill={`url(#${wingGrad})`}
                  stroke="#F0B23A"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />
                <path d="M-12 2 Q-36 -6 -52 2 M-10 10 Q-30 8 -44 16" stroke="#F0B23A" strokeWidth="3" strokeLinecap="round" fill="none" />
              </g>
            </g>
          )}

          {/* ears (stage 2+) */}
          {s >= 2 && (
            <g>
              <g transform={`rotate(-26 ${130 - earX} ${earY})`}>
                <ellipse cx={130 - earX} cy={earY} rx="16" ry="21" fill="#FFA45F" stroke="#D9653B" strokeWidth="4" />
                <ellipse cx={130 - earX} cy={earY + 2} rx="8" ry="12" fill="#FFE2B0" />
              </g>
              <g transform={`rotate(26 ${130 + earX} ${earY})`}>
                <ellipse cx={130 + earX} cy={earY} rx="16" ry="21" fill="#FFA45F" stroke="#D9653B" strokeWidth="4" />
                <ellipse cx={130 + earX} cy={earY + 2} rx="8" ry="12" fill="#FFE2B0" />
              </g>
            </g>
          )}

          {/* feet */}
          <ellipse cx={130 - 30} cy={cy + ry - 6} rx="22" ry="12" fill="#E56B45" stroke="#C4552F" strokeWidth="3.5" />
          <ellipse cx={130 + 30} cy={cy + ry - 6} rx="22" ry="12" fill="#E56B45" stroke="#C4552F" strokeWidth="3.5" />

          {/* antenna (stage 1+) or baby sprout (stage 0) */}
          {s === 0 ? (
            <g>
              <path d={`M130 ${top + 6} Q126 ${top - 12} 112 ${top - 14} Q113 ${top} 130 ${top + 6} Z`} fill="#58C9A5" stroke="#2E9A7C" strokeWidth="3" strokeLinejoin="round" />
              <path d={`M130 ${top + 6} Q135 ${top - 14} 149 ${top - 16} Q148 ${top - 1} 130 ${top + 6} Z`} fill="#7ADDBD" stroke="#2E9A7C" strokeWidth="3" strokeLinejoin="round" />
            </g>
          ) : (
            <g className="mathling__antenna">
              <path d={antennaD} stroke="#D9653B" strokeWidth="5" strokeLinecap="round" fill="none" />
              {s >= 5 ? (
                <g>
                  <path d={starPath(bobX, bobY, 21, 9.5)} fill="#FFD447" stroke="#E09A00" strokeWidth="3.5" strokeLinejoin="round" />
                  <circle cx={bobX - 4} cy={bobY - 4} r="3" fill="#FFF7CC" />
                </g>
              ) : (
                <g>
                  <ellipse cx={bobX + 11} cy={bobY - 12} rx="9" ry="5" fill="#58C9A5" stroke="#2E9A7C" strokeWidth="2.5" transform={`rotate(-28 ${bobX + 11} ${bobY - 12})`} />
                  <circle cx={bobX} cy={bobY} r="11" fill="#FF5C7A" stroke="#C2334F" strokeWidth="3" />
                  <circle cx={bobX - 3.5} cy={bobY - 3.5} r="3" fill="#FFD0D9" />
                </g>
              )}
            </g>
          )}

          {/* star cape flows behind the body */}
          {wornOutfit === 'star-cape' && (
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
              <path d={starPath(130 - rx - 24, cy + ry + 2, 10, 4.5)} fill="#FFD45C" stroke="#D9952B" strokeWidth="2" />
              <path d={starPath(130 + rx + 24, cy + ry + 2, 10, 4.5)} fill="#FFD45C" stroke="#D9952B" strokeWidth="2" />
              <path d={starPath(130 - rx - 28, cy + 6, 6, 2.8)} fill="#FFF3B8" />
              <path d={starPath(130 + rx + 28, cy + 6, 6, 2.8)} fill="#FFF3B8" />
            </g>
          )}

          {/* arms behind body edge */}
          <g className="mathling__arms">
            <g className="mathling__arm mathling__arm--left" style={{ transformOrigin: `${130 - rx + 10}px ${cy + 8}px` }}>
              <path d={armLeft} stroke={armColor} strokeWidth={armWidth} strokeLinecap="round" fill="none" />
              {(shrugging || happy) && (
                <circle cx={shrugging ? 130 - rx - 32 : cheering ? 130 - rx - 14 : 130 - rx - 14} cy={shrugging ? cy - 14 : cy - armReach - 2} r={armWidth * 0.62} fill="#FFB07A" stroke="#D9653B" strokeWidth="3" />
              )}
            </g>
            <g className="mathling__arm mathling__arm--right" style={{ transformOrigin: `${130 + rx - 10}px ${cy + 8}px` }}>
              <path d={armRight} stroke={armColor} strokeWidth={armWidth} strokeLinecap="round" fill="none" />
              {(shrugging || happy || waving) && (
                <circle cx={waving ? 130 + rx + 28 : shrugging ? 130 + rx + 32 : 130 + rx + 14} cy={waving ? cy - 54 : shrugging ? cy - 14 : cy - armReach - 2} r={armWidth * 0.62} fill="#FFB07A" stroke="#D9653B" strokeWidth="3" />
              )}
            </g>
          </g>

          {/* body */}
          <ellipse cx="130" cy={cy} rx={rx} ry={ry} fill={`url(#${bodyGrad})`} stroke="#D9653B" strokeWidth="4.5" />

          {/* belly */}
          <g className="mathling__belly">
            <ellipse cx="130" cy={cy + 30} rx={30 + s * 1.6} ry={25 + s * 1.2} fill={`url(#${bellyGrad})`} />
            <path d={starPath(130, cy + 31, 12 + s * 1.2, 5.5 + s * 0.5)} fill="#FFC83D" />
          </g>

          {/* cheeks */}
          {s >= 1 && (
            <g opacity="0.55">
              <circle cx={130 - 47} cy={cy + 14} r="11" fill="#FF5C7A" />
              <circle cx={130 + 47} cy={cy + 14} r="11" fill="#FF5C7A" />
            </g>
          )}

          {/* eyes */}
          {sleepy ? (
            <g stroke="#4A2A22" strokeWidth="6" strokeLinecap="round" fill="none">
              <path d={`M${130 - 41} ${cy - 7} Q${130 - 27} ${cy + 3} ${130 - 13} ${cy - 7}`} />
              <path d={`M${130 + 13} ${cy - 7} Q${130 + 27} ${cy + 3} ${130 + 41} ${cy - 7}`} />
              <path d={`M${130 - 42} ${cy - 19} Q${130 - 27} ${cy - 24} ${130 - 13} ${cy - 19}`} strokeWidth="4" opacity="0.55" />
              <path d={`M${130 + 13} ${cy - 19} Q${130 + 27} ${cy - 24} ${130 + 42} ${cy - 19}`} strokeWidth="4" opacity="0.55" />
            </g>
          ) : happy ? (
            <g stroke="#4A2A22" strokeWidth="6" strokeLinecap="round" fill="none">
              <path d={`M${130 - 40} ${cy - 4} Q${130 - 27} ${cy - 18} ${130 - 14} ${cy - 4}`} />
              <path d={`M${130 + 14} ${cy - 4} Q${130 + 27} ${cy - 18} ${130 + 40} ${cy - 4}`} />
            </g>
          ) : (
            <g>
              {thinking && (
                <g stroke="#7A3B2E" strokeWidth="4" strokeLinecap="round" fill="none">
                  <path d={`M${130 - 42} ${cy - 28} Q${130 - 28} ${cy - 35} ${130 - 14} ${cy - 30}`} />
                  <path d={`M${130 + 14} ${cy - 32} Q${130 + 28} ${cy - 38} ${130 + 42} ${cy - 30}`} />
                </g>
              )}
              {kind && (
                <g stroke="#7A3B2E" strokeWidth="4" strokeLinecap="round" fill="none">
                  <path d={`M${130 - 42} ${cy - 24} Q${130 - 28} ${cy - 28} ${130 - 15} ${cy - 22}`} />
                  <path d={`M${130 + 15} ${cy - 22} Q${130 + 28} ${cy - 28} ${130 + 42} ${cy - 24}`} />
                </g>
              )}
              {shrugging && (
                <g stroke="#7A3B2E" strokeWidth="4" strokeLinecap="round" fill="none">
                  <path d={`M${130 - 42} ${cy - 30} Q${130 - 28} ${cy - 38} ${130 - 15} ${cy - 33}`} />
                  <path d={`M${130 + 15} ${cy - 33} Q${130 + 28} ${cy - 38} ${130 + 42} ${cy - 30}`} />
                </g>
              )}
              <g className="mathling__eyes" style={{ transformOrigin: `${130}px ${cy - 8}px` }}>
                <g>
                  <ellipse cx={130 - 27} cy={cy - 8} rx="15" ry="17" fill="#FFFFFF" stroke="#E3A77F" strokeWidth="2" />
                  <circle cx={130 - 27 + pupilDx} cy={cy - 8 + pupilDy} r="9.5" fill="#4A2A22" />
                  <circle cx={130 - 31 + pupilDx} cy={cy - 12 + pupilDy} r="3.4" fill="#FFFFFF" />
                  <circle cx={130 - 23 + pupilDx} cy={cy - 4 + pupilDy} r="1.7" fill="#FFFFFF" />
                </g>
                <g>
                  <ellipse cx={130 + 27} cy={cy - 8} rx="15" ry="17" fill="#FFFFFF" stroke="#E3A77F" strokeWidth="2" />
                  <circle cx={130 + 27 + pupilDx} cy={cy - 8 + pupilDy} r="9.5" fill="#4A2A22" />
                  <circle cx={130 + 23 + pupilDx} cy={cy - 12 + pupilDy} r="3.4" fill="#FFFFFF" />
                  <circle cx={130 + 31 + pupilDx} cy={cy - 4 + pupilDy} r="1.7" fill="#FFFFFF" />
                </g>
              </g>
            </g>
          )}

          {/* mouth */}
          {sleepy ? (
            <g>
              <ellipse cx="130" cy={cy + 22} rx="7" ry="8" fill="#7A3B2E" />
              <ellipse cx="130" cy={cy + 25} rx="4" ry="3" fill="#FF7A8A" />
            </g>
          ) : happy ? (
            <g>
              <path d={`M${130 - 16} ${cy + 14} Q130 ${cy + 38} ${130 + 16} ${cy + 14} Z`} fill="#7A3B2E" />
              <ellipse cx="130" cy={cy + 27} rx="8" ry="5" fill="#FF7A8A" />
            </g>
          ) : thinking ? (
            <circle cx="133" cy={cy + 20} r="4.5" fill="#7A3B2E" />
          ) : kind || waving ? (
            <path d={`M${130 - 11} ${cy + 20} Q130 ${cy + 28} ${130 + 11} ${cy + 20}`} stroke="#7A3B2E" strokeWidth="5" strokeLinecap="round" fill="none" />
          ) : shrugging ? (
            <path d={`M${130 - 13} ${cy + 22} q6.5 -5 13 0 t13 0`} stroke="#7A3B2E" strokeWidth="4.6" strokeLinecap="round" fill="none" />
          ) : (
            <path d={`M${130 - 13} ${cy + 16} Q130 ${cy + 30} ${130 + 13} ${cy + 16}`} stroke="#7A3B2E" strokeWidth="5" strokeLinecap="round" fill="none" />
          )}

          {/* candy flower (stage 3+) */}
          {s >= 3 && (
            <g transform={`translate(${130 - rx + 36} ${top + 2}) rotate(-12)`}>
              {[0, 1, 2, 3, 4].map((i) => {
                const a = (Math.PI * 2 * i) / 5 - Math.PI / 2;
                return (
                  <circle key={i} cx={Math.cos(a) * 12} cy={Math.sin(a) * 12} r="9.5" fill="#FF8FB0" stroke="#D9547A" strokeWidth="2.5" />
                );
              })}
              <circle cx="0" cy="0" r="8" fill="#FFD447" stroke="#E09A00" strokeWidth="2.5" />
            </g>
          )}

          {/* Round 38: Pip's outfits */}
          {wornOutfit === 'sunhat' && (
            <g className="mathling__outfit mathling__outfit--sunhat">
              <ellipse cx="130" cy={top + 18} rx={rx + 26} ry="13" fill="#FFE08A" stroke="#D9952B" strokeWidth="4" />
              <path d={`M${130 - 37} ${top + 14} Q${130 - 34} ${top - 22} 130 ${top - 26} Q${130 + 34} ${top - 22} ${130 + 37} ${top + 14} Z`} fill="#FFE9A8" stroke="#D9952B" strokeWidth="4" strokeLinejoin="round" />
              <path d={`M${130 - 37} ${top + 8} Q130 ${top + 14} ${130 + 37} ${top + 8}`} stroke="#F08A5D" strokeWidth="6" fill="none" strokeLinecap="round" />
              <circle cx={130 + 27} cy={top + 9} r="6" fill="#FF7C8D" stroke="#C9557A" strokeWidth="2.5" />
            </g>
          )}

          {wornOutfit === 'scarf' && (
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
          )}

          {wornOutfit === 'flower-crown' && (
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
          )}

          {wornOutfit === 'wizard-hat' && (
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
              <path d={starPath(130 + 4, top - 34, 9, 4)} fill="#FFD45C" stroke="#D9952B" strokeWidth="2" />
              <path d={starPath(130 - 15, top - 16, 5, 2.3)} fill="#FFD45C" />
              <path d={starPath(130 + 18, top - 10, 4.5, 2)} fill="#FFD45C" />
              <circle cx={130 + 12} cy={top - 82} r="5" fill="#FFD45C" stroke="#D9952B" strokeWidth="2.5" />
            </g>
          )}

          {wornOutfit === 'star-cape' && (
            <g className="mathling__outfit mathling__outfit--star-cape-clasp">
              <path d={`M${130 - 26} ${top + 40} Q130 ${top + 58} ${130 + 26} ${top + 40}`} stroke="#FFD45C" strokeWidth="6" fill="none" strokeLinecap="round" />
              <path d={starPath(130, top + 46, 11, 5)} fill="#FFD45C" stroke="#D9952B" strokeWidth="3" />
            </g>
          )}
        </g>

        {/* sparkles (stage 5) */}
        {s >= 5 && (
          <g className="mathling__sparkles" fill="#FFE066" stroke="#E0A800" strokeWidth="2">
            <path d={sparklePath(24, 96, 13)} className="sparkle sparkle--1" />
            <path d={sparklePath(238, 120, 11)} className="sparkle sparkle--2" />
            <path d={sparklePath(226, 48, 9)} className="sparkle sparkle--3" />
          </g>
        )}

        {cheering && (
          <g className="mathling__cheer-sparks" fill="#FFE066" stroke="#E0A800" strokeWidth="2">
            <path d={sparklePath(40, 112, 13)} />
            <path d={sparklePath(222, 100, 12)} />
            <path d={sparklePath(204, 42, 8)} />
          </g>
        )}

        {sleepy && (
          <g className="mathling__zzz" fill="#6A8FD8" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif" fontWeight="900">
            <text x="206" y="98" fontSize="20">z</text>
            <text x="224" y="76" fontSize="27">z</text>
          </g>
        )}
      </g>
    </svg>
  );
}
