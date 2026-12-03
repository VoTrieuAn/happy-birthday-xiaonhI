import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Film, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { MEMORIES, MEMORY_VIDEOS } from '../data/birthdayData';
import { playBubbleSound, playPhotoSwitchSound } from '../utils/bubbleSound';

function LazyMemoryImage({ src, alt }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl bg-[#E0F2FE] ${
        loaded ? '' : 'min-h-[220px] animate-pulse bg-[#BAE6FD]/60'
      }`}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={`block h-auto w-full transition-all duration-500 group-hover:scale-[1.03] ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}

export default function MemoryTimeline({ onVideoPlay }) {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const boostedVideosRef = useRef(new WeakMap());

  const handleVideoPlay = (e) => {
    onVideoPlay?.();
    const videoEl = e.currentTarget;
    videoEl.volume = 1.0;

    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;

      let entry = boostedVideosRef.current.get(videoEl);
      if (!entry) {
        const ctx = new AudioCtx();
        const source = ctx.createMediaElementSource(videoEl);
        const gainNode = ctx.createGain();
        gainNode.gain.value = 2.8;

        const compressor = ctx.createDynamicsCompressor();
        source.connect(gainNode);
        gainNode.connect(compressor);
        compressor.connect(ctx.destination);

        entry = { ctx };
        boostedVideosRef.current.set(videoEl, entry);
      }

      if (entry.ctx.state === 'suspended') {
        entry.ctx.resume().catch(() => {});
      }
    } catch {
      // Fallback to native video volume if Web Audio API is unavailable
    }
  };

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        playPhotoSwitchSound('next');
        setSelectedIndex((prev) => (prev + 1) % MEMORIES.length);
      }
      if (e.key === 'ArrowLeft') {
        playPhotoSwitchSound('prev');
        setSelectedIndex((prev) => (prev - 1 + MEMORIES.length) % MEMORIES.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedIndex]);

  const activePhoto = selectedIndex !== null ? MEMORIES[selectedIndex] : null;

  return (
    <section className="relative z-10 mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
      <div className="mb-10 text-center sm:mb-14">
        <h2 className="font-display text-4xl font-bold text-[#0C2D48] sm:text-5xl">
          Những mảnh ghép kỷ niệm
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#1E4E68] sm:text-base">
          Chạm vào từng bức ảnh để xem lại những khoảnh khắc thật đẹp.
        </p>
      </div>

      {/* Responsive Polaroid Masonry: preserves full portrait & landscape photos without cropping */}
      <div className="columns-1 gap-7 space-y-7 sm:columns-2 lg:columns-3 lg:gap-8 lg:space-y-8">
        {MEMORIES.map((item, index) => (
          <motion.button
            key={item.id}
            type="button"
            onClick={() => {
              playBubbleSound();
              setSelectedIndex(index);
            }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
            whileHover={{ y: -6, rotate: 0 }}
            style={{ rotate: `${item.tilt}deg` }}
            className="group flex w-full break-inside-avoid flex-col rounded-2xl border border-white/90 bg-white/95 p-3 pb-5 text-left shadow-[0_18px_40px_rgba(14,116,144,0.16)] transition-shadow hover:shadow-[0_24px_50px_rgba(2,132,199,0.24)]"
          >
            <LazyMemoryImage src={item.src} alt={item.alt} />
          </motion.button>
        ))}
      </div>

      {/* Dedicated Video Section */}
      <div className="mt-16 sm:mt-20">
        <div className="mb-8 text-center">
          <h3 className="font-display text-3xl font-bold text-[#0C2D48] sm:text-4xl">
            Thước phim kỷ niệm
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#1E4E68] sm:text-base">
            Nhảy múa cùng nhau trong Nghịch Thủy Hàn.
          </p>
        </div>

        <div className="mx-auto grid max-w-3xl grid-cols-1 gap-6">
          {MEMORY_VIDEOS.map((video) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5 }}
              className="overflow-hidden rounded-3xl border border-white/80 bg-white/75 p-3 shadow-[0_24px_60px_rgba(14,116,144,0.16)] backdrop-blur-md sm:p-4"
            >
              <div className="aspect-video w-full overflow-hidden rounded-2xl bg-[#0C2D48]">
                {video.src ? (
                  <video
                    src={video.src}
                    poster={video.poster}
                    controls
                    playsInline
                    preload="metadata"
                    onPlay={handleVideoPlay}
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-[#BAE6FD]">
                    <Film className="h-8 w-8 text-[#38BDF8]" />
                    <span className="text-sm">Khu vực chờ thêm video kỷ niệm</span>
                  </div>
                )}
              </div>

              <div className="px-2 pt-4 pb-2">
                <h4 className="text-base font-semibold text-[#0284C7] sm:text-lg">
                  {video.title}
                </h4>
                <p className="mt-1 text-sm leading-relaxed text-[#1E4E68]">
                  {video.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C2D48]/75 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-white/80 bg-white/95 shadow-[0_28px_70px_rgba(12,45,72,0.35)]"
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedIndex(null);
                }}
                aria-label="Đóng ảnh"
                className="absolute top-3 right-3 z-30 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/95 text-[#0C2D48] shadow-md transition-colors hover:bg-[#0284C7] hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>

              <motion.div
                key={activePhoto.id}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.25}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -55) {
                    playPhotoSwitchSound('next');
                    setSelectedIndex((prev) => (prev + 1) % MEMORIES.length);
                  } else if (info.offset.x > 55) {
                    playPhotoSwitchSound('prev');
                    setSelectedIndex((prev) => (prev - 1 + MEMORIES.length) % MEMORIES.length);
                  }
                }}
                initial={{ opacity: 0.5 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.22 }}
                className="relative flex max-h-[72dvh] w-full cursor-grab touch-pan-y items-center justify-center overflow-hidden bg-[#0C2D48]/15 active:cursor-grabbing"
              >
                <img
                  src={activePhoto.src}
                  alt=""
                  aria-hidden="true"
                  draggable={false}
                  className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-80 blur-2xl saturate-125"
                />
                <img
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  draggable={false}
                  className="relative z-10 max-h-[72dvh] w-full select-none object-contain"
                />
              </motion.div>

              <div className="flex items-center justify-center gap-3 p-4">
                <button
                  type="button"
                  aria-label="Ảnh trước"
                  onClick={() => {
                    playPhotoSwitchSound('prev');
                    setSelectedIndex((prev) => (prev - 1 + MEMORIES.length) % MEMORIES.length);
                  }}
                  className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#7DD3FC] text-[#0C2D48] transition-colors hover:border-[#0284C7] hover:text-[#0284C7]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  aria-label="Ảnh tiếp theo"
                  onClick={() => {
                    playPhotoSwitchSound('next');
                    setSelectedIndex((prev) => (prev + 1) % MEMORIES.length);
                  }}
                  className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#7DD3FC] text-[#0C2D48] transition-colors hover:border-[#0284C7] hover:text-[#0284C7]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
