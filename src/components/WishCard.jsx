import { AnimatePresence, motion } from 'framer-motion';
import { Gamepad2, Heart } from 'lucide-react';
import { useState } from 'react';
import birthdayLetterImg from '../assets/birthday-letter.png';
import { RECIPIENT, WISH_LETTER } from '../data/birthdayData';
import { playPaperOpenSound } from '../utils/paperSound';

export default function WishCard() {
  const [opened, setOpened] = useState(false);
  const [gameName, setGameName] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [shakeKey, setShakeKey] = useState(0);

  const handleUnlockLetter = (e) => {
    e.preventDefault();
    const trimmed = gameName.trim();

    if (!trimmed) {
      setErrorMsg('Nhập đúng tên trong game của anh để mở thư nhé!');
      setShakeKey((prev) => prev + 1);
      return;
    }

    if (trimmed.toLowerCase() !== 'yurita') {
      setErrorMsg('Chưa đúng tên trong game của anh rồi, thử lại nhé!');
      setShakeKey((prev) => prev + 1);
      return;
    }

    setErrorMsg('');
    playPaperOpenSound();
    setOpened(true);
  };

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
              Lời chúc chân thành gửi tặng đến người bạn tri kỉ trong game.
            </p>

            <motion.form
              key={shakeKey}
              onSubmit={handleUnlockLetter}
              animate={shakeKey > 0 ? { x: [0, -8, 8, -5, 5, 0] } : { x: 0 }}
              transition={{ duration: 0.4 }}
              className="mt-6 w-full max-w-xs space-y-3.5"
            >
              <div className="text-left">
                <label
                  htmlFor="wish-gamename"
                  className="mb-1.5 flex items-center justify-center gap-1.5 text-sm font-medium text-[#0C2D48]"
                >
                  <Gamepad2 className="h-4 w-4 text-[#E11D48]" />
                  <span>Tên trong game của anh</span>
                </label>
                <input
                  id="wish-gamename"
                  type="text"
                  value={gameName}
                  onChange={(e) => {
                    setGameName(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  placeholder="Nhập tên trong game..."
                  className="min-h-[46px] w-full rounded-xl border border-[#FDA4AF] bg-white/90 px-4 py-2.5 text-center text-base text-[#0C2D48] placeholder:text-[#64748B] transition-colors focus:border-[#E11D48] focus:outline-none"
                />
              </div>

              {errorMsg && (
                <p
                  role="alert"
                  className="rounded-xl border border-[#FB7185]/45 bg-[#FFE4E6] px-3.5 py-2 text-xs leading-relaxed text-[#9F1239] sm:text-sm"
                >
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#E11D48] px-7 py-3 text-base font-semibold text-white shadow-[0_12px_28px_rgba(225,29,72,0.26)] transition-all hover:bg-[#BE123C] active:scale-[0.98]"
              >
                <Heart className="h-4 w-4" />
                <span>Đọc lời chúc</span>
              </button>
            </motion.form>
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
