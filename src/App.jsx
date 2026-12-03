import { AnimatePresence, motion } from 'framer-motion';
import { useRef, useState } from 'react';
import BirthdayGate from './components/BirthdayGate';
import GiftIntro from './components/GiftIntro';
import HeroSection from './components/HeroSection';
import InteractiveCake from './components/InteractiveCake';
import MemoryTimeline from './components/MemoryTimeline';
import MusicPlayer from './components/MusicPlayer';
import StarfieldBackground from './components/StarfieldBackground';
import WishCard from './components/WishCard';
import { RECIPIENT } from './data/birthdayData';

export default function App() {
  const [stage, setStage] = useState('gate'); // 'gate' | 'gift' | 'celebration'
  const musicRef = useRef(null);

  const handleUnlock = () => {
    setStage('gift');
  };

  const handleOpenGift = () => {
    musicRef.current?.start();
    setStage('celebration');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-dvh bg-[#0B0D21] text-[#FEFCE8]">
      <StarfieldBackground />

      {stage !== 'gate' && <MusicPlayer ref={musicRef} />}

      <AnimatePresence mode="wait">
        {stage === 'gate' && (
          <motion.main
            key="gate"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.4 }}
          >
            <BirthdayGate onUnlock={handleUnlock} />
          </motion.main>
        )}

        {stage === 'gift' && (
          <motion.main
            key="gift"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.45 }}
          >
            <GiftIntro onOpenGift={handleOpenGift} />
          </motion.main>
        )}

        {stage === 'celebration' && (
          <motion.main
            key="celebration"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <HeroSection />
            <InteractiveCake />
            <MemoryTimeline />
            <WishCard />

            <footer className="relative z-10 border-t border-white/10 py-8 text-center text-xs text-[#A5B4FC]/80 sm:text-sm">
              Dành tặng {RECIPIENT.fullName} • {RECIPIENT.displayDate}
            </footer>
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}
