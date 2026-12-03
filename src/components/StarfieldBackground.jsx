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

export default function StarfieldBackground() {
  const [sparkles, setSparkles] = useState(() => generateSparkles(36));

  useEffect(() => {
    const updateCount = () => {
      const isSmall = window.innerWidth < 640;
      setSparkles(generateSparkles(isSmall ? 24 : 46));
    };
    updateCount();
    window.addEventListener('resize', updateCount);
    return () => window.removeEventListener('resize', updateCount);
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
    </div>
  );
}
