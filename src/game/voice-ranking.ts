/**
 * Round 31: one small module for scoring and picking device voices.
 * The aim is a warm, clear English voice for a child, not the first voice
 * the device happens to list.
 */

export type VoiceLike = { name: string; lang: string; voiceURI?: string };

/** A stable key for one device voice. */
export function voiceKey(v: VoiceLike): string {
  const uri = v.voiceURI || v.name || '';
  return `${uri}|${v.lang || ''}`;
}

const OLD_ROBOT = /espeak|e-speak|\bcompact\b|pico|festival|flite|mbrola|\brobot|novelty|albert|\bfred\b|\bralph\b|\bkathy\b|\bjunior\b|\bagnes\b|\bbruce\b|princess|zarvox|trinoids|whisper|\bbells\b|\bboing\b|bubbles|cellos|jester|\borgan\b|superstar|wobble|bad news|good news|\bbahh\b|deranged|hysterical/;
const APPLE_TOP = /\bsamantha\b/;
const APPLE_WARM = /\b(karen|moira|tessa|serena)\b/;
const APPLE_AVA = /\bava\b/;
const APPLE_GOOD = /\b(allison|susan|victoria|fiona|kate|zoe|nicky|martha|stephanie|libby|helen|shelley|amelie|joanna|salli|kendra|kimberly|ivy)\b/;
const WIN_GOOD = /\b(aria|jenny|emma|michelle|sonia|libby|natasha|clara)\b/;
const MALE_NAME = /\b(albert|daniel|fred|alex|tom|aaron|arthur|thomas|david|mark|george|james|eric|guy|ryan|brandon|christopher|oliver|liam|steffan|richard|sean)\b/;
const MALE_WORD = /\b(male|man|boy)\b/;
const FEMALE_WORD = /\b(female|woman|girl)\b/;
const HIGH_QUALITY = /premium|enhanced|natural|neural/;

function isEnglish(lang: string): boolean {
  return /^en([-_]|$)/i.test(lang || '');
}

function isLowQuality(name: string): boolean {
  if (OLD_ROBOT.test(name)) return true;
  return /microsoft/.test(name) && !HIGH_QUALITY.test(name) && !/\bonline\b/.test(name);
}

/** Score one device voice. Higher is better. Low-quality voices score negative. */
export function scoreVoice(v: VoiceLike): number {
  const name = `${v.name || ''} ${v.voiceURI || ''}`.toLowerCase();
  const lang = (v.lang || '').toLowerCase();
  let score = 0;

  if (!isEnglish(lang)) score -= 400;
  if (isLowQuality(name)) score -= 500;

  if (/premium/.test(name)) score += 130;
  else if (/enhanced/.test(name)) score += 120;
  else if (/natural|neural/.test(name)) score += 120;
  else if (/\bonline\b/.test(name)) score += 15;

  if (/google uk english female/.test(name)) score += 95;
  else if (/google us english/.test(name)) score += 90;
  else if (/google/.test(name) && /english/.test(name) && /female/.test(name)) score += 75;
  else if (/google/.test(name) && /english/.test(name)) score += 40;

  if (APPLE_TOP.test(name)) score += 85;
  else if (APPLE_WARM.test(name)) score += 80;
  else if (APPLE_AVA.test(name)) score += 78;
  else if (APPLE_GOOD.test(name)) score += 60;

  if (/microsoft/.test(name)) {
    if (WIN_GOOD.test(name)) score += 55;
    if (/\b(guy|ryan|davis|tony|jason|andrew|brian|christopher|eric|roger|steffan|mark|david)\b/.test(name)) score -= 30;
  }

  if (FEMALE_WORD.test(name)) score += 25;
  if (MALE_WORD.test(name)) score -= 35;
  if (MALE_NAME.test(name)) score -= 30;

  if (/^en[-_](us|gb)\b/i.test(lang)) score += 12;
  else if (isEnglish(lang)) score += 2;

  return score;
}

/** English voices only, best first. Low-quality voices stay only when nothing better exists. */
export function rankVoices<T extends VoiceLike>(voices: T[]): T[] {
  const scored = voices
    .map((v, i) => ({ v, i, score: scoreVoice(v), low: isLowQuality(`${v.name || ''} ${v.voiceURI || ''}`.toLowerCase()) }))
    .filter((x) => isEnglish(x.v.lang || ''));
  const hasNormal = scored.some((x) => !x.low);
  const pool = hasNormal ? scored.filter((x) => !x.low) : scored;
  return pool
    .sort((a, b) => b.score - a.score || a.i - b.i)
    .map((x) => x.v);
}

/** The picked voice if it is on this device, else the warmest English voice. Null when none fits. */
export function pickBestVoice<T extends VoiceLike>(voices: T[], chosenKey: string | null = null): T | null {
  if (chosenKey) {
    const chosen = voices.find((v) => voiceKey(v) === chosenKey);
    if (chosen) return chosen;
  }
  const ranked = rankVoices(voices);
  return ranked.length > 0 ? ranked[0] : null;
}

/** One small console line that names the chosen voice and its score. */
export function voiceDebugLine(v: VoiceLike | null, total: number): string {
  if (!v) return `[PipTrail voice] none picked from ${total} device voice${total === 1 ? '' : 's'}`;
  return `[PipTrail voice] picked "${v.name}" (${v.lang || '?'}), score ${scoreVoice(v)} of ${total} device voices`;
}
