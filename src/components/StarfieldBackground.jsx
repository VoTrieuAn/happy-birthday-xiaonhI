import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

function generateSparkles(count) {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: (i * 37 + 13) % 100,
    y: (i * 53 + 29) % 100,
    size: (i % 3) + 2,
    duration: 2.8 + (i % 5) * 0.8,
    delay: (i % 7) * 0.35,
    warm: i % 5 === 0,
  }));
}

function generatePetals(count) {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: (i * 19 + 7) % 96,
    duration: 11 + (i % 4) * 2.5,
    delay: i * 1.4,
    sway: (i % 2 === 0 ? 1 : -1) * (24 + (i % 3) * 14),
    size: 12 + (i % 3) * 4,
    pink: i % 2 === 0,
  }));
}

export default function StarfieldBackground() {
  const [sparkles, setSparkles] = useState(() => generateSparkles(36));
  const [petals, setPetals] = useState(() => generatePetals(8));

  useEffect(() => {
    const updateCounts = () => {
      const isSmall = window.innerWidth < 640;
      setSparkles(generateSparkles(isSmall ? 24 : 46));
      setPetals(generatePetals(isSmall ? 5 : 9));
    };
    updateCounts();
    window.addEventListener('resize', updateCounts);
    return () => window.removeEventListener('resize', updateCounts);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#E0F7FA]"
    >
      {/* Crystal Blue translucent gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(155deg, #F0FDFA 0%, #CFFAFE 28%, #BAE6FD 62%, #7DD3FC 100%)',
        }}
      />

      {/* Luminous crystal light refractions */}
      <div
        className="absolute -top-24 right-[-10%] h-96 w-96 rounded-full opacity-65 blur-3xl sm:h-[32rem] sm:w-[32rem]"
        style={{
          background: 'radial-gradient(circle, rgba(255, 255, 255, 0.9), transparent 70%)',
        }}
      />
      <div
        className="absolute bottom-[-12%] left-[-10%] h-96 w-96 rounded-full opacity-50 blur-3xl sm:h-[28rem] sm:w-[28rem]"
        style={{
          background: 'radial-gradient(circle, rgba(56, 189, 248, 0.45), transparent 70%)',
        }}
      />

      {/* Shimmering crystal sparkles */}
      {sparkles.map((sparkle) => (
        <span
          key={sparkle.id}
          className="absolute rounded-full"
          style={{
            left: `${sparkle.x}%`,
            top: `${sparkle.y}%`,
            width: `${sparkle.size}px`,
            height: `${sparkle.size}px`,
            backgroundColor: sparkle.warm ? '#F59E0B' : '#FFFFFF',
            boxShadow: sparkle.warm
              ? '0 0 8px rgba(245, 158, 11, 0.5)'
              : '0 0 8px rgba(255, 255, 255, 0.9)',
            animation: `twinkle ${sparkle.duration}s ease-in-out ${sparkle.delay}s infinite`,
          }}
        />
      ))}

      {/* Occasional shooting stars */}
      {[0, 1].map((idx) => (
        <motion.div
          key={`shooting-${idx}`}
          initial={{ x: '-15vw', y: `${12 + idx * 24}vh`, opacity: 0 }}
          animate={{
            x: ['0vw', '115vw'],
            y: [`${10 + idx * 20}vh`, `${34 + idx * 22}vh`],
            opacity: [0, 0.95, 0.95, 0],
          }}
          transition={{
            duration: 2.2,
            delay: idx === 0 ? 3.5 : 10.5,
            repeat: Infinity,
            repeatDelay: 9,
            ease: 'easeOut',
          }}
          className="absolute left-0 top-0 h-[2px] w-24 rotate-[16deg] rounded-full bg-gradient-to-r from-transparent via-white to-[#FBBF24] shadow-[0_0_10px_rgba(255,255,255,0.9)]"
        />
      ))}

      {/* Gentle falling blossoms (Nghich Thuy Han atmosphere) */}
      {petals.map((petal) => (
        <motion.svg
          key={`petal-${petal.id}`}
          viewBox="0 0 24 24"
          style={{
            left: `${petal.left}%`,
            top: '-30px',
            width: `${petal.size}px`,
            height: `${petal.size}px`,
          }}
          initial={{ y: 0, x: 0, rotate: 0, opacity: 0 }}
          animate={{
            y: ['0vh', '110vh'],
            x: [0, petal.sway, -petal.sway * 0.5, petal.sway * 0.4],
            rotate: [0, 140, 280],
            opacity: [0, 0.78, 0.78, 0],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute"
          fill="none"
        >
          <path
            d="M12 2C15.5 6.5 19 10.5 17 16C15.5 20 12 22 12 22C12 22 8.5 20 7 16C5 10.5 8.5 6.5 12 2Z"
            fill={petal.pink ? '#FDA4AF' : '#FFFFFF'}
            fillOpacity="0.82"
          />
        </motion.svg>
      ))}
    </div>
  );
}
