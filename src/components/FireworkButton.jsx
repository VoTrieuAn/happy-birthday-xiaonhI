import confetti from 'canvas-confetti';
import { PartyPopper } from 'lucide-react';
import { playFireworkSound } from '../utils/fireworkSound';

export default function FireworkButton() {
  const launchFireworks = () => {
    playFireworkSound();
    const colors = ['#FB7185', '#FB923C', '#FBBF24', '#34D399', '#38BDF8', '#818CF8', '#C084FC'];

    confetti({
      particleCount: 65,
      angle: 60,
      spread: 60,
      origin: { x: 0.08, y: 0.85 },
      colors,
    });

    confetti({
      particleCount: 65,
      angle: 120,
      spread: 60,
      origin: { x: 0.92, y: 0.85 },
      colors,
    });

    setTimeout(() => {
      confetti({
        particleCount: 80,
        spread: 95,
        origin: { x: 0.5, y: 0.45 },
        colors,
      });
    }, 180);
  };

  return (
    <button
      type="button"
      onClick={launchFireworks}
      aria-label="Bắn pháo hoa"
      title="Bắn pháo hoa"
      className="fixed bottom-4 left-4 z-40 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-white/80 bg-white/85 text-[#E11D48] shadow-[0_10px_30px_rgba(14,116,144,0.22)] backdrop-blur-md transition-transform duration-200 hover:scale-105 active:scale-95 sm:bottom-6 sm:left-6"
    >
      <PartyPopper className="h-5 w-5" />
    </button>
  );
}
