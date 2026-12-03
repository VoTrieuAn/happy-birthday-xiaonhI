import { Volume2, VolumeX } from 'lucide-react';
import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';

// [melodyFreq, durationSec, optionalBassChordFreqs] — Happy Birthday in F major
const MELODY_SCORE = [
  [261.63, 0.36, null],
  [261.63, 0.26, null],
  [293.66, 0.56, [174.61, 220.0]], // F
  [261.63, 0.56, null],
  [349.23, 0.56, [174.61, 220.0]],
  [329.63, 1.05, [130.81, 196.0, 233.08]], // C7

  [261.63, 0.36, null],
  [261.63, 0.26, null],
  [293.66, 0.56, [130.81, 196.0]], // C7
  [261.63, 0.56, null],
  [392.0, 0.56, [196.0, 233.08]],
  [349.23, 1.05, [174.61, 220.0, 261.63]], // F

  [261.63, 0.36, null],
  [261.63, 0.26, null],
  [523.25, 0.56, [174.61, 220.0]], // F
  [440.0, 0.56, null],
  [349.23, 0.56, [233.08, 293.66]], // Bb
  [329.63, 0.56, null],
  [293.66, 0.95, [233.08, 293.66]],

  [466.16, 0.36, null],
  [466.16, 0.26, null],
  [440.0, 0.56, [174.61, 261.63]], // F/C
  [349.23, 0.56, [130.81, 196.0]], // C7
  [392.0, 0.56, null],
  [349.23, 1.25, [174.61, 220.0, 261.63]], // F
];

const MusicPlayer = forwardRef(function MusicPlayer(_, ref) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  const ctxRef = useRef(null);
  const busRef = useRef(null);
  const timerRef = useRef(null);
  const playingRef = useRef(false);
  const useFallbackRef = useRef(false);

  const stopSynth = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const ensureAudioBus = () => {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;

    if (!ctxRef.current) {
      const ctx = new AudioContextClass();
      const master = ctx.createGain();
      master.gain.value = 0.85;

      const warmthFilter = ctx.createBiquadFilter();
      warmthFilter.type = 'lowpass';
      warmthFilter.frequency.value = 1800;

      // Subtle music-box echo
      const delay = ctx.createDelay();
      delay.delayTime.value = 0.26;
      const delayFeedback = ctx.createGain();
      delayFeedback.gain.value = 0.22;
      const delayWet = ctx.createGain();
      delayWet.gain.value = 0.28;

      warmthFilter.connect(master);
      warmthFilter.connect(delay);
      delay.connect(delayFeedback);
      delayFeedback.connect(delay);
      delay.connect(delayWet);
      delayWet.connect(master);
      master.connect(ctx.destination);

      ctxRef.current = ctx;
      busRef.current = warmthFilter;
    }

    if (ctxRef.current.state === 'suspended') {
      ctxRef.current.resume().catch(() => {});
    }
    return { ctx: ctxRef.current, target: busRef.current };
  };

  const playWarmNote = (ctx, target, freq, duration, peakGain) => {
    const now = ctx.currentTime;

    const fundamental = ctx.createOscillator();
    fundamental.type = 'sine';
    fundamental.frequency.setValueAtTime(freq, now);

    // Gentle octave overtone for celesta shimmer
    const overtone = ctx.createOscillator();
    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(freq * 2, now);

    const overtoneGain = ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.16, now);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0008, now);
    env.gain.linearRampToValueAtTime(peakGain, now + 0.025);
    env.gain.exponentialRampToValueAtTime(peakGain * 0.45, now + duration * 0.4);
    env.gain.exponentialRampToValueAtTime(0.0008, now + duration * 1.15);

    fundamental.connect(env);
    overtone.connect(overtoneGain);
    overtoneGain.connect(env);
    env.connect(target);

    fundamental.start(now);
    overtone.start(now);
    fundamental.stop(now + duration * 1.2);
    overtone.stop(now + duration * 1.2);
  };

  const playSynthLoop = (index = 0) => {
    if (!playingRef.current) return;

    const audio = ensureAudioBus();
    if (!audio) return;

    const [freq, duration, chord] = MELODY_SCORE[index % MELODY_SCORE.length];
    playWarmNote(audio.ctx, audio.target, freq, duration, 0.24);

    if (chord) {
      chord.forEach((chordFreq) => {
        playWarmNote(audio.ctx, audio.target, chordFreq, duration * 1.35, 0.075);
      });
    }

    const nextIndex = (index + 1) % MELODY_SCORE.length;
    const gapMs = nextIndex === 0 ? 1100 : duration * 1000;
    timerRef.current = setTimeout(() => playSynthLoop(nextIndex), gapMs);
  };

  const startPlayback = async () => {
    if (playingRef.current) return;
    playingRef.current = true;
    setIsPlaying(true);

    if (!useFallbackRef.current && audioRef.current) {
      try {
        await audioRef.current.play();
        return;
      } catch {
        useFallbackRef.current = true;
      }
    }
    playSynthLoop(0);
  };

  const stopPlayback = () => {
    playingRef.current = false;
    setIsPlaying(false);
    if (audioRef.current) {
      audioRef.current.pause();
    }
    stopSynth();
  };

  const togglePlayback = () => {
    if (playingRef.current) {
      stopPlayback();
    } else {
      startPlayback();
    }
  };

  useImperativeHandle(ref, () => ({
    start: startPlayback,
    stop: stopPlayback,
  }));

  useEffect(() => {
    const audio = new Audio('/music/happy-birthday.mp3');
    audio.loop = true;
    audio.volume = 1.0;
    audio.addEventListener('error', () => {
      useFallbackRef.current = true;
    });
    audioRef.current = audio;

    return () => {
      stopPlayback();
    };
  }, []);

  return (
    <button
      type="button"
      onClick={togglePlayback}
      aria-label={isPlaying ? 'Tắt nhạc nền sinh nhật' : 'Bật nhạc nền sinh nhật'}
      title={isPlaying ? 'Tắt nhạc nền' : 'Bật nhạc nền'}
      className="fixed right-4 bottom-4 z-40 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-white/80 bg-white/85 text-[#0284C7] shadow-[0_10px_30px_rgba(14,116,144,0.22)] backdrop-blur-md transition-transform duration-200 hover:scale-105 active:scale-95 sm:right-6 sm:bottom-6"
    >
      {isPlaying ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5 text-[#475569]" />}
    </button>
  );
});

export default MusicPlayer;
