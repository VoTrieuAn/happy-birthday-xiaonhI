import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { RECIPIENT } from '../data/birthdayData';

export default function HeroSection() {
  return (
    <header className="relative z-10 flex min-h-[88dvh] flex-col items-center justify-center px-4 pt-16 pb-12 text-center sm:px-6">
      {/* Floating balloons */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-10 flex justify-between px-6 sm:px-16 md:px-28">
        <svg viewBox="0 0 60 110" className="animate-float-slow h-24 w-14 opacity-80 sm:h-32 sm:w-18" fill="none">
          <ellipse cx="30" cy="34" rx="22" ry="28" fill="#FB7185" fillOpacity="0.85" />
          <ellipse cx="22" cy="24" rx="5" ry="9" fill="#FEFCE8" fillOpacity="0.3" transform="rotate(-18 22 24)" />
          <path d="M30 62c-3 14 5 26-2 44" stroke="#E2D9F3" strokeOpacity="0.45" strokeWidth="1.5" />
        </svg>
        <svg
          viewBox="0 0 60 110"
          className="animate-float-slow h-24 w-14 opacity-80 sm:h-32 sm:w-18"
          style={{ animationDelay: '1.6s' }}
          fill="none"
        >
          <ellipse cx="30" cy="34" rx="22" ry="28" fill="#FBBF24" fillOpacity="0.85" />
          <ellipse cx="22" cy="24" rx="5" ry="9" fill="#FEFCE8" fillOpacity="0.35" transform="rotate(-18 22 24)" />
          <path d="M30 62c3 14-5 26 2 44" stroke="#E2D9F3" strokeOpacity="0.45" strokeWidth="1.5" />
        </svg>
      </div>

      {/* Sagittarius constellation SVG */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="mb-6"
      >
        <svg
          viewBox="0 0 220 90"
          className="h-16 w-44 text-[#FBBF24] sm:h-20 sm:w-56"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M25 65 L65 48 L105 56 L135 28 L175 20 M105 56 L120 75 M135 28 L158 55"
            stroke="#A5B4FC"
            strokeOpacity="0.5"
            strokeWidth="1.4"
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
            <circle key={idx} cx={cx} cy={cy} r={idx === 4 ? 4.2 : 3} fill="#FBBF24" />
          ))}
        </svg>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="font-display text-5xl leading-tight font-bold text-[#FBBF24] sm:text-6xl md:text-7xl"
      >
        Happy Birthday
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="mt-3 text-2xl font-bold tracking-tight text-[#FEFCE8] sm:text-4xl"
      >
        {RECIPIENT.fullName}
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="mt-5 max-w-xl text-base leading-relaxed text-[#E2D9F3] sm:text-lg"
      >
        {RECIPIENT.heroSubtitle}
      </motion.p>

      <motion.a
        href="#cake-section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="group mt-12 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-[#FEFCE8] transition-colors hover:border-[#FBBF24]/50 hover:text-[#FBBF24]"
      >
        <span>Thổi nến ước nguyện</span>
        <ChevronDown className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-y-0.5" />
      </motion.a>
    </header>
  );
}
