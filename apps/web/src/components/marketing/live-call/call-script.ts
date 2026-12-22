/** The synthetic demo call: its transcript, loudness and clock, all timed to `call.mp3`. */
const LOUDNESS =
  'edccdcbaaaaababbaababcccdbcbbababbabbaabaaaaaa9aamrmkjeebcanf9icovwpqmhidbuuro9bdg8hwoidaaagolf998888888888asn9bskaurtqdhj767ouuuhapa8aiph9989agtfa888c9illfca99888878798uzzzzu7777766566768rk8ldrusmligb998ntoj999pna8987aqqc9899mrqnjfdb8777766668879uzzzzu88888887778llklfaapcho77cni7itqpom8etpobggged786aiffhnllklfa98877777788tzy8gzzq8tzy8fzyp8tzy8gzyp8tzy7gyyp6tyx6fyyp989989888887aasonmkaadhqtqmkkgaa8bi9rjhplc7b88fi8lsrrmom79mnhbtrg8add9fskd98878aigb77888888acaabbabbaabbbabaa88889999a997888888989aaaababbbbb9999a99999aaaa88777667789oe8wqornmrmbedglzxqaed999ca8778888hlbaaeca999gxvtf889b9999999999886665689qonotxxrqf99gfba8888888878898eqqupbkfuj69ptsq898mnmmmmi57mka8ltpowqmi8aainnki98jlicfc8a9dbbab888888778uswvhwdb8bqrlbmlb98hm7799illjoodllha88b9icd98767777777777888koddcbbhfcmxl756778888889xrnc67oahwojjecgege98hfficcciaa9cghb999aejga7666667888atqpojtuxzzs87jf8a9bddfkkca97bvsfa79baba8akmjgb89887796677778899a99azzxa99jtib9cozuqddndgoqrlie8ahkrtka98787c83upde63ca7ug7b888bbaeda9bed99bcfghca9788iqskab8778aaba888877766656679ssqd8kvqf98a887sporl98hupkhaadd9a888888899999999aadcdddffffddccb';
const SAMPLES_PER_SECOND = 30;
const MUSIC_BED = 0.33;

export const CALL_AUDIO = '/media/dentabill-demo/call.mp3';
export const CALL_LENGTH = 36.4;

export type Speaker = 'menu' | 'key' | 'hold' | 'rep' | 'agent';

export interface Cue {
  readonly at: number;
  readonly who: Speaker;
  readonly text: string;
}

export const CUES: readonly Cue[] = [
  {
    at: 1.57,
    who: 'menu',
    text: 'Thanks for calling Delta Dental. For provider services, press 2.',
  },
  { at: 5.63, who: 'key', text: 'Pressed 2' },
  { at: 6.17, who: 'menu', text: 'For claim status, press 1.' },
  { at: 8.23, who: 'key', text: 'Pressed 1' },
  { at: 8.77, who: 'menu', text: 'Enter the provider NPI.' },
  { at: 10.8, who: 'key', text: 'Entered provider NPI' },
  { at: 12.63, who: 'menu', text: 'Please hold for the next available representative.' },
  { at: 15.3, who: 'hold', text: 'On hold' },
  { at: 17.73, who: 'rep', text: 'Provider services, this is Marcus.' },
  {
    at: 20.13,
    who: 'agent',
    text: 'Hi Marcus! I’m checking a claim for DEMO1042, date of service September 18.',
  },
  {
    at: 25.6,
    who: 'rep',
    text: 'I see it. That claim is pending review. Follow up in 10 business days. Reference SIM-2026-1042.',
  },
  { at: 34.13, who: 'agent', text: 'Perfect. Thanks, Marcus!' },
];

const HOLD_CUE = 7;
const REP_CUE = 8;
const ANSWER_CUE = 10;

export const SPEAKER_NAMES: Readonly<Record<Speaker, string | null>> = {
  menu: 'Phone menu',
  key: null,
  hold: null,
  rep: 'Marcus, Delta Dental',
  agent: 'DentaBill',
};

export const clamp = (value: number, low = 0, high = 1): number =>
  Math.min(high, Math.max(low, value));

export const mix = (from: number, to: number, amount: number): number =>
  from + (to - from) * amount;

export const ease = (from: number, to: number, value: number): number => {
  const t = clamp((value - from) / (to - from));
  return t * t * (3 - 2 * t);
};

export function loudnessAt(time: number): number {
  const index = clamp(Math.floor(time * SAMPLES_PER_SECOND), 0, LOUDNESS.length - 1);
  return clamp((parseInt(LOUDNESS.charAt(index), 36) / 35 - MUSIC_BED) / (1 - MUSIC_BED));
}

export function cueIndexAt(time: number): number {
  if (time > CALL_LENGTH) return -1;
  let found = -1;
  CUES.forEach((cue, index) => {
    if (cue.at <= time) found = index;
  });
  return found;
}

/** The recording cuts the hold short, so its 18 minutes pass during 2.4 seconds of music. */
export function callClock(time: number): string {
  let seconds = time;
  if (time >= 17.7) seconds = 1095 + time - 17.7;
  else if (time >= 15.3) seconds = 15 + ((time - 15.3) / 2.4) * 1080;
  const whole = Math.floor(seconds);
  return `${String(Math.floor(whole / 60))}:${String(whole % 60).padStart(2, '0')}`;
}

/** Which moment of the call to show for a scroll position, or null before the story starts. */
export function timeForProgress(progress: number): number | null {
  if (progress <= 0.2) return null;
  if (progress < 0.43) return mix(1, 14, ease(0.2, 0.42, progress));
  if (progress < 0.665) return mix(15.3, 17.7, ease(0.44, 0.66, progress));
  return mix(18, 35, ease(0.67, 0.9, progress));
}

export function callState(cue: number): string {
  if (cue < 0) return 'Calling';
  if (cue < HOLD_CUE) return 'Working through the menu';
  if (cue < REP_CUE) return 'On hold';
  return 'Talking with Marcus';
}

export const hasAnswer = (cue: number): boolean => cue >= ANSWER_CUE;
