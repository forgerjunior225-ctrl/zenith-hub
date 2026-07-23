// Browser-side procedural ambient sound generator using Web Audio API.
// No network dependency — works offline. Also supports uploaded custom music.

export type AmbientKind = "rain" | "cafe" | "forest" | "lofi" | "custom" | null;

let ctx: AudioContext | null = null;
let currentNodes: AudioNode[] = [];
let currentGain: GainNode | null = null;
let customAudio: HTMLAudioElement | null = null;

function getCtx(): AudioContext {
  if (!ctx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    ctx = new AC();
  }
  return ctx;
}

function makeNoiseBuffer(seconds: number, kind: "white" | "pink" | "brown"): AudioBuffer {
  const c = getCtx();
  const len = c.sampleRate * seconds;
  const buf = c.createBuffer(1, len, c.sampleRate);
  const data = buf.getChannelData(0);
  if (kind === "white") {
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  } else if (kind === "pink") {
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
      b6 = white * 0.115926;
    }
  } else {
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 3.5;
    }
  }
  return buf;
}

function stopProcedural() {
  currentNodes.forEach((n) => {
    try { (n as AudioScheduledSourceNode).stop?.(); } catch {}
    try { n.disconnect(); } catch {}
  });
  currentNodes = [];
  currentGain?.disconnect();
  currentGain = null;
}

function stopCustom() {
  if (customAudio) {
    customAudio.pause();
    customAudio.currentTime = 0;
    customAudio = null;
  }
}

export function stopAmbient() {
  stopProcedural();
  stopCustom();
}

export function setVolume(v: number) {
  if (currentGain) currentGain.gain.value = v;
  if (customAudio) customAudio.volume = v;
}

export function playAmbient(kind: AmbientKind, volume = 0.35) {
  stopAmbient();
  if (!kind) return;
  const c = getCtx();
  if (c.state === "suspended") c.resume();

  if (kind === "custom") return; // handled by playCustomFile

  const gain = c.createGain();
  gain.gain.value = volume;
  gain.connect(c.destination);
  currentGain = gain;

  if (kind === "rain") {
    const buf = makeNoiseBuffer(4, "white");
    const src = c.createBufferSource();
    src.buffer = buf; src.loop = true;
    const hp = c.createBiquadFilter(); hp.type = "highpass"; hp.frequency.value = 400;
    const lp = c.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 4000;
    src.connect(hp); hp.connect(lp); lp.connect(gain);
    src.start();
    currentNodes.push(src, hp, lp);
  } else if (kind === "cafe") {
    const buf = makeNoiseBuffer(6, "brown");
    const src = c.createBufferSource();
    src.buffer = buf; src.loop = true;
    const lp = c.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 900;
    src.connect(lp); lp.connect(gain);
    src.start();
    currentNodes.push(src, lp);
  } else if (kind === "forest") {
    const buf = makeNoiseBuffer(5, "pink");
    const src = c.createBufferSource();
    src.buffer = buf; src.loop = true;
    const bp = c.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 2000; bp.Q.value = 0.6;
    src.connect(bp); bp.connect(gain);
    src.start();
    currentNodes.push(src, bp);

    // Birds — random short chirps
    const chirp = () => {
      if (!currentGain) return;
      const osc = c.createOscillator();
      const g = c.createGain();
      osc.type = "sine";
      const f = 1400 + Math.random() * 1600;
      osc.frequency.setValueAtTime(f, c.currentTime);
      osc.frequency.exponentialRampToValueAtTime(f * 1.5, c.currentTime + 0.08);
      g.gain.setValueAtTime(0, c.currentTime);
      g.gain.linearRampToValueAtTime(0.15, c.currentTime + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + 0.15);
      osc.connect(g); g.connect(gain);
      osc.start();
      osc.stop(c.currentTime + 0.2);
      setTimeout(chirp, 1500 + Math.random() * 3500);
    };
    setTimeout(chirp, 1000);
  } else if (kind === "lofi") {
    // Simple looping arpeggio: Am — F — C — G
    const chords: number[][] = [
      [220, 261.63, 329.63], // A minor
      [174.61, 220, 261.63], // F
      [261.63, 329.63, 392], // C
      [196, 246.94, 293.66], // G
    ];
    let step = 0;
    const playStep = () => {
      if (!currentGain) return;
      const now = c.currentTime;
      chords[step % chords.length].forEach((f, idx) => {
        const osc = c.createOscillator();
        const g = c.createGain();
        osc.type = "triangle";
        osc.frequency.value = f;
        g.gain.setValueAtTime(0, now + idx * 0.15);
        g.gain.linearRampToValueAtTime(0.09, now + idx * 0.15 + 0.05);
        g.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.15 + 1.2);
        osc.connect(g); g.connect(gain);
        osc.start(now + idx * 0.15);
        osc.stop(now + idx * 0.15 + 1.3);
      });
      step++;
      setTimeout(playStep, 2000);
    };
    playStep();
    // Add subtle vinyl noise
    const noise = c.createBufferSource();
    noise.buffer = makeNoiseBuffer(3, "pink"); noise.loop = true;
    const ng = c.createGain(); ng.gain.value = 0.15;
    const lp = c.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 1500;
    noise.connect(lp); lp.connect(ng); ng.connect(gain);
    noise.start();
    currentNodes.push(noise, lp, ng);
  }
}

export function playCustomFile(file: File, volume = 0.5) {
  stopAmbient();
  const url = URL.createObjectURL(file);
  const a = new Audio(url);
  a.loop = true;
  a.volume = volume;
  a.play().catch(() => {});
  customAudio = a;
}
