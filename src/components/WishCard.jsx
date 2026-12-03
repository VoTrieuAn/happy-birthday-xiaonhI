import { AnimatePresence, motion } from 'framer-motion';
import { Heart, MailOpen } from 'lucide-react';
import { useState } from 'react';
import { RECIPIENT, WISH_LETTER } from '../data/birthdayData';

export default function WishCard() {
  const [opened, setOpened] = useState(false);

  return (
    <section className="relative z-10 mx-auto max-w-3xl px-4 pt-8 pb-24 sm:px-6">
      <div className="rounded-3xl border border-white/12 bg-[#16193B]/80 p-6 shadow-[0_24px_60px_rgba(0,0,0,0.45)] backdrop-blur-md sm:p-10">
        {!opened ? (
          <div className="flex flex-col items-center py-6 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#FB7185]/35 bg-[#FB7185]/15 text-[#FB7185]">
              <MailOpen className="h-8 w-8" />
            </div>
            <h2 className="font-display text-4xl font-bold text-[#FEFCE8] sm:text-5xl">
              Một lá thư nhỏ cho {RECIPIENT.shortName}
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#E2D9F3] sm:text-base">
              Những lời chúc chân thành nhất dành riêng cho ngày 05 tháng 12.
            </p>
            <button
              type="button"
              onClick={() => setOpened(true)}
              className="mt-7 inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#FB7185] px-7 py-3 text-base font-semibold text-[#0B0D21] shadow-[0_12px_28px_rgba(251,113,133,0.28)] transition-all hover:bg-[#FDA4AF] active:scale-[0.98]"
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
              <h2 className="font-display text-3xl font-bold text-[#FBBF24] sm:text-4xl">
                {WISH_LETTER.title}
              </h2>

              <div className="space-y-4 text-base leading-relaxed text-[#FEFCE8]/95 sm:text-lg">
                {WISH_LETTER.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="flex items-center justify-between border-t border-white/10 pt-5">
                <p className="font-display text-2xl font-bold text-[#FB7185] sm:text-3xl">
                  {WISH_LETTER.signature}
                </p>
                <Heart className="h-5 w-5 text-[#FB7185]" />
              </div>
            </motion.article>
          </AnimatePresence>
        )}
      </div>
    </section>
  );
}
