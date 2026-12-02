import {motion} from 'motion/react';
import {WELCOME_COPY} from '../config/giftConfig';
import {MoonIllustration} from './MoonIllustration';

interface WelcomeScreenProps {
  onStart: () => void;
}

export function WelcomeScreen({onStart}: WelcomeScreenProps) {
  return (
    <motion.section
      key="welcome"
      initial={{opacity: 0, y: 16}}
      animate={{opacity: 1, y: 0}}
      exit={{opacity: 0, y: -14}}
      transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
      className="mx-auto flex w-full max-w-lg flex-col items-center text-center"
    >
      <div className="w-full rounded-3xl border border-[#E8C673]/20 bg-[#141E36]/75 px-6 py-9 shadow-[0_24px_60px_rgba(4,8,20,0.45)] backdrop-blur-md sm:px-10 sm:py-11">
        <div className="mb-4">
          <MoonIllustration mood="welcome" size="md" />
        </div>

        <h1 className="font-serif text-[2rem] leading-tight font-semibold tracking-tight text-[#FAF4E8] sm:text-[2.45rem]">
          {WELCOME_COPY.title}
        </h1>

        <p className="mt-3 text-base font-medium text-[#F3D98D] sm:text-lg">
          {WELCOME_COPY.subtitle}
        </p>

        <div className="mx-auto mt-5 max-w-md space-y-3 text-[15px] leading-relaxed text-[#E6DDD0] sm:text-base">
          {WELCOME_COPY.paragraphs.map((text, index) => (
            <p
              key={index}
              className={
                index === WELCOME_COPY.paragraphs.length - 1
                  ? 'font-medium text-[#FAF4E8]'
                  : undefined
              }
            >
              {text}
            </p>
          ))}
        </div>

        <div className="mt-8">
          <motion.button
            type="button"
            onClick={onStart}
            whileHover={{scale: 1.02}}
            whileTap={{scale: 0.98}}
            className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-gradient-to-r from-[#F0D388] via-[#DFB756] to-[#C89A36] px-8 py-3.5 text-sm font-semibold tracking-wide text-[#171E30] shadow-[0_10px_28px_rgba(223,183,86,0.28)] transition-shadow duration-200 hover:shadow-[0_12px_34px_rgba(223,183,86,0.42)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3D98D] sm:w-auto sm:min-w-[240px]"
          >
            {WELCOME_COPY.button}
          </motion.button>
        </div>
      </div>
    </motion.section>
  );
}
