/*
 * 8비트 배경 음악. 효과음(sound.ts)처럼 파일 없이 Web Audio 로 합성한다.
 *
 * 16마디(약 29초)를 16분음표 단위(step)로 조금씩 앞서 예약하며 반복한다.
 * 곡을 바꾸려면 SONG 의 화음과 멜로디만 고치면 된다.
 */

import { getContext } from "./sound";

const BPM = 132;
const STEP_SECONDS = 60 / BPM / 4;
const STEPS_PER_BAR = 16;

/* 전체 음량. 효과음(최대 0.18)보다 작게 깐다. */
export const BGM_VOLUME = 0.15;

/* 위급 단계별 빠르기 배율: 평소, 바닥 가득 참, 벨트 정체 */
export const BGM_TEMPOS = [1, 1.2, 1.45];

/* 예약 주기(ms)와 미리 예약해 둘 시간(초) */
const TICK_MS = 50;
const LOOKAHEAD = 0.2;

const CHORDS: Record<string, [string, string, string]> = {
  C: ["C", "E", "G"],
  G: ["G", "B", "D"],
  Am: ["A", "C", "E"],
  F: ["F", "A", "C"],
};

/* 한 줄이 한 마디: [화음, 8분음표 8개]. "-" 는 앞 음을 끌고, "." 은 쉰다. */
const SONG: [string, string][] = [
  ["C", "E5 . G5 E5 C5 - D5 E5"],
  ["G", "D5 - B4 D5 G5 - . ."],
  ["Am", "C5 . E5 C5 A4 - C5 E5"],
  ["F", "F5 E5 D5 C5 A4 - . ."],
  ["C", "E5 . G5 E5 C6 - B5 G5"],
  ["G", "D5 - G5 B5 A5 G5 D5 ."],
  ["F", "A5 - F5 A5 G5 F5 E5 D5"],
  ["G", "D5 E5 D5 B4 G4 - . ."],

  ["Am", "A5 - - E5 A5 B5 C6 -"],
  ["F", "A5 - - F5 C5 - F5 A5"],
  ["C", "G5 - - E5 G5 A5 G5 E5"],
  ["G", "D5 - - . G5 - D5 -"],
  ["Am", "C5 D5 E5 - A5 - E5 -"],
  ["F", "F5 E5 F5 - A5 - C6 -"],
  ["G", "B5 - A5 G5 D5 - G5 -"],
  ["G", "B5 A5 G5 D5 B4 D5 G5 ."],
];

const MELODY = SONG.map(([, notes]) => notes.split(" "));

export const SONG_STEPS = SONG.length * STEPS_PER_BAR;
export const SONG_SECONDS = SONG_STEPS * STEP_SECONDS;

const SEMITONES: Record<string, number> = {
  C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11,
};

/* "A4" → 440 */
export function noteFrequency(note: string) {
  const midi =
    SEMITONES[note[0]] + (Number(note.slice(1)) + 1) * 12;

  return 440 * 2 ** ((midi - 69) / 12);
}

type Tools = { pulse: PeriodicWave; noise: AudioBuffer };

const toolsCache = new WeakMap<BaseAudioContext, Tools>();

function getTools(ctx: BaseAudioContext): Tools {
  let tools = toolsCache.get(ctx);

  if (!tools) {
    /* 게임기 느낌이 나는 25% 펄스파 */
    const real = new Float32Array(32);
    const imag = new Float32Array(32);

    for (let n = 1; n < real.length; n++) {
      real[n] =
        (2 / (n * Math.PI)) * Math.sin(n * Math.PI * 0.25);
    }

    const noise = ctx.createBuffer(
      1,
      Math.ceil(ctx.sampleRate * 0.2),
      ctx.sampleRate
    );
    const data = noise.getChannelData(0);

    for (let i = 0; i < data.length; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    tools = {
      pulse: ctx.createPeriodicWave(real, imag),
      noise,
    };
    toolsCache.set(ctx, tools);
  }

  return tools;
}

function playTone(
  ctx: BaseAudioContext,
  out: AudioNode,
  wave: "pulse" | "triangle",
  frequency: number,
  time: number,
  duration: number,
  volume: number
) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  if (wave === "pulse") {
    osc.setPeriodicWave(getTools(ctx).pulse);
  } else {
    osc.type = wave;
  }

  osc.frequency.value = frequency;
  osc.connect(gain);
  gain.connect(out);

  /* 시작과 끝을 짧게 깎아 틱 소리를 막는다 */
  gain.gain.setValueAtTime(0, time);
  gain.gain.linearRampToValueAtTime(volume, time + 0.005);
  gain.gain.linearRampToValueAtTime(
    volume * 0.6,
    time + duration - 0.02
  );
  gain.gain.linearRampToValueAtTime(0, time + duration);

  osc.start(time);
  osc.stop(time + duration);
}

function playKick(
  ctx: BaseAudioContext,
  out: AudioNode,
  time: number
) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "triangle";
  osc.frequency.setValueAtTime(150, time);
  osc.frequency.exponentialRampToValueAtTime(45, time + 0.1);
  osc.connect(gain);
  gain.connect(out);

  gain.gain.setValueAtTime(0.5, time);
  gain.gain.exponentialRampToValueAtTime(0.001, time + 0.14);

  osc.start(time);
  osc.stop(time + 0.14);
}

