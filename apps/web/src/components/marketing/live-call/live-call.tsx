'use client';

import { cn } from '@dentabill/ui';
import { Play, Square } from 'lucide-react';
import * as React from 'react';

import {
  CALL_AUDIO,
  CALL_LENGTH,
  callClock,
  callState,
  clamp,
  cueIndexAt,
  CUES,
  ease,
  hasAnswer,
  loudnessAt,
  mix,
  SPEAKER_NAMES,
  timeForProgress,
} from './call-script.js';
import { drawBars } from './draw-bars.js';
import { createSky, type SkyFrame } from './sky.js';
import { prefersReducedMotion, useFrameLoop } from './use-frame-loop.js';

const CAPTIONS = [
  { text: 'It listens to the menu and presses the right keys.', from: 0.24, to: 0.42 },
  { text: 'It waits on hold for as long as it takes.', from: 0.46, to: 0.64 },
  { text: 'You get the status, the reference and the next step.', from: 0.76, to: 2 },
] as const;

const STILL_MOMENT = 30;
const WINDOW_FACING_VIEWER = 0.21;
const PHONE_WIDTH = 800;
const WAVE_BARS = 44;
const WAVE_COLOR = '#1f5eff';

export interface LiveCallProps {
  readonly title: React.ReactNode;
  readonly lede: React.ReactNode;
  readonly actions: React.ReactNode;
}

interface Scene {
  cue: number;
  time: number;
  progress: number;
  pointer: [number, number];
  aim: [number, number];
  still: boolean;
  sky: ((frame: SkyFrame) => void) | null;
  skySize: string;
}

