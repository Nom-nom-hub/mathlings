/** The two Pip voice styles a parent can pick in the Pet Book. */
export type PipVoiceId = 'storyteller' | 'cheerer';

export const DEFAULT_PIP_VOICE: PipVoiceId = 'storyteller';
export const PIP_VOICE_SAMPLE = 'Hi! I am Pip. Let us read and play together.';

export type PipVoiceInfo = {
  id: PipVoiceId;
  name: string;
  note: string;
  /** Added to the friendly base rate. The storyteller is the warm base. */
  rateDelta: number;
  /** Added to the friendly base pitch. The cheerer is brighter. */
  pitchDelta: number;
};

export const PIP_VOICES: PipVoiceInfo[] = [
  {
    id: 'storyteller',
    name: 'Pip the storyteller',
    note: 'Calm and warm.',
    rateDelta: 0,
    pitchDelta: 0,
  },
  {
    id: 'cheerer',
    name: 'Pip the cheerer',
    note: 'Brighter and quicker.',
    rateDelta: 0.1,
    pitchDelta: 0.12,
  },
];

export function cleanPipVoice(value: unknown): PipVoiceId {
  return value === 'cheerer' ? 'cheerer' : 'storyteller';
}

export function pipVoiceInfo(id: PipVoiceId): PipVoiceInfo {
  return PIP_VOICES.find((v) => v.id === id) ?? PIP_VOICES[0];
}
