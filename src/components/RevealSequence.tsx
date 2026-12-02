import {useEffect} from 'react';
import {motion} from 'motion/react';
import {MoonIllustration} from './MoonIllustration';

interface RevealSequenceProps {
  onComplete: () => void;
}

const BURST_STARS = [
  {id: 1, x: -92, y: -76, delay: 0.25, size: 12},
  {id: 2, x: 96, y: -64, delay: 0.4, size: 14},
  {id: 3, x: -108, y: 34, delay: 0.55, size: 10},
  {id: 4, x: 88, y: 52, delay: 0.35, size: 11},
  {id: 5, x: 0, y: -112, delay: 0.5, size: 13},
  {id: 6, x: -46, y: 92, delay: 0.65, size: 9},
  {id: 7, x: 48, y: 88, delay: 0.45, size: 10},
];

export function RevealSequence({onComplete}: RevealSequenceProps) {
  useEffect(() => {
    const timer = window.setTimeout(() => {
      onComplete();
    }, 2900);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.section
      key="reveal-sequence"
      initial={{opacity: 0}}
      animate={{opacity: 1}}
      exit={{opacity: 0}}
      transition={{duration: 0.85, ease: 'easeInOut'}}
      className="relative mx-auto flex min-h-[380px] w-full max-w-lg flex-col items-center justify-center text-center"
      aria-live="polite"
      aria-label="Iluminando a lua"
    >
      {/* Expanding celestial golden aura */}
      <motion.div
        aria-hidden="true"
        initial={{opacity: 0, scale: 0.6}}
        animate={{opacity: [0, 0.75, 0.4], scale: [0.6, 1.7, 2.2]}}
        transition={{duration: 2.6, ease: 'easeOut'}}
        className="pointer-events-none fixed inset-0 z-10 m-auto h-[420px] w-[420px] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(243,217,141,0.45) 0%, rgba(212,175,55,0.15) 45%, rgba(15,23,42,0) 75%)',
        }}
      />

      <div className="relative z-20">
        <MoonIllustration mood="illuminate" size="lg" />

        {/* Emerging golden stars */}
        {BURST_STARS.map((star) => (
          <motion.svg
            key={star.id}
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2"
            style={{width: star.size, height: star.size}}
            initial={{opacity: 0, x: star.x * 0.45, y: star.y * 0.45, scale: 0.3}}
            animate={{
              opacity: [0, 1, 0.85],
              x: star.x,
              y: star.y,
              scale: [0.3, 1.15, 0.95],
            }}
            transition={{
              duration: 1.4,
              delay: star.delay,
              ease: 'easeOut',
            }}
          >
            <path
              d="M12 1.5L14.2 9.8L22.5 12L14.2 14.2L12 22.5L9.8 14.2L1.5 12L9.8 9.8L12 1.5Z"
              fill="#F6E2A2"
            />
          </motion.svg>
        ))}
      </div>
    </motion.section>
  );
}
