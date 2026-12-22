// Shared by the three prototypes: the demo call, its loudness curve (30 values a second) and small helpers.
const ENV =
  'edccdcbaaaaababbaababcccdbcbbababbabbaabaaaaaa9aamrmkjeebcanf9icovwpqmhidbuuro9bdg8hwoidaaagolf998888888888asn9bskaurtqdhj767ouuuhapa8aiph9989agtfa888c9illfca99888878798uzzzzu7777766566768rk8ldrusmligb998ntoj999pna8987aqqc9899mrqnjfdb8777766668879uzzzzu88888887778llklfaapcho77cni7itqpom8etpobggged786aiffhnllklfa98877777788tzy8gzzq8tzy8fzyp8tzy8gzyp8tzy7gyyp6tyx6fyyp989989888887aasonmkaadhqtqmkkgaa8bi9rjhplc7b88fi8lsrrmom79mnhbtrg8add9fskd98878aigb77888888acaabbabbaabbbabaa88889999a997888888989aaaababbbbb9999a99999aaaa88777667789oe8wqornmrmbedglzxqaed999ca8778888hlbaaeca999gxvtf889b9999999999886665689qonotxxrqf99gfba8888888878898eqqupbkfuj69ptsq898mnmmmmi57mka8ltpowqmi8aainnki98jlicfc8a9dbbab888888778uswvhwdb8bqrlbmlb98hm7799illjoodllha88b9icd98767777777777888koddcbbhfcmxl756778888889xrnc67oahwojjecgege98hfficcciaa9cghb999aejga7666667888atqpojtuxzzs87jf8a9bddfkkca97bvsfa79baba8akmjgb89887796677778899a99azzxa99jtib9cozuqddndgoqrlie8ahkrtka98787c83upde63ca7ug7b888bbaeda9bed99bcfghca9788iqskab8778aaba888877766656679ssqd8kvqf98a887sporl98hupkhaadd9a888888899999999aadcdddffffddccb';
const LENGTH = 36.4;
const CUES = [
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
const NAMES = {
  menu: 'Phone menu',
  key: 'DentaBill',
  hold: 'DentaBill',
  rep: 'Marcus, Delta Dental',
  agent: 'DentaBill',
};
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a, b, t) => a + (b - a) * t;
const ease = (a, b, x) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s) => document.querySelector(s);
/** The recording has a quiet music bed, so anything under a third counts as silence. */
const level = (t) =>
  clamp((parseInt(ENV[clamp(Math.floor(t * 30), 0, ENV.length - 1)], 36) / 35 - 0.33) / 0.67);
const cueAt = (t) => CUES.findLastIndex((c) => c.at <= t);
/** Hold time is shown fast-forwarded: 18 minutes pass during the 2.4 s of hold music. */
const clock = (t) => {
  const s = Math.floor(t < 15.3 ? t : t < 17.7 ? 15 + ((t - 15.3) / 2.4) * 1080 : 1095 + t - 17.7);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};

/** The call plays silently on a loop until someone presses play; then the audio drives the clock. */
const call = { t: still ? 30 : 0, sound: false, audio: new Audio('call.mp3') };
call.audio.preload = 'none';
call.tick = (dt) => {
  if (call.sound) call.t = call.audio.currentTime;
  else if (!still) call.t = (call.t + dt) % (LENGTH + 2);
};
call.stop = () => {
  call.sound = false;
  call.audio.pause();
  if (still) call.t = 30;
  paint();
};
call.toggle = async () => {
  if (call.sound) return call.stop();
  call.audio.currentTime = 0;
  try {
    await call.audio.play();
    call.sound = true;
  } catch {
    call.sound = false;
  }
  paint();
};
call.audio.onended = call.stop;
function paint() {
  for (const b of document.querySelectorAll('[data-play]')) {
    b.setAttribute('aria-pressed', call.sound);
    b.querySelector('span').textContent = call.sound ? 'Stop the call' : 'Hear it make a call';
  }
}
document.addEventListener('click', (e) => {
  if (e.target.closest('[data-play]')) call.toggle();
});

/** 0 when a tall section reaches the top of the screen, 1 when its last screen is showing. */
const progress = (el) =>
  clamp(-el.getBoundingClientRect().top / Math.max(1, el.offsetHeight - innerHeight));
function loop(draw) {
  let last = performance.now();
  const f = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!document.hidden) {
      call.tick(dt);
      draw(now / 1000, dt);
    }
    requestAnimationFrame(f);
  };
  requestAnimationFrame(f);
}