function playNoise(
  ctx: BaseAudioContext,
  out: AudioNode,
  time: number,
  duration: number,
  cutoff: number,
  volume: number
) {
  const source = ctx.createBufferSource();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  source.buffer = getTools(ctx).noise;
  filter.type = "highpass";
  filter.frequency.value = cutoff;

  source.connect(filter);
  filter.connect(gain);
  gain.connect(out);

  gain.gain.setValueAtTime(volume, time);
  gain.gain.exponentialRampToValueAtTime(0.001, time + duration);

  source.start(time);
  source.stop(time + duration);
}

/* step 번째 16분음표에서 시작하는 소리를 모두 예약한다 */
export function scheduleStep(
  ctx: BaseAudioContext,
  out: AudioNode,
  step: number,
  time: number,
  stepSeconds = STEP_SECONDS
) {
  const bar = Math.floor(step / STEPS_PER_BAR);
  const inBar = step % STEPS_PER_BAR;
  const chord = CHORDS[SONG[bar][0]];
  const eighth = inBar / 2;

  if (Number.isInteger(eighth)) {
    /* 멜로디 */
    const notes = MELODY[bar];
    const note = notes[eighth];

    if (note !== "-" && note !== ".") {
      let length = 1;

      while (notes[eighth + length] === "-") {
        length++;
      }

      playTone(
        ctx,
        out,
        "pulse",
        noteFrequency(note),
        time,
        length * 2 * stepSeconds * 0.9,
        0.3
      );
    }

    /* 베이스: 근음, 5음, 한 옥타브 위 */
    const [tone, octave] = (
      [
        [0, 2], [0, 2], [0, 3], [0, 2],
        [2, 2], [0, 2], [0, 3], [2, 2],
      ] as const
    )[eighth];

    playTone(
      ctx,
      out,
      "triangle",
      noteFrequency(chord[tone] + octave),
      time,
      2 * stepSeconds * 0.8,
      0.5
    );

    /* 엇박 하이햇 */
    if (eighth % 2 === 1) {
      playNoise(ctx, out, time, 0.04, 7000, 0.12);
    }
  }

  /* 화음: 앞 8마디는 엇박으로만, 뒤 8마디는 촘촘하게 */
  if (bar >= 8 || inBar % 4 === 2) {
    playTone(
      ctx,
      out,
      "pulse",
      noteFrequency(chord[inBar % 3] + 4),
      time,
      stepSeconds * 0.8,
      0.1
    );
  }

  if (inBar % 8 === 0) {
    playKick(ctx, out, time);
  } else if (inBar % 8 === 4) {
    playNoise(ctx, out, time, 0.12, 1500, 0.25);
  }
}

let step = 0;
let urgency = 0;
let tempo = BGM_TEMPOS[0];
let current: {
  out: GainNode;
  timer: ReturnType<typeof setInterval>;
} | null = null;

/* 멈췄던 곳부터 이어서 튼다 */
export function startBgm() {
  if (current || typeof AudioContext === "undefined") {
    return;
  }

  const ctx = getContext();
  const out = ctx.createGain();

  out.gain.value = BGM_VOLUME;
  out.connect(ctx.destination);

  /* 박자 첫머리부터 이어지게 */
  step -= step % 4;

  let nextTime = ctx.currentTime + 0.05;

  const tick = () => {
    /* 타이머가 밀렸으면 지난 소리를 몰아서 내지 않는다 */
    if (nextTime < ctx.currentTime) {
      nextTime = ctx.currentTime + 0.05;
    }

    while (nextTime < ctx.currentTime + LOOKAHEAD) {
      /* 빠르기는 박자 첫머리에서만 바꿔 어색하지 않게 한다 */
      if (step % 4 === 0) {
        tempo = BGM_TEMPOS[urgency];
      }

      const stepSeconds = STEP_SECONDS / tempo;

      scheduleStep(ctx, out, step, nextTime, stepSeconds);
      step = (step + 1) % SONG_STEPS;
      nextTime += stepSeconds;
    }
  };

  tick();

  current = { out, timer: setInterval(tick, TICK_MS) };
}

export function stopBgm() {
  if (!current) {
    return;
  }

  const { out, timer } = current;

  current = null;
  clearInterval(timer);

  /* 이미 예약된 소리까지 부드럽게 줄인 뒤 끊는다 */
  out.gain.setTargetAtTime(0, out.context.currentTime, 0.02);
  setTimeout(() => out.disconnect(), 300);
}

/* 위급 단계(BGM_TEMPOS 의 순서)에 맞춰 빠르기를 바꾼다. 매 프레임 불러도 된다. */
export function setBgmUrgency(level: 0 | 1 | 2) {
  urgency = level;
}

/* 다음 재생을 곡 처음부터, 평소 빠르기로 시작한다 */
export function rewindBgm() {
  step = 0;
  urgency = 0;
}
