import {motion} from 'motion/react';

export type MoonMood = 'welcome' | 'suspense' | 'illuminate' | 'closing';

interface MoonIllustrationProps {
  mood: MoonMood;
  size?: 'sm' | 'md' | 'lg';
}

const ACCENT_STARS = [
  {id: 1, x: '16%', y: '22%', size: 12, delay: 0.1},
  {id: 2, x: '80%', y: '18%', size: 14, delay: 0.7},
  {id: 3, x: '84%', y: '68%', size: 10, delay: 1.3},
  {id: 4, x: '14%', y: '72%', size: 9, delay: 0.9},
  {id: 5, x: '52%', y: '10%', size: 8, delay: 1.6},
];

const ORBIT_PARTICLES = [
  {id: 1, x: -58, y: -38, delay: 0.1, size: 5},
  {id: 2, x: 56, y: -44, delay: 0.25, size: 6},
  {id: 3, x: -64, y: 26, delay: 0.4, size: 4},
  {id: 4, x: 62, y: 32, delay: 0.18, size: 5},
  {id: 5, x: 4, y: -68, delay: 0.32, size: 6},
  {id: 6, x: -24, y: 60, delay: 0.48, size: 4},
  {id: 7, x: 30, y: 58, delay: 0.36, size: 5},
];

export function MoonIllustration({mood, size = 'md'}: MoonIllustrationProps) {
  const dimensions =
    size === 'sm'
      ? 'h-28 w-28'
      : size === 'lg'
        ? 'h-44 w-44 sm:h-52 sm:w-52'
        : 'h-36 w-36 sm:h-40 sm:w-40';

  const isIlluminating = mood === 'illuminate';

  return (
    <div
      className={`relative mx-auto flex items-center justify-center ${dimensions}`}
      aria-hidden="true"
    >
      {/* Soft radial moonlight */}
      <motion.div
        className="absolute inset-0 rounded-full blur-2xl"
        animate={
          isIlluminating
            ? {opacity: [0.45, 0.95, 0.85], scale: [0.9, 1.38, 1.25]}
            : {opacity: [0.35, 0.62, 0.35], scale: [0.95, 1.08, 0.95]}
        }
        transition={
          isIlluminating
            ? {duration: 1.8, ease: 'easeOut'}
            : {duration: 4.5, repeat: Infinity, ease: 'easeInOut'}
        }
        style={{
          background:
            'radial-gradient(circle, rgba(243,217,141,0.58) 0%, rgba(212,175,55,0.12) 55%, rgba(212,175,55,0) 75%)',
        }}
      />

      {/* Small animated stars around the moon */}
      {ACCENT_STARS.map((star) => (
        <motion.svg
          key={star.id}
          viewBox="0 0 24 24"
          className="absolute"
          style={{
            left: star.x,
            top: star.y,
            width: star.size,
            height: star.size,
          }}
          animate={{
            opacity: isIlluminating ? [0.4, 1, 0.7] : [0.35, 0.95, 0.35],
            scale: [0.85, 1.2, 0.85],
          }}
          transition={{
            duration: 2.8,
            delay: star.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <path
            d="M12 1.5L14.2 9.8L22.5 12L14.2 14.2L12 22.5L9.8 14.2L1.5 12L9.8 9.8L12 1.5Z"
            fill="#F6E2A2"
          />
        </motion.svg>
      ))}

      {/* Floating golden particles around the moon during special illumination */}
      {isIlluminating &&
        ORBIT_PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            className="absolute top-1/2 left-1/2 rounded-full bg-[#F5DE9B]"
            style={{
              width: p.size,
              height: p.size,
              boxShadow: '0 0 12px rgba(243, 217, 141, 0.95)',
            }}
            initial={{opacity: 0, x: 0, y: 0, scale: 0.4}}
            animate={{
              opacity: [0, 1, 0.7, 0],
              x: [p.x * 0.4, p.x, p.x * 1.15],
              y: [p.y * 0.4, p.y - 12, p.y - 24],
              scale: [0.4, 1.2, 0.6],
            }}
            transition={{
              duration: 2.2,
              delay: p.delay,
              ease: 'easeOut',
            }}
          />
        ))}

      {/* Sculpted Golden Crescent Moon */}
      <motion.div
        className="relative h-full w-full p-4"
        animate={
          isIlluminating
            ? {scale: [0.92, 1.08, 1.02], rotate: [-4, 2, 0]}
            : {y: [0, -5, 0], rotate: [-2, 2, -2]}
        }
        transition={
          isIlluminating
            ? {duration: 1.6, ease: [0.16, 1, 0.3, 1]}
            : {duration: 5.4, repeat: Infinity, ease: 'easeInOut'}
        }
      >
        <svg
          viewBox="0 0 140 140"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full drop-shadow-[0_0_24px_rgba(240,211,136,0.45)]"
        >
          <defs>
            <linearGradient
              id="celestialGoldMoon"
              x1="28"
              y1="18"
              x2="108"
              y2="122"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#FFF5D4" />
              <stop offset="42%" stopColor="#EAC66B" />
              <stop offset="100%" stopColor="#B88725" />
            </linearGradient>
          </defs>
          <path
            d="M84.5 21C58.5 25.5 39 48.2 39 75.5C39 106 63.7 130.7 94.2 130.7C102.6 130.7 110.6 128.8 117.8 125.4C103.8 128.5 88.6 123.5 78.2 112C65.2 97.6 64.2 75.2 76.2 59.5C83.1 50.4 93.8 44.7 105.2 44C99.5 33.4 92.6 25.4 84.5 21Z"
            fill="url(#celestialGoldMoon)"
          />
        </svg>
      </motion.div>
    </div>
  );
}
