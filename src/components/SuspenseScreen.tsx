import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {SUSPENSE_LINES} from '../config/giftConfig';
import {MoonIllustration} from './MoonIllustration';

interface SuspenseScreenProps {
  onReveal: () => void;
}

export function SuspenseScreen({onReveal}: SuspenseScreenProps) {
  const [visibleCount, setVisibleCount] = useState(1);

  useEffect(() => {
    const timers: number[] = [];

    for (let i = 2; i <= SUSPENSE_LINES.length; i += 1) {
      timers.push(
        window.setTimeout(() => {
          setVisibleCount(i);
        }, (i - 1) * 1950),
      );
    }

    // Show CTA slightly after the last phrase appears
    timers.push(
      window.setTimeout(() => {
        setVisibleCount(SUSPENSE_LINES.length + 1);
      }, SUSPENSE_LINES.length * 1950 - 300),
    );

    return () => {
      timers.forEach((id) => clearTimeout(id));
    };
  }, []);

  const isButtonReady = visibleCount > SUSPENSE_LINES.length;

  return (
    <motion.section
      key="suspense"
      initial={{opacity: 0}}
      animate={{opacity: 1}}
      exit={{opacity: 0}}
      transition={{duration: 0.85, ease: 'easeInOut'}}
      className="mx-auto flex w-full max-w-xl flex-col items-center px-2 text-center"
    >
      <div className="mb-7">
        <MoonIllustration mood="suspense" size="lg" />
      </div>

      <div className="min-h-[210px] max-w-lg space-y-4 sm:min-h-[195px]">
        <AnimatePresence>
          {SUSPENSE_LINES.slice(0, visibleCount).map((line, index) => {
            const isLast = index === SUSPENSE_LINES.length - 1;
            return (
              <motion.p
                key={line}
                initial={{opacity: 0, y: 10}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.9, ease: [0.16, 1, 0.3, 1]}}
                className={`font-serif leading-relaxed ${
                  isLast
                    ? 'pt-1 text-xl font-medium text-[#F3D98D] sm:text-[1.45rem]'
                    : 'text-lg text-[#FAF4E8]/95 sm:text-xl'
                }`}
              >
                {line}
              </motion.p>
            );
          })}
        </AnimatePresence>
      </div>

      <div className="mt-8 flex min-h-[56px] items-center justify-center">
        {isButtonReady && (
          <motion.button
            type="button"
            onClick={onReveal}
            initial={{opacity: 0, y: 12}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.7, ease: [0.16, 1, 0.3, 1]}}
            whileHover={{scale: 1.025}}
            whileTap={{scale: 0.98}}
            className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-gradient-to-r from-[#F3D98D] via-[#DFB756] to-[#C89A36] px-8 py-3.5 text-sm font-semibold tracking-wide text-[#171E30] shadow-[0_12px_36px_rgba(243,217,141,0.34)] transition-shadow duration-200 hover:shadow-[0_14px_44px_rgba(243,217,141,0.48)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3D98D]"
          >
            Descobrir o verdadeiro significado
          </motion.button>
        )}
      </div>
    </motion.section>
  );
}
