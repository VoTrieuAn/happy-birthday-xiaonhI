import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { MEMORIES } from '../data/birthdayData';

export default function MemoryTimeline() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') setSelectedIndex((prev) => (prev + 1) % MEMORIES.length);
      if (e.key === 'ArrowLeft') setSelectedIndex((prev) => (prev - 1 + MEMORIES.length) % MEMORIES.length);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedIndex]);

  const activePhoto = selectedIndex !== null ? MEMORIES[selectedIndex] : null;

  return (
    <section className="relative z-10 mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
      <div className="mb-10 text-center sm:mb-14">
        <h2 className="font-display text-4xl font-bold text-[#FEFCE8] sm:text-5xl">
          Những mảnh ghép kỷ niệm
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#E2D9F3] sm:text-base">
          Chạm vào từng bức ảnh để xem lại những khoảnh khắc thật đẹp cùng lời nhắn nhé.
        </p>
      </div>

      {/* Responsive Polaroid Grid: 1 col mobile -> 2 cols tablet -> 3 cols desktop */}
      <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {MEMORIES.map((item, index) => (
          <motion.button
            key={item.id}
            type="button"
            onClick={() => setSelectedIndex(index)}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
            whileHover={{ y: -6, rotate: 0 }}
            style={{ rotate: `${item.tilt}deg` }}
            className="group flex flex-col rounded-2xl border border-white/15 bg-[#FEFCE8] p-3.5 pb-5 text-left shadow-[0_18px_40px_rgba(0,0,0,0.45)] transition-shadow hover:shadow-[0_24px_50px_rgba(251,191,36,0.2)]"
          >
            <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#16193B]">
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="mt-3.5 px-1">
              <p className="text-xs font-semibold tracking-wide text-[#9A3412]">
                {item.date}
              </p>
              <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-[#1E1B4B]">
                {item.caption}
              </p>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0D21]/90 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-white/15 bg-[#16193B] shadow-[0_28px_70px_rgba(0,0,0,0.65)]"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Đóng ảnh"
                className="absolute top-3 right-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-[#0B0D21]/75 text-[#FEFCE8] transition-colors hover:bg-[#FBBF24] hover:text-[#0B0D21]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="aspect-[4/3] w-full bg-[#0B0D21]">
                <img
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex items-center justify-between gap-4 p-5 sm:p-6">
                <div>
                  <p className="text-xs font-semibold text-[#FBBF24] sm:text-sm">
                    {activePhoto.date}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#FEFCE8] sm:text-base">
                    {activePhoto.caption}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    aria-label="Ảnh trước"
                    onClick={() =>
                      setSelectedIndex((prev) => (prev - 1 + MEMORIES.length) % MEMORIES.length)
                    }
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-[#FEFCE8] transition-colors hover:border-[#FBBF24] hover:text-[#FBBF24]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Ảnh tiếp theo"
                    onClick={() => setSelectedIndex((prev) => (prev + 1) % MEMORIES.length)}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-[#FEFCE8] transition-colors hover:border-[#FBBF24] hover:text-[#FBBF24]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
