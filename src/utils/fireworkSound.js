import confetti from 'canvas-confetti';

let sharedAudioCtx = null;

function getAudioContext() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

function triggerSkyBloom(ctx, startOffset = 0, intensity = 1) {
  const now = ctx.currentTime + startOffset;

  // 1. Soft rising launch whoosh
  const whistle = ctx.createOscillator();
  const whistleGain = ctx.createGain();
  whistle.type = 'sine';
  whistle.frequency.setValueAtTime(380, now);
  whistle.frequency.exponentialRampToValueAtTime(920, now + 0.16);

  whistleGain.gain.setValueAtTime(0.001, now);
  whistleGain.gain.exponentialRampToValueAtTime(0.08 * intensity, now + 0.05);
  whistleGain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);

  whistle.connect(whistleGain);
  whistleGain.connect(ctx.destination);
  whistle.start(now);
  whistle.stop(now + 0.18);

  // 2. Warm, round sky-boom
  const boomTime = now + 0.14;
  const boom = ctx.createOscillator();
  const boomGain = ctx.createGain();
  boom.type = 'sine';
  boom.frequency.setValueAtTime(105, boomTime);
  boom.frequency.exponentialRampToValueAtTime(32, boomTime + 0.55);

  boomGain.gain.setValueAtTime(0.001, boomTime);
  boomGain.gain.exponentialRampToValueAtTime(0.45 * intensity, boomTime + 0.03);
  boomGain.gain.exponentialRampToValueAtTime(0.001, boomTime + 0.62);

  boom.connect(boomGain);
  boomGain.connect(ctx.destination);
  boom.start(boomTime);
  boom.stop(boomTime + 0.65);

  // 3. Soft low-passed air bloom (replaces harsh crackle)
  const bufferSize = Math.floor(ctx.sampleRate * 0.75);
  const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const output = noiseBuffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    output[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.24));
  }

  const noise = ctx.createBufferSource();
  noise.buffer = noiseBuffer;

  const lowpass = ctx.createBiquadFilter();
  lowpass.type = 'lowpass';
  lowpass.frequency.setValueAtTime(680, boomTime);

  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(0.24 * intensity, boomTime);
  noiseGain.gain.exponentialRampToValueAtTime(0.001, boomTime + 0.72);

  noise.connect(lowpass);
  lowpass.connect(noiseGain);
  noiseGain.connect(ctx.destination);
  noise.start(boomTime);
  noise.stop(boomTime + 0.75);

  // 4. Shimmering star-sparkle chimes
  const sparkleFreqs = [1318.5, 1567.98, 1975.53, 2349.32];
  sparkleFreqs.forEach((freq, idx) => {
    const t = boomTime + 0.06 + idx * 0.07;
    const chime = ctx.createOscillator();
    const chimeGain = ctx.createGain();
    chime.type = 'sine';
    chime.frequency.setValueAtTime(freq, t);

    chimeGain.gain.setValueAtTime(0.001, t);
    chimeGain.gain.exponentialRampToValueAtTime(0.06 * intensity, t + 0.015);
    chimeGain.gain.exponentialRampToValueAtTime(0.0008, t + 0.32);

    chime.connect(chimeGain);
    chimeGain.connect(ctx.destination);
    chime.start(t);
    chime.stop(t + 0.35);
  });
}

export function playFireworkSound() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    triggerSkyBloom(ctx, 0, 0.85);
    triggerSkyBloom(ctx, 0.14, 0.75);
    triggerSkyBloom(ctx, 0.28, 1.0);
  } catch {
    // Ignore audio errors if blocked by browser
  }
}

export function launchFireworks() {
  playFireworkSound();
  const colors = ['#FB7185', '#FB923C', '#FBBF24', '#34D399', '#38BDF8', '#818CF8', '#C084FC'];

  confetti({
    particleCount: 65,
    angle: 60,
    spread: 60,
    origin: { x: 0.08, y: 0.85 },
    colors,
  });

  confetti({
    particleCount: 65,
    angle: 120,
    spread: 60,
    origin: { x: 0.92, y: 0.85 },
    colors,
  });

  setTimeout(() => {
    confetti({
      particleCount: 80,
      spread: 95,
      origin: { x: 0.5, y: 0.45 },
      colors,
    });
  }, 180);
}
