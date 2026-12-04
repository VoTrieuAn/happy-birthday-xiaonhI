import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { RECIPIENT } from '../data/birthdayData';

const BALLOONS = [
  { id: 'b1', color: '#FB7185', left: '6%' },
  { id: 'b2', color: '#FB923C', left: '20%' },
  { id: 'b3', color: '#FBBF24', left: '34%' },
  { id: 'b4', color: '#34D399', left: '48%' },
  { id: 'b5', color: '#38BDF8', left: '62%' },
  { id: 'b6', color: '#818CF8', left: '76%' },
  { id: 'b7', color: '#C084FC', left: '89%' },
];

export default function HeroSection() {
  return (
    <header className="relative z-10 flex min-h-[88dvh] flex-col items-center justify-center overflow-hidden px-4 pt-16 pb-12 text-center sm:px-6">
      {/* 7 colorful balloons floating up sequentially from left to right and resting at the top */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-6 overflow-visible sm:top-10">
        {BALLOONS.map((balloon, idx) => (
          <motion.div
            key={balloon.id}
            style={{ left: balloon.left }}
            initial={{ y: '75vh', opacity: 0 }}
            animate={{ y: (idx % 2 === 0 ? 0 : 14), opacity: 0.92 }}
            transition={{
              duration: 1.6,
              delay: idx * 0.22,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute top-0"
          >
            <svg
              viewBox="0 0 60 110"
              className="animate-float-slow h-20 w-11 sm:h-28 sm:w-16"
              style={{ animationDelay: `${idx * 0.45}s` }}
              fill="none"
            >
              <ellipse cx="30" cy="34" rx="22" ry="28" fill={balloon.color} fillOpacity="0.9" />
              <ellipse
                cx="22"
                cy="24"
                rx="5"
                ry="9"
                fill="#FFFFFF"
                fillOpacity="0.48"
                transform="rotate(-18 22 24)"
              />
              <path
                d="M30 62c-3 14 5 26-2 44"
                stroke="#0369A1"
                strokeOpacity="0.45"
                strokeWidth="1.5"
              />
            </svg>
          </motion.div>
        ))}
      </div>

      {/* Rising "05" (left) and "12" (right) flanking numbers */}
      <motion.div
        aria-hidden="true"
        initial={{ y: 90, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute top-36 left-4 z-0 select-none sm:top-1/2 sm:left-8 sm:-translate-y-1/2 lg:left-24"
      >
        <span className="font-display animate-float-slow block text-5xl font-bold text-[#0284C7]/20 drop-shadow-[0_8px_24px_rgba(255,255,255,0.65)] sm:text-8xl lg:text-9xl">
          05
        </span>
      </motion.div>

      <motion.div
        aria-hidden="true"
        initial={{ y: 90, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute top-36 right-4 z-0 select-none sm:top-1/2 sm:right-8 sm:-translate-y-1/2 lg:right-24"
      >
        <span
          className="font-display animate-float-slow block text-5xl font-bold text-[#0284C7]/20 drop-shadow-[0_8px_24px_rgba(255,255,255,0.65)] sm:text-8xl lg:text-9xl"
          style={{ animationDelay: '1.2s' }}
        >
          12
        </span>
      </motion.div>

      {/* Sagittarius constellation SVG */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mb-6"
      >
        <svg
          viewBox="0 0 220 90"
          className="h-16 w-44 sm:h-20 sm:w-56"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M25 65 L65 48 L105 56 L135 28 L175 20 M105 56 L120 75 M135 28 L158 55"
            stroke="#0284C7"
            strokeOpacity="0.45"
            strokeWidth="1.6"
            strokeDasharray="3 3"
          />
          {[
            [25, 65],
            [65, 48],
            [105, 56],
            [135, 28],
            [175, 20],
            [120, 75],
            [158, 55],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r={idx === 4 ? 4.5 : 3.2} fill="#F59E0B" />
          ))}
        </svg>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="font-display relative z-10 text-5xl leading-tight font-bold text-[#0284C7] sm:text-6xl md:text-7xl"
      >
        Happy Birthday
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mt-3 text-2xl font-bold tracking-tight text-[#0C2D48] sm:text-4xl"
      >
        {RECIPIENT.fullName}
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mt-5 max-w-xl text-base leading-relaxed text-[#1E4E68] sm:text-lg"
      >
        {RECIPIENT.heroSubtitle}
      </motion.p>

      <motion.a
        href="#cake-section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="group relative z-10 mt-12 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/80 bg-white/75 px-5 py-2.5 text-sm font-medium text-[#0C2D48] shadow-[0_8px_20px_rgba(14,116,144,0.12)] backdrop-blur-md transition-colors hover:border-[#0284C7]/50 hover:text-[#0284C7]"
      >
        <span>Thổi nến ước nguyện</span>
        <ChevronDown className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-y-0.5" />
      </motion.a>
    </header>
  );
}
