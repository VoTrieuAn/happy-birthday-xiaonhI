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

const SLIDE_VARIANTS = {
  enter: (dir) => ({
    x: dir > 0 ? '100%' : '-100%',
    opacity: 0.35,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (dir) => ({
    x: dir > 0 ? '-100%' : '100%',
    opacity: 0.35,
  }),
};

const SOFT_EDGE_MASK = {
  WebkitMaskImage:
    'linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 4%, black 96%, transparent 100%)',
  WebkitMaskComposite: 'source-in',
  maskImage:
    'linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 4%, black 96%, transparent 100%)',
  maskComposite: 'intersect',
};

const DECK_CARD_VARIANTS = {
  exit: (dir) => ({
    x: dir > 0 ? -320 : 320,
    rotate: dir > 0 ? -14 : 14,
    opacity: 0,
    transition: { duration: 0.24, ease: 'easeIn' },
  }),
};

function MobileCardDeck({ onOpenPhoto }) {
  const [[deckIndex, exitDir], setDeck] = useState([0, 1]);
  const draggedRef = useRef(false);

  const total = MEMORIES.length;
  // Visible stack: front card (0), middle (1), back (2)
  const visibleOffsets = [2, 1, 0];

  const handleSwipe = (dir) => {
    playPhotoSwitchSound(dir > 0 ? 'next' : 'prev');
    setDeck(([prev]) => [(prev + (dir > 0 ? 1 : -1) + total) % total, dir]);
  };

  return (
    <div className="sm:hidden">
      <div className="relative mx-auto h-[420px] w-full max-w-[330px]">
        <AnimatePresence initial={false} custom={exitDir}>
          {visibleOffsets.map((offset) => {
            const itemIndex = (deckIndex + offset) % total;
            const item = MEMORIES[itemIndex];
            const isFront = offset === 0;

            return (
              <motion.div
                key={item.id}
                custom={exitDir}
                variants={DECK_CARD_VARIANTS}
                style={{ zIndex: 30 - offset }}
                initial={
                  isFront
                    ? { scale: 0.94, y: 18, opacity: 0.9, rotate: -2 }
                    : { scale: 1 - offset * 0.05, y: offset * 14, opacity: 0.85 }
                }
                animate={{
                  scale: 1 - offset * 0.05,
                  y: offset * 14,
                  x: 0,
                  rotate: offset === 0 ? 0 : offset === 1 ? -3 : 3,
                  opacity: 1 - offset * 0.12,
                }}
                exit="exit"
                transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                drag={isFront ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.45}
                onDragStart={() => {
                  draggedRef.current = true;
                }}
                onDragEnd={(_, { offset: dragOffset, velocity }) => {
                  if (dragOffset.x < -55 || (dragOffset.x < -15 && velocity.x < -450)) {
                    handleSwipe(1);
                  } else if (dragOffset.x > 55 || (dragOffset.x > 15 && velocity.x > 450)) {
                    handleSwipe(-1);
                  }
                  setTimeout(() => {
                    draggedRef.current = false;
                  }, 80);
                }}
                onClick={() => {
                  if (isFront && !draggedRef.current) {
                    onOpenPhoto(itemIndex);
                  }
                }}
                className={`absolute inset-x-0 top-0 flex h-[380px] flex-col items-center justify-center rounded-2xl border border-white/95 bg-white p-3 pb-5 shadow-[0_18px_40px_rgba(14,116,144,0.2)] ${
                  isFront ? 'cursor-grab touch-pan-y active:cursor-grabbing' : 'pointer-events-none'
                }`}
              >
                <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-xl bg-[#0C2D48]/15">
                  <img
                    src={item.src}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-80 blur-2xl saturate-125"
                  />
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    style={SOFT_EDGE_MASK}
                    className="relative z-10 max-h-full max-w-full select-none object-contain"
                  />
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      <p className="mt-4 text-center text-xs font-medium text-[#0369A1]">
        {deckIndex + 1} / {total} • Vuốt trái/phải để lật ảnh hoặc chạm để phóng to
      </p>
    </div>
  );
}

export default function MemoryTimeline({ onVideoPlay }) {
  const [[selectedIndex, direction], setSlide] = useState([null, 0]);
  const boostedVideosRef = useRef(new WeakMap());

  const openPhoto = (index) => {
    playBubbleSound();
    setSlide([index, 0]);
  };

  const closePhoto = () => setSlide([null, 0]);

  const paginate = (newDir) => {
    playPhotoSwitchSound(newDir > 0 ? 'next' : 'prev');
    setSlide(([prev]) => {
      if (prev === null) return [null, 0];
      return [(prev + newDir + MEMORIES.length) % MEMORIES.length, newDir];
    });
  };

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
      if (e.key === 'Escape') closePhoto();
      if (e.key === 'ArrowRight') paginate(1);
      if (e.key === 'ArrowLeft') paginate(-1);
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

      {/* Mobile Stacked Card Deck */}
      <MobileCardDeck onOpenPhoto={openPhoto} />

      {/* Tablet & Desktop Polaroid Masonry: preserves full portrait & landscape photos without cropping */}
      <div className="hidden gap-7 space-y-7 sm:block sm:columns-2 lg:columns-3 lg:gap-8 lg:space-y-8">
        {MEMORIES.map((item, index) => (
          <motion.button
            key={item.id}
            type="button"
            onClick={() => openPhoto(index)}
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
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C2D48]/75 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-white/80 bg-white/95 shadow-[0_28px_70px_rgba(12,45,72,0.35)]"
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  closePhoto();
                }}
                aria-label="Đóng ảnh"
                className="absolute top-3 right-3 z-30 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/95 text-[#0C2D48] shadow-md transition-colors hover:bg-[#0284C7] hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative h-[62dvh] w-full overflow-hidden bg-[#0C2D48] sm:h-[70dvh]">
                {/* Static blurred backdrop prevents any white gap during swipe */}
                <img
                  src={activePhoto.src}
                  alt=""
                  aria-hidden="true"
                  draggable={false}
                  className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-80 blur-2xl saturate-125 transition-opacity duration-300"
                />

                <AnimatePresence initial={false} custom={direction} mode="popLayout">
                  <motion.div
                    key={activePhoto.id}
                    custom={direction}
                    variants={SLIDE_VARIANTS}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{
                      x: { type: 'spring', stiffness: 320, damping: 32 },
                      opacity: { duration: 0.2 },
                    }}
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.18}
                    onDragEnd={(_, { offset, velocity }) => {
                      const swipePower = Math.abs(offset.x) * velocity.x;
                      if (offset.x < -45 || swipePower < -4500) {
                        paginate(1);
                      } else if (offset.x > 45 || swipePower > 4500) {
                        paginate(-1);
                      }
                    }}
                    className="absolute inset-0 z-10 flex cursor-grab touch-pan-y items-center justify-center active:cursor-grabbing"
                  >
                    <img
                      src={activePhoto.src}
                      alt={activePhoto.alt}
                      draggable={false}
                      style={SOFT_EDGE_MASK}
                      className="max-h-full max-w-full select-none object-contain"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="hidden items-center justify-center gap-3 p-4 lg:flex">
                <button
                  type="button"
                  aria-label="Ảnh trước"
                  onClick={() => paginate(-1)}
                  className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#7DD3FC] text-[#0C2D48] transition-colors hover:border-[#0284C7] hover:text-[#0284C7]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  aria-label="Ảnh tiếp theo"
                  onClick={() => paginate(1)}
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
