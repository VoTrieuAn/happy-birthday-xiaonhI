import { AnimatePresence, motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { useState } from 'react';
import birthdayLetterImg from '../assets/birthday-letter.png';
import { RECIPIENT, WISH_LETTER } from '../data/birthdayData';
import { playPaperOpenSound } from '../utils/paperSound';

export default function WishCard() {
  const [opened, setOpened] = useState(false);

  return (
    <section className="relative z-10 mx-auto max-w-3xl px-4 pt-8 pb-24 sm:px-6">
      <div className="rounded-3xl border border-white/80 bg-white/75 p-6 shadow-[0_24px_60px_rgba(14,116,144,0.16)] backdrop-blur-md sm:p-10">
        {!opened ? (
          <div className="flex flex-col items-center py-6 text-center">
            <div className="animate-float-slow mb-4 flex h-28 w-28 items-center justify-center sm:h-32 sm:w-32">
              <img
                src={birthdayLetterImg}
                alt="Thư chúc mừng sinh nhật"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-contain drop-shadow-[0_12px_20px_rgba(225,29,72,0.16)]"
              />
            </div>
            <h2 className="font-display text-4xl font-bold text-[#0C2D48] sm:text-5xl">
              Một lá thư nhỏ cho {RECIPIENT.shortName}
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#1E4E68] sm:text-base">
              Lời chúc chân thành An gửi tặng đến người bạn tri kỉ trong game.
            </p>
            <button
              type="button"
              onClick={() => {
                playPaperOpenSound();
                setOpened(true);
              }}
              className="mt-7 inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-xl bg-[#E11D48] px-7 py-3 text-base font-semibold text-white shadow-[0_12px_28px_rgba(225,29,72,0.26)] transition-all hover:bg-[#BE123C] active:scale-[0.98]"
            >
              <Heart className="h-4 w-4" />
              <span>Đọc lời chúc</span>
            </button>
          </div>
        ) : (
          <AnimatePresence>
            <motion.article
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto max-w-xl space-y-5"
            >
              <h2 className="font-display text-3xl font-bold text-[#0284C7] sm:text-4xl">
                {WISH_LETTER.title}
              </h2>

              <div className="space-y-4 text-base leading-relaxed text-[#0C2D48] sm:text-lg">
                {WISH_LETTER.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="flex items-center justify-between border-t border-[#0284C7]/15 pt-5">
                <p className="font-display text-2xl font-bold text-[#E11D48] sm:text-3xl">
                  {WISH_LETTER.signature}
                </p>
                <Heart className="h-5 w-5 text-[#E11D48]" />
              </div>
            </motion.article>
          </AnimatePresence>
        )}
      </div>
    </section>
  );
}
