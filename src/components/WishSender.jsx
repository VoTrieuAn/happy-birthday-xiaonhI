import confetti from 'canvas-confetti';
import { AnimatePresence, motion } from 'framer-motion';
import { Send, Star } from 'lucide-react';
import { useEffect, useState } from 'react';
import { FORMSPREE_ENDPOINT, RECIPIENT } from '../data/birthdayData';
import { playBubbleSound } from '../utils/bubbleSound';

const STORAGE_KEY = 'xiaonhi_birthday_wishes_v1';

export default function WishSender() {
  const [wishText, setWishText] = useState('');
  const [wishes, setWishes] = useState([]);
  const [showMeteor, setShowMeteor] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [sending, setSending] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setWishes(JSON.parse(saved));
    } catch {
      // Ignore storage read errors
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = wishText.trim();
    if (!trimmed || sending) return;

    setSending(true);
    playBubbleSound();
    confetti({
      particleCount: 55,
      spread: 70,
      origin: { y: 0.72 },
      colors: ['#38BDF8', '#FBBF24', '#FB7185', '#FFFFFF'],
    });

    const newWish = {
      id: Date.now(),
      text: trimmed,
      createdAt: new Date().toLocaleTimeString('vi-VN', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    const updated = [newWish, ...wishes];
    setWishes(updated);
    setWishText('');
    setShowMeteor(true);
    setTimeout(() => setShowMeteor(false), 1800);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage write errors
    }

    if (FORMSPREE_ENDPOINT) {
      try {
        await fetch(FORMSPREE_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ recipient: RECIPIENT.fullName, wish: trimmed }),
        });
      } catch {
        // Keep local saved wish even if network fails
      }
    }

    setStatusMsg('Điều ước đã bay lên bầu trời sao rồi nhé!');
    setSending(false);
  };

  return (
    <section className="relative z-10 mx-auto max-w-3xl px-4 pb-20 sm:px-6">
      {/* Shooting star triggered on wish submit */}
      <AnimatePresence>
        {showMeteor && (
          <motion.div
            aria-hidden="true"
            initial={{ x: '-10vw', y: '25vh', opacity: 0 }}
            animate={{ x: '110vw', y: '5vh', opacity: [0, 1, 1, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none fixed top-0 left-0 z-50 h-1 w-36 -rotate-12 rounded-full bg-gradient-to-r from-transparent via-white to-[#FBBF24] shadow-[0_0_18px_rgba(251,191,36,0.9)]"
          />
        )}
      </AnimatePresence>

      <div className="rounded-3xl border border-white/80 bg-white/75 p-6 shadow-[0_24px_60px_rgba(14,116,144,0.16)] backdrop-blur-md sm:p-10">
        <div className="text-center">
          <h2 className="font-display text-4xl font-bold text-[#0C2D48] sm:text-5xl">
            Gửi điều ước lên bầu trời sao
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#1E4E68] sm:text-base">
            Viết xuống một điều ước tuổi mới hoặc lời nhắn nhỏ mà Nhi muốn lưu lại nhé.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <textarea
            rows={3}
            value={wishText}
            onChange={(e) => {
              setWishText(e.target.value);
              if (statusMsg) setStatusMsg('');
            }}
            placeholder="Ví dụ: Tuổi mới thật nhiều sức khỏe, đi chơi nhiều nơi và luôn vui vẻ..."
            className="w-full resize-none rounded-2xl border border-[#7DD3FC] bg-white/90 p-4 text-base text-[#0C2D48] placeholder:text-[#64748B] transition-colors focus:border-[#0284C7] focus:outline-none"
          />

          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
            <span className="text-xs text-[#0369A1] sm:text-sm">
              {statusMsg || 'Điều ước sẽ được lưu giữ riêng trên thiết bị này.'}
            </span>

            <button
              type="submit"
              disabled={!wishText.trim() || sending}
              className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0284C7] px-6 py-3 text-base font-semibold text-white shadow-[0_12px_28px_rgba(2,132,199,0.28)] transition-all hover:bg-[#0369A1] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
            >
              <Send className="h-4 w-4" />
              <span>Gửi lên bầu trời sao</span>
            </button>
          </div>
        </form>

        {wishes.length > 0 && (
          <div className="mt-7 space-y-3 border-t border-[#0284C7]/15 pt-5">
            {wishes.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-start gap-3 rounded-2xl border border-[#BAE6FD] bg-white/85 px-4 py-3 text-sm text-[#0C2D48]"
              >
                <Star className="mt-0.5 h-4 w-4 shrink-0 fill-[#F59E0B]/25 text-[#F59E0B]" />
                <div className="flex-1">
                  <p className="leading-relaxed">{item.text}</p>
                  <p className="mt-1 text-xs text-[#0369A1]">{item.createdAt}</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
