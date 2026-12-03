import confetti from 'canvas-confetti';
import { motion } from 'framer-motion';
import { Gift, Sparkles } from 'lucide-react';
import { RECIPIENT } from '../data/birthdayData';

export default function GiftIntro({ onOpenGift }) {
  const handleOpen = () => {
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
          className="mb-6 h-12 w-12 text-[#FBBF24]"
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

        <h1 className="font-display text-4xl font-bold text-[#FEFCE8] sm:text-5xl md:text-6xl">
          Có một món quà cho {RECIPIENT.shortName}
        </h1>

        <p className="mt-4 max-w-md text-base leading-relaxed text-[#E2D9F3] sm:text-lg">
          Dành riêng cho cô gái Nhân Mã ngày {RECIPIENT.displayDate}. Chạm vào hộp quà để bật nhạc và mở điều bất ngờ nhé.
        </p>

        <motion.button
          type="button"
          onClick={handleOpen}
          whileHover={{ scale: 1.04, y: -4 }}
          whileTap={{ scale: 0.96 }}
          className="group relative mt-10 flex flex-col items-center gap-4 rounded-3xl border border-[#FBBF24]/35 bg-[#16193B]/80 px-10 py-8 shadow-[0_24px_60px_rgba(0,0,0,0.5)] backdrop-blur-md transition-colors hover:border-[#FBBF24]/70"
        >
          <div className="animate-float-slow flex h-20 w-20 items-center justify-center rounded-2xl bg-[#FBBF24]/15 text-[#FBBF24]">
            <Gift className="h-11 w-11" />
          </div>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#FBBF24] px-6 py-2.5 text-sm font-semibold text-[#0B0D21] shadow-[0_8px_20px_rgba(251,191,36,0.3)] sm:text-base">
            <Sparkles className="h-4 w-4" />
            <span>Mở quà sinh nhật</span>
          </span>
        </motion.button>
      </motion.div>
    </section>
  );
}
