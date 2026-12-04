import { AnimatePresence, motion } from 'framer-motion';
import { useRef, useState } from 'react';
import BirthdayGate from './components/BirthdayGate';
import FireworkButton from './components/FireworkButton';
import GiftIntro from './components/GiftIntro';
import HeroSection from './components/HeroSection';
import InteractiveCake from './components/InteractiveCake';
import MemoryTimeline from './components/MemoryTimeline';
import MusicPlayer from './components/MusicPlayer';
import StarfieldBackground from './components/StarfieldBackground';
import WishCard from './components/WishCard';
import WishSender from './components/WishSender';
import { RECIPIENT } from './data/birthdayData';
import { launchFireworks } from './utils/fireworkSound';

export default function App() {
  const [stage, setStage] = useState('gate'); // 'gate' | 'gift' | 'celebration'
  const musicRef = useRef(null);

  const handleUnlock = () => {
    setStage('gift');
    launchFireworks();
  };

  const handleOpenGift = () => {
    musicRef.current?.start();
    setStage('celebration');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-dvh bg-[#E0F7FA] text-[#0C2D48]">
      <StarfieldBackground />

      {stage !== 'gate' && (
        <>
          <FireworkButton />
          <MusicPlayer ref={musicRef} />
        </>
      )}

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
            <MemoryTimeline onVideoPlay={() => musicRef.current?.stop()} />
            <WishCard />
            <WishSender />

            <footer className="relative z-10 border-t border-[#0284C7]/15 py-8 text-center text-xs text-[#0369A1] sm:text-sm">
              Dành tặng {RECIPIENT.fullName} • {RECIPIENT.displayDate}
            </footer>
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}
