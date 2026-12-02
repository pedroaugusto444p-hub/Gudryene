import {useState} from 'react';
import {motion} from 'motion/react';
import {ArrowRight} from 'lucide-react';
import {
  FINAL_MESSAGE,
  GIFT_NECKLACE_ALT,
  GIFT_NECKLACE_IMAGE,
} from '../config/giftConfig';

interface FinalScreenProps {
  onContinue: () => void;
}

export function FinalScreen({onContinue}: FinalScreenProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <motion.section
      key="final"
      initial={{opacity: 0, y: 18}}
      animate={{opacity: 1, y: 0}}
      exit={{opacity: 0, y: -12}}
      transition={{duration: 0.9, ease: [0.16, 1, 0.3, 1]}}
      className="mx-auto w-full max-w-5xl pb-8"
    >
      <div className="rounded-3xl border border-[#E5D3B0] bg-[#FCF8F1] px-5 py-8 shadow-[0_26px_70px_rgba(4,8,20,0.48)] sm:px-10 sm:py-11">
        {/* Title */}
        <motion.h1
          initial={{opacity: 0, y: 10}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1]}}
          className="mx-auto max-w-2xl text-center font-serif text-[1.85rem] leading-tight font-semibold text-[#1F2433] sm:text-[2.45rem]"
        >
          {FINAL_MESSAGE.title}
        </motion.h1>

        {/* Balanced Editorial Letter + Necklace Presentation */}
        <div className="mt-7 grid grid-cols-1 items-start gap-8 lg:mt-10 lg:grid-cols-12 lg:gap-10">
          {/* Necklace Showcase */}
          <motion.div
            initial={{opacity: 0, scale: 0.96}}
            animate={{opacity: 1, scale: 1}}
            transition={{duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1]}}
            className="lg:sticky lg:top-8 lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-2xl border border-[#E5D3B0] bg-[#F5EDE0] shadow-[0_14px_38px_rgba(148,116,58,0.16)]">
              <div className="aspect-[4/3] w-full overflow-hidden">
                {!imageError ? (
                  <img
                    src={GIFT_NECKLACE_IMAGE}
                    alt={GIFT_NECKLACE_ALT}
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#FCF8F1] via-[#F5EDE0] to-[#EADBC0] p-8 text-center">
                    <svg
                      viewBox="0 0 140 140"
                      className="h-32 w-32 drop-shadow-[0_8px_18px_rgba(176,131,37,0.28)]"
                      fill="none"
                      aria-hidden="true"
                    >
                      <defs>
                        <linearGradient
                          id="fallbackGold"
                          x1="30"
                          y1="20"
                          x2="110"
                          y2="120"
                          gradientUnits="userSpaceOnUse"
                        >
                          <stop offset="0%" stopColor="#F6E2A5" />
                          <stop offset="50%" stopColor="#D3A746" />
                          <stop offset="100%" stopColor="#A17921" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M28 16C45 50 58 64 70 67C82 64 95 50 112 16"
                        stroke="url(#fallbackGold)"
                        strokeWidth="1.6"
                        strokeDasharray="2 2"
                      />
                      <circle
                        cx="70"
                        cy="69"
                        r="3.2"
                        stroke="url(#fallbackGold)"
                        strokeWidth="1.6"
                      />
                      <path
                        d="M78 73C65.5 75.5 57.5 87 59.5 99.5C61.5 112 73 120 85.5 118C88.5 117.5 91.2 116.5 93.6 115C86.6 116 79.6 112.4 76 105.8C71.5 97.6 73.6 87.3 81 81.6C83.7 79.5 86.8 78.3 90 78C86.4 74.9 82.4 73.2 78 73Z"
                        fill="url(#fallbackGold)"
                      />
                    </svg>
                    <p className="mt-3 font-serif text-sm text-[#7A6234]">
                      Colar dourado com pingente de lua crescente
                    </p>
                  </div>
                )}
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/40"
              />
            </div>
          </motion.div>

          {/* Personal Letter (Slow staggered reveal) */}
          <div className="lg:col-span-7">
            <div className="space-y-4 text-[15px] leading-[1.78] text-[#3B342E] sm:text-base">
              {FINAL_MESSAGE.paragraphs.map((paragraph, index) => (
                <motion.p
                  key={index}
                  initial={{opacity: 0, y: 10}}
                  animate={{opacity: 1, y: 0}}
                  transition={{
                    duration: 0.7,
                    delay: 0.35 + index * 0.14,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            <motion.div
              initial={{opacity: 0, y: 10}}
              animate={{opacity: 1, y: 0}}
              transition={{
                duration: 0.75,
                delay: 0.35 + FINAL_MESSAGE.paragraphs.length * 0.14,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-7 border-t border-[#E6D9C2] pt-6"
            >
              <p className="font-['Cormorant_Garamond',Georgia,serif] text-[1.32rem] leading-relaxed font-semibold italic text-[#9A721E] sm:text-[1.48rem]">
                {FINAL_MESSAGE.closingHighlight}
              </p>
              <p className="mt-4 text-sm font-medium text-[#5D5247]">
                {FINAL_MESSAGE.signature}
              </p>
            </motion.div>

            <motion.div
              initial={{opacity: 0}}
              animate={{opacity: 1}}
              transition={{
                duration: 0.7,
                delay: 0.55 + FINAL_MESSAGE.paragraphs.length * 0.14,
              }}
              className="mt-8 flex justify-center lg:justify-start"
            >
              <button
                type="button"
                onClick={onContinue}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#CFA548] via-[#C39634] to-[#B08325] px-7 py-3 text-sm font-medium tracking-wide text-white shadow-[0_10px_24px_rgba(176,131,37,0.26)] transition-all duration-200 hover:shadow-[0_12px_30px_rgba(176,131,37,0.38)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A7427] sm:w-auto"
              >
                <span>Continuar</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
