import {motion} from 'motion/react';

interface AmbientBackgroundProps {
  mode: 'night' | 'deep-night' | 'revealed';
}

const PARTICLES = [
  {id: 1, left: '7%', top: '16%', size: 3.5, duration: 9, delay: 0},
  {id: 2, left: '18%', top: '76%', size: 4, duration: 11, delay: 1.2},
  {id: 3, left: '29%', top: '34%', size: 3, duration: 8, delay: 0.6},
  {id: 4, left: '42%', top: '84%', size: 4, duration: 10, delay: 2.1},
  {id: 5, left: '56%', top: '18%', size: 4.5, duration: 12, delay: 0.4},
  {id: 6, left: '68%', top: '66%', size: 3, duration: 9.5, delay: 1.8},
  {id: 7, left: '78%', top: '26%', size: 3.5, duration: 10.5, delay: 0.9},
  {id: 8, left: '90%', top: '72%', size: 4, duration: 11.5, delay: 2.4},
  {id: 9, left: '13%', top: '52%', size: 3, duration: 8.5, delay: 1.5},
  {id: 10, left: '85%', top: '46%', size: 3.5, duration: 9.8, delay: 0.2},
  {id: 11, left: '49%', top: '54%', size: 2.5, duration: 12.2, delay: 1.1},
  {id: 12, left: '34%', top: '11%', size: 3.5, duration: 10.2, delay: 2.7},
];

const STARS = [
  {id: 1, left: '10%', top: '14%', size: 13, delay: 0.2, duration: 3.4},
  {id: 2, left: '86%', top: '14%', size: 15, delay: 1.1, duration: 4.1},
  {id: 3, left: '16%', top: '70%', size: 11, delay: 0.7, duration: 3.8},
  {id: 4, left: '81%', top: '75%', size: 14, delay: 1.8, duration: 4.4},
  {id: 5, left: '7%', top: '42%', size: 10, delay: 2.2, duration: 3.6},
  {id: 6, left: '92%', top: '42%', size: 12, delay: 0.5, duration: 4.0},
  {id: 7, left: '36%', top: '8%', size: 9, delay: 1.4, duration: 3.2},
  {id: 8, left: '66%', top: '87%', size: 11, delay: 2.6, duration: 3.9},
  {id: 9, left: '24%', top: '24%', size: 8, delay: 0.9, duration: 3.5},
  {id: 10, left: '74%', top: '22%', size: 9, delay: 1.7, duration: 4.2},
];

export function AmbientBackground({mode}: AmbientBackgroundProps) {
  const isDeepNight = mode === 'deep-night';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden transition-all duration-1000"
      style={{
        background: isDeepNight
          ? 'radial-gradient(circle at 50% 42%, #131E3A 0%, #0B1123 55%, #060914 100%)'
          : mode === 'revealed'
            ? 'radial-gradient(circle at 50% 28%, #1C294A 0%, #111A31 58%, #0B1121 100%)'
            : 'radial-gradient(circle at 50% 24%, #1A2644 0%, #10182E 56%, #0B1020 100%)',
      }}
    >
      {/* Subtle nocturnal golden moonlight halo */}
      <div
        className="absolute left-1/2 top-1/3 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl transition-opacity duration-1000"
        style={{
          background: isDeepNight
            ? 'radial-gradient(circle, rgba(240,211,136,0.18) 0%, rgba(240,211,136,0) 70%)'
            : 'radial-gradient(circle, rgba(226,193,115,0.14) 0%, rgba(226,193,115,0) 72%)',
        }}
      />

      {/* Floating golden stardust particles */}
      {PARTICLES.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            background: 'rgba(243, 217, 141, 0.78)',
            boxShadow: '0 0 8px rgba(243, 217, 141, 0.55)',
          }}
          animate={{
            y: [0, -18, 0],
            x: [0, 5, -4, 0],
            opacity: isDeepNight ? [0.3, 0.9, 0.3] : [0.2, 0.65, 0.2],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Animated twinkling 4-point golden stars */}
      {STARS.map((star) => (
        <motion.svg
          key={star.id}
          viewBox="0 0 24 24"
          className="absolute"
          style={{
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
          }}
          animate={{
            opacity: isDeepNight ? [0.35, 1, 0.35] : [0.25, 0.82, 0.25],
            scale: [0.85, 1.15, 0.85],
          }}
          transition={{
            duration: star.duration,
            delay: star.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <path
            d="M12 1.5L14.2 9.8L22.5 12L14.2 14.2L12 22.5L9.8 14.2L1.5 12L9.8 9.8L12 1.5Z"
            fill="#F3D98D"
          />
        </motion.svg>
      ))}
    </div>
  );
}
