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

function triggerPaperRustle(ctx, startOffset, duration, startFreq, endFreq, peakGain) {
  const now = ctx.currentTime + startOffset;
  const bufferSize = Math.floor(ctx.sampleRate * duration);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);

  // Smooth filtered noise envelope for natural paper fiber texture
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const bandpass = ctx.createBiquadFilter();
  bandpass.type = 'bandpass';
  bandpass.Q.setValueAtTime(1.5, now);
  bandpass.frequency.setValueAtTime(startFreq, now);
  bandpass.frequency.exponentialRampToValueAtTime(endFreq, now + duration);

  const highshelf = ctx.createBiquadFilter();
  highshelf.type = 'highpass';
  highshelf.frequency.setValueAtTime(450, now);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(peakGain, now + duration * 0.25);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  noise.connect(bandpass);
  bandpass.connect(highshelf);
  highshelf.connect(gain);
  gain.connect(ctx.destination);

  noise.start(now);
  noise.stop(now + duration);
}

export function playPaperOpenSound() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    // Flap slide + crisp letter unfold
    triggerPaperRustle(ctx, 0, 0.16, 750, 1750, 0.28);
    triggerPaperRustle(ctx, 0.11, 0.26, 1100, 2500, 0.34);
  } catch {
    // Ignore audio errors if blocked by browser
  }
}
