let sharedCtx = null;

function getAudioContext() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedCtx) {
    sharedCtx = new AudioCtx();
  }
  if (sharedCtx.state === 'suspended') {
    sharedCtx.resume().catch(() => {});
  }
  return sharedCtx;
}

function triggerSingleBubble(ctx, startOffset, startFreq, endFreq, duration, peakGain) {
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(startFreq, now);
  osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(peakGain, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.01);
}

export function playBubbleSound() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    // Main crystal water-bubble rise + tiny secondary bubble
    triggerSingleBubble(ctx, 0, 380, 960, 0.095, 0.28);
    triggerSingleBubble(ctx, 0.065, 580, 1320, 0.075, 0.16);
  } catch {
    // Ignore audio errors if blocked by browser
  }
}

export function playPhotoSwitchSound(direction = 'next') {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const isNext = direction === 'next';

    // Soft airy slide
    const duration = 0.08;
    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.setValueAtTime(1.8, now);
    filter.frequency.setValueAtTime(isNext ? 700 : 1200, now);
    filter.frequency.exponentialRampToValueAtTime(isNext ? 1400 : 650, now + duration);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.001, now);
    noiseGain.gain.linearRampToValueAtTime(0.14, now + 0.015);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + duration);

    // Delicate crystal tap
    triggerSingleBubble(ctx, 0.01, isNext ? 660 : 820, isNext ? 880 : 620, 0.045, 0.12);
  } catch {
    // Ignore audio errors if blocked by browser
  }
}