/** The home page story: a demo call plays in a window over a moving sky, and scrolling tells it. */
export function LiveCall({ title, lede, actions }: LiveCallProps): React.ReactElement {
  const [cue, setCue] = React.useState(0);
  const [playing, setPlaying] = React.useState(false);

  const sectionRef = React.useRef<HTMLElement>(null);
  const skyRef = React.useRef<HTMLCanvasElement>(null);
  const introRef = React.useRef<HTMLDivElement>(null);
  const windowRef = React.useRef<HTMLDivElement>(null);
  const clockRef = React.useRef<HTMLTimeElement>(null);
  const waveRef = React.useRef<HTMLCanvasElement>(null);
  const captionRefs = React.useRef<(HTMLParagraphElement | null)[]>([]);
  const audioRef = React.useRef<HTMLAudioElement>(null);
  const stopRef = React.useRef<HTMLButtonElement>(null);
  const scene = React.useRef<Scene>({
    cue: 0,
    time: CUES[0]?.at ?? 0,
    progress: 0,
    pointer: [0.5, 0.5],
    aim: [0.5, 0.5],
    still: false,
    sky: null,
    skySize: '',
  });

  React.useEffect(() => {
    const state = scene.current;
    state.still = prefersReducedMotion();
    if (state.still) state.time = STILL_MOMENT;
    if (skyRef.current) state.sky = createSky(skyRef.current);
    if (state.still) return;
    const follow = (event: PointerEvent): void => {
      state.aim = [event.clientX / window.innerWidth, 1 - event.clientY / window.innerHeight];
    };
    window.addEventListener('pointermove', follow, { passive: true });
    return () => {
      window.removeEventListener('pointermove', follow);
    };
  }, []);

  React.useEffect(() => {
    if (playing) stopRef.current?.focus({ preventScroll: true });
  }, [playing]);

  const stop = (): void => {
    audioRef.current?.pause();
    setPlaying(false);
    if (scene.current.still) scene.current.time = STILL_MOMENT;
  };

  const play = async (): Promise<void> => {
    const audio = audioRef.current;
    const section = sectionRef.current;
    if (!audio || !section) return;
    audio.currentTime = 0;
    try {
      await audio.play();
    } catch {
      return;
    }
    setPlaying(true);
    const travel = section.offsetHeight - window.innerHeight;
    window.scrollTo({
      top: section.offsetTop + travel * WINDOW_FACING_VIEWER,
      behavior: scene.current.still ? 'auto' : 'smooth',
    });
  };

  const revealIntro = (): void => {
    const section = sectionRef.current;
    if (section && scene.current.progress > 0.06) window.scrollTo({ top: section.offsetTop });
  };

  const draw = (seconds: number, delta: number): void => {
    const section = sectionRef.current;
    const frame = windowRef.current;
    const intro = introRef.current;
    if (!section || !frame || !intro) return;
    const state = scene.current;
    const { innerWidth, innerHeight } = window;
    const travel = Math.max(1, section.offsetHeight - innerHeight);
    const target = clamp(-section.getBoundingClientRect().top / travel);
    state.progress = state.still
      ? target
      : mix(state.progress, target, 1 - Math.pow(0.0015, delta));
    const p = state.progress;

    if (playing) state.time = audioRef.current?.currentTime ?? state.time;
    else if (!state.still)
      state.time = timeForProgress(target) ?? (state.time + delta) % (CALL_LENGTH + 2);
    const { time } = state;

    // An update on every frame would keep interrupting the router's page transitions.
    const nextCue = cueIndexAt(time);
    if (nextCue !== state.cue) {
      state.cue = nextCue;
      setCue(nextCue);
    }
    if (clockRef.current) clockRef.current.textContent = callClock(time);

    state.pointer = [
      mix(state.pointer[0], state.aim[0], 0.04),
      mix(state.pointer[1], state.aim[1], 0.04),
    ];
    if (state.still) {
      const skySize = [innerWidth, innerHeight].join();
      if (skySize !== state.skySize) {
        state.skySize = skySize;
        state.sky?.({ time: 0, delta: 0, voice: 0, progress: 0, pointer: state.pointer });
      }
    } else {
      state.sky?.({
        time: seconds,
        delta,
        voice: loudnessAt(time),
        progress: p,
        pointer: state.pointer,
      });
    }

    const phone = innerWidth <= PHONE_WIDTH;
    const width = frame.offsetWidth;
    const height = frame.offsetHeight;
    const fit = Math.min(1, (innerWidth - 32) / width, (innerHeight - 230) / height);
    const flat = phone || state.still;
    const raised = ease(0.02, 0.2, p);
    const menu = flat ? 0 : ease(0.22, 0.32, p) * (1 - ease(0.4, 0.46, p));
    const hold = flat ? 0 : ease(0.44, 0.52, p) * (1 - ease(0.62, 0.68, p));
    const answer = flat ? 0 : ease(0.76, 0.86, p);
    const scale = fit * (mix(0.94, 1, raised) + menu * 0.16 + hold * 0.2 + answer * 0.14);
    const x = (menu * 0.06 - hold * 0.08 - answer * 0.05) * width * fit;
    const y =
      mix(innerHeight * (phone ? 0.66 : 0.49), 0, raised) +
      (menu * 0.05 + hold * 0.1 + answer * 0.03) * height * fit -
      ease(0, 0.2, p) * 8;
    const tilt = state.still ? 0 : mix(28, 0, raised);
    const turn = menu * 7 - hold * 8 - answer * 6;
    frame.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotateX(${tilt.toFixed(2)}deg) rotateY(${turn.toFixed(2)}deg) scale(${scale.toFixed(4)})`;

    const introGone = ease(0.02, 0.1, p);
    intro.style.opacity = String(1 - introGone);
    intro.style.transform = `translateY(${(-p * 500).toFixed(1)}px)`;
    intro.style.pointerEvents = introGone > 0.5 ? 'none' : 'auto';

    CAPTIONS.forEach(({ from, to }, index) => {
      const caption = captionRefs.current[index];
      if (caption)
        caption.style.opacity = String(ease(from, from + 0.04, p) * (1 - ease(to, to + 0.03, p)));
    });

    if (waveRef.current)
      drawBars(waveRef.current, WAVE_BARS, WAVE_COLOR, (index) => {
        const distance = Math.abs(index - WAVE_BARS / 2);
        const shimmer =
          0.35 + 0.65 * Math.abs(Math.sin(index * 1.9 + (state.still ? 0 : seconds * 2.4)));
        return (
          loudnessAt(Math.max(0, time - distance * 0.04)) * shimmer * (1 - distance / 30) * 0.95
        );
      });
  };

  useFrameLoop(sectionRef, draw, stop);

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="live-call"
      aria-label="How DentaBill works"
    >
      <div className="live-call-pin">
        <canvas ref={skyRef} className="live-call-sky" aria-hidden />
        <div ref={introRef} className="live-call-intro page-container" onFocus={revealIntro}>
          <h1>{title}</h1>
          <p>{lede}</p>
          <div className="action-row">
            {actions}
            <button type="button" className="listen-button" onClick={() => void play()}>
              <Play aria-hidden size={15} fill="currentColor" />
              Hear it make a call
            </button>
          </div>
        </div>

        <div className="live-call-camera" aria-hidden>
          <div ref={windowRef} className="call-window">
            <div className="call-window-bar">
              <i />
              Call to Delta Dental <span>Claim DEMO1042</span>
              <time ref={clockRef}>{callClock(CUES[0]?.at ?? 0)}</time>
            </div>
            <div className="call-window-talk">
              {CUES.slice(0, cue + 1)
                .slice(-7)
                .map(({ at, who, text }) => (
                  <div key={at} className={cn('call-message', `call-message-${who}`)}>
                    {SPEAKER_NAMES[who] ? <small>{SPEAKER_NAMES[who]}</small> : null}
                    {text}
                  </div>
                ))}
            </div>
            <div className="call-window-side">
              <strong>{callState(cue)}</strong>
              <canvas ref={waveRef} />
              <div className="call-answer" data-ready={hasAnswer(cue)}>
                <span>Next step</span>
                <strong>Follow up in 10 business days</strong>
                <span>Pending review. Reference SIM-2026-1042.</span>
              </div>
            </div>
          </div>
        </div>

        {CAPTIONS.map(({ text }, index) => (
          <p
            key={text}
            ref={(node) => {
              captionRefs.current[index] = node;
            }}
            className="live-call-caption"
          >
            <span>{text}</span>
          </p>
        ))}
      </div>

      <div className="sr-only">
        <h2>Transcript of the example call</h2>
        <p>This call is synthetic. No payer was contacted.</p>
        <ol>
          {CUES.map(({ at, who, text }) => (
            <li key={at}>
              {SPEAKER_NAMES[who] ?? 'DentaBill'}: {text}
            </li>
          ))}
        </ol>
      </div>

      <audio ref={audioRef} src={CALL_AUDIO} preload="none" onEnded={stop}>
        <track
          kind="captions"
          src="/media/dentabill-demo/call.en.vtt"
          srcLang="en"
          label="English"
        />
      </audio>
      {playing ? (
        <button ref={stopRef} type="button" className="call-stop" onClick={stop}>
          <Square aria-hidden size={13} fill="currentColor" />
          Stop the call
        </button>
      ) : null}
    </section>
  );
}
