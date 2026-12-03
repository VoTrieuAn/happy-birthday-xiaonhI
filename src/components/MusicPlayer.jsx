import { Volume2, VolumeX } from 'lucide-react';
import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';

// Gentle music-box frequencies for "Happy Birthday"
const MELODY_NOTES = [
  [261.63, 0.35], [261.63, 0.25], [293.66, 0.55], [261.63, 0.55], [349.23, 0.55], [329.63, 1.0],
  [261.63, 0.35], [261.63, 0.25], [293.66, 0.55], [261.63, 0.55], [392.0, 0.55], [349.23, 1.0],
  [261.63, 0.35], [261.63, 0.25], [523.25, 0.55], [440.0, 0.55], [349.23, 0.55], [329.63, 0.55], [293.66, 0.9],
  [466.16, 0.35], [466.16, 0.25], [440.0, 0.55], [349.23, 0.55], [392.0, 0.55], [349.23, 1.15],
];

const MusicPlayer = forwardRef(function MusicPlayer(_, ref) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  const ctxRef = useRef(null);
  const timerRef = useRef(null);
  const playingRef = useRef(false);
  const useFallbackRef = useRef(false);

  const stopSynth = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const playSynthLoop = (index = 0) => {
    if (!playingRef.current) return;

    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    if (!ctxRef.current) {
      ctxRef.current = new AudioContextClass();
    }
    const ctx = ctxRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    const [freq, duration] = MELODY_NOTES[index % MELODY_NOTES.length];
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.09, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + duration * 0.92);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration);

    const nextIndex = (index + 1) % MELODY_NOTES.length;
    const gapMs = nextIndex === 0 ? 1200 : duration * 1000;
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
    audio.volume = 0.5;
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
      className="fixed right-4 bottom-4 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-[#FBBF24]/35 bg-[#16193B]/90 text-[#FBBF24] shadow-[0_10px_30px_rgba(0,0,0,0.45)] backdrop-blur-md transition-transform duration-200 hover:scale-105 active:scale-95 sm:right-6 sm:bottom-6"
    >
      {isPlaying ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5 text-[#E2D9F3]" />}
    </button>
  );
});

export default MusicPlayer;
