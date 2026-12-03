import { useEffect, useState } from 'react';

function generateStars(count) {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: ((i * 37 + 13) % 100),
    y: ((i * 53 + 29) % 100),
    size: (i % 3) + 1.2,
    duration: 2.5 + (i % 5) * 0.9,
    delay: (i % 7) * 0.4,
    warm: i % 6 === 0,
  }));
}

export default function StarfieldBackground() {
  const [stars, setStars] = useState(() => generateStars(42));

  useEffect(() => {
    const updateCount = () => {
      const isSmall = window.innerWidth < 640;
      setStars(generateStars(isSmall ? 28 : 56));
    };
    updateCount();
    window.addEventListener('resize', updateCount);
    return () => window.removeEventListener('resize', updateCount);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#0B0D21]"
    >
      {/* Cosmic depth gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(49, 46, 129, 0.45) 0%, rgba(11, 13, 33, 0.95) 65%, #0B0D21 100%)',
        }}
      />

      {/* Warm Sagittarius nebula accents */}
      <div
        className="absolute -top-24 right-[-10%] h-80 w-80 rounded-full opacity-20 blur-3xl sm:h-[28rem] sm:w-[28rem]"
        style={{
          background: 'radial-gradient(circle, rgba(251, 113, 133, 0.5), transparent 70%)',
        }}
      />
      <div
        className="absolute bottom-[-10%] left-[-10%] h-80 w-80 rounded-full opacity-15 blur-3xl sm:h-[26rem] sm:w-[26rem]"
        style={{
          background: 'radial-gradient(circle, rgba(251, 191, 36, 0.45), transparent 70%)',
        }}
      />

      {/* Twinkling starfield */}
      {stars.map((star) => (
        <span
          key={star.id}
          className="absolute rounded-full"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            backgroundColor: star.warm ? '#FBBF24' : '#E2D9F3',
            animation: `twinkle ${star.duration}s ease-in-out ${star.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
