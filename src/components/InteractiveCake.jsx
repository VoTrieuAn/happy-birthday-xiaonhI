import confetti from 'canvas-confetti';
import { motion } from 'framer-motion';
import { Flame, Mic, RotateCcw, Sparkles } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { playFireworkSound } from '../utils/fireworkSound';

export default function InteractiveCake() {
  const [candlesLit, setCandlesLit] = useState(true);
  const [listeningMic, setListeningMic] = useState(false);
  const [micError, setMicError] = useState('');
  const streamRef = useRef(null);
  const rafRef = useRef(null);
  const audioCtxRef = useRef(null);

  const stopMic = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => { });
      audioCtxRef.current = null;
    }
    setListeningMic(false);
  };

  useEffect(() => stopMic, []);

  const blowOutCandles = () => {
    if (!candlesLit) return;
    stopMic();
    setCandlesLit(false);
    playFireworkSound();
    confetti({
      particleCount: 110,
      spread: 85,
      origin: { y: 0.58 },
      colors: ['#FBBF24', '#FB7185', '#F97316', '#FEFCE8', '#A5B4FC'],
    });
  };

  const relightCandles = () => {
    setCandlesLit(true);
    setMicError('');
  };

  const startMicBlowDetection = async () => {
    setMicError('');
    if (!navigator.mediaDevices?.getUserMedia) {
      setMicError('Trình duyệt chưa hỗ trợ micro — bạn bấm nút "Ước & Thổi nến" nhé.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      setListeningMic(true);

      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      const data = new Uint8Array(analyser.frequencyBinCount);
      const checkVolume = () => {
        analyser.getByteFrequencyData(data);
        const avg = data.reduce((sum, val) => sum + val, 0) / data.length;
        if (avg > 48) {
          blowOutCandles();
          return;
        }
        rafRef.current = requestAnimationFrame(checkVolume);
      };
      rafRef.current = requestAnimationFrame(checkVolume);
    } catch {
      setMicError('Chưa có quyền dùng micro — bạn bấm nút "Ước & Thổi nến" nhé.');
      stopMic();
    }
  };

  return (
    <section id="cake-section" className="relative z-10 mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24">
      <div className="rounded-3xl border border-white/80 bg-white/75 p-6 text-center shadow-[0_24px_60px_rgba(14,116,144,0.16)] backdrop-blur-md sm:p-10">
        <h2 className="font-display text-4xl font-bold text-[#0C2D48] sm:text-5xl">
          Chiếc bánh sinh nhật tuổi mới
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#1E4E68] sm:text-base">
          Nhắm mắt lại, nghĩ về một điều ước thật đẹp rồi thổi tắt nến nhé.
        </p>

        {/* SVG Birthday Cake */}
        <div className="my-8 flex justify-center">
          <svg
            viewBox="0 0 280 220"
            className="h-52 w-64 sm:h-60 sm:w-72"
            role="img"
            aria-label={candlesLit ? 'Bánh sinh nhật đang thắp nến' : 'Bánh sinh nhật đã thổi nến'}
          >
            {/* Plate */}
            <ellipse cx="140" cy="196" rx="115" ry="14" fill="#E0F2FE" stroke="#0284C7" strokeOpacity="0.45" strokeWidth="2" />

            {/* Bottom tier */}
            <rect x="52" y="132" width="176" height="58" rx="14" fill="#FB7185" />
            <path d="M52 146 Q74 160 96 146 T140 146 T184 146 T228 146 L228 132 Q228 132 214 132 L66 132 Q52 132 52 132 Z" fill="#FFFFFF" />

            {/* Top tier */}
            <rect x="78" y="84" width="124" height="50" rx="12" fill="#F97316" />
            <path d="M78 96 Q98 108 118 96 T158 96 T202 96 L202 84 L78 84 Z" fill="#FFFFFF" />

            {/* Decorative dots */}
            {[95, 120, 140, 160, 185].map((cx, i) => (
              <circle key={i} cx={cx} cy="168" r="3.5" fill="#FDE68A" />
            ))}

            {/* 3 Candles */}
            {[105, 140, 175].map((cx, idx) => (
              <g key={cx}>
                <rect x={cx - 5} y="46" width="10" height="38" rx="4" fill={idx === 1 ? '#F59E0B' : '#38BDF8'} />
                <line x1={cx} y1="40" x2={cx} y2="46" stroke="#0C2D48" strokeWidth="2" strokeLinecap="round" />
                {candlesLit ? (
                  <g className="animate-flicker" style={{ animationDelay: `${idx * 0.22}s` }}>
                    <ellipse cx={cx} cy="30" rx="6.5" ry="11" fill="#F59E0B" fillOpacity="0.35" />
                    <path
                      d={`M${cx} 19 C${cx + 5} 26, ${cx + 5} 35, ${cx} 38 C${cx - 5} 35, ${cx - 5} 26, ${cx} 19 Z`}
                      fill="#F59E0B"
                    />
                    <path
                      d={`M${cx} 25 C${cx + 2.5} 29, ${cx + 2.5} 34, ${cx} 36 C${cx - 2.5} 34, ${cx - 2.5} 29, ${cx} 25 Z`}
                      fill="#FEFCE8"
                    />
                  </g>
                ) : (
                  <motion.path
                    initial={{ opacity: 0.7, y: 0 }}
                    animate={{ opacity: 0, y: -14 }}
                    transition={{ duration: 1.4, ease: 'easeOut' }}
                    d={`M${cx} 38 Q${cx + 4} 30 ${cx - 2} 22`}
                    stroke="#0284C7"
                    strokeWidth="2"
                    strokeLinecap="round"
                    fill="none"
                  />
                )}
              </g>
            ))}
          </svg>
        </div>

        {/* Controls */}
        {candlesLit ? (
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={blowOutCandles}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#0284C7] px-6 py-3 text-base font-semibold text-white shadow-[0_12px_28px_rgba(2,132,199,0.28)] transition-all hover:bg-[#0369A1] active:scale-[0.98] sm:w-auto"
            >
              <Flame className="h-4 w-4" />
              <span>Ước & Thổi nến</span>
            </button>

            <button
              type="button"
              onClick={listeningMic ? stopMic : startMicBlowDetection}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-[#7DD3FC] bg-white/80 px-5 py-3 text-sm font-medium text-[#0C2D48] transition-colors hover:border-[#0284C7] sm:w-auto"
            >
              <Mic className={`h-4 w-4 ${listeningMic ? 'animate-pulse text-[#E11D48]' : 'text-[#0284C7]'}`} />
              <span>{listeningMic ? 'Đang nghe... hãy thổi vào mic!' : 'Thổi qua Micro'}</span>
            </button>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <div className="mx-auto inline-flex items-center gap-2 rounded-2xl border border-[#0284C7]/30 bg-[#E0F2FE] px-5 py-3 text-sm font-medium text-[#0C2D48] sm:text-base">
              <span>Điều ước đã được gửi lên bầu trời rồi nhé! ❤️</span>
            </div>
            <div>
              <button
                type="button"
                onClick={relightCandles}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-sm text-[#0369A1] transition-colors hover:text-[#0C2D48]"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Thắp lại nến</span>
              </button>
            </div>
          </motion.div>
        )}

        {micError && (
          <p className="mt-3 text-xs text-[#9F1239] sm:text-sm">{micError}</p>
        )}
      </div>
    </section>
  );
}
