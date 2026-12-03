import confetti from 'canvas-confetti';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import giftBoxImg from '../assets/gift-box.png';
import { RECIPIENT } from '../data/birthdayData';
import { playFireworkSound } from '../utils/fireworkSound';

export default function GiftIntro({ onOpenGift }) {
  const handleOpen = () => {
    playFireworkSound();
    confetti({
      particleCount: 95,
      spread: 75,
      origin: { y: 0.6 },
      colors: ['#FBBF24', '#FB7185', '#F97316', '#FEFCE8', '#A5B4FC'],
    });
    onOpenGift();
  };

  return (
    <section className="relative z-10 flex min-h-dvh flex-col items-center justify-center px-4 py-12 text-center sm:px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="flex max-w-lg flex-col items-center"
      >
        {/* Sagittarius emblem */}
        <svg
          viewBox="0 0 64 64"
          className="mb-6 h-12 w-12 text-[#0284C7]"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M16 48L48 16" />
          <path d="M28 16h20v20" />
          <path d="M20 30l14 14" />
        </svg>

        <h1 className="font-display text-4xl font-bold text-[#0C2D48] sm:text-5xl md:text-6xl">
          Có một món quà cho {RECIPIENT.shortName}
        </h1>

        <p className="mt-4 max-w-md text-base leading-relaxed text-[#1E4E68] sm:text-lg">
          Dành riêng cho cô gái Nhân Mã ngày {RECIPIENT.displayDate}. Chạm vào hộp quà để bật nhạc và mở điều bất ngờ nhé.
        </p>

        <motion.button
          type="button"
          onClick={handleOpen}
          whileHover={{ scale: 1.04, y: -4 }}
          whileTap={{ scale: 0.96 }}
          className="group relative mt-10 flex flex-col items-center gap-4 rounded-3xl border border-white/80 bg-white/75 px-10 py-8 shadow-[0_24px_60px_rgba(14,116,144,0.18)] backdrop-blur-md transition-colors hover:border-[#0284C7]/50"
        >
          <div className="animate-float-slow flex h-32 w-32 items-center justify-center sm:h-36 sm:w-36">
            <img
              src={giftBoxImg}
              alt="Hộp quà sinh nhật"
              decoding="async"
              className="h-full w-full object-contain drop-shadow-[0_12px_20px_rgba(14,116,144,0.18)] transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#0284C7] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(2,132,199,0.28)] sm:text-base">
            <span>Mở quà sinh nhật 🎁</span>
          </span>
        </motion.button>
      </motion.div>
    </section>
  );
}
