import {useEffect, useRef, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {ArrowLeft, Check} from 'lucide-react';
import type {QuizQuestion} from '../config/giftConfig';

interface QuizScreenProps {
  questions: QuizQuestion[];
  currentIndex: number;
  answers: Record<number, number>;
  onSelectAnswer: (questionId: number, optionIndex: number) => void;
  onAdvance: () => void;
  onBack: () => void;
}

export function QuizScreen({
  questions,
  currentIndex,
  answers,
  onSelectAnswer,
  onAdvance,
  onBack,
}: QuizScreenProps) {
  const question = questions[currentIndex];
  const [lockedSelection, setLockedSelection] = useState<number | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    setLockedSelection(null);
    return () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
      }
    };
  }, [currentIndex]);

  const progressPercent = ((currentIndex + 1) / questions.length) * 100;
  const savedOption = answers[question.id];
  const activeOption =
    lockedSelection !== null ? lockedSelection : savedOption;

  const handleOptionClick = (optionIndex: number) => {
    if (lockedSelection !== null) return;
    setLockedSelection(optionIndex);
    onSelectAnswer(question.id, optionIndex);

    timerRef.current = window.setTimeout(() => {
      onAdvance();
    }, 480);
  };

  return (
    <motion.section
      key="quiz"
      initial={{opacity: 0, y: 12}}
      animate={{opacity: 1, y: 0}}
      exit={{opacity: 0, y: -12}}
      transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
      className="mx-auto w-full max-w-xl"
    >
      {/* Top Progress Bar & Discreet Back Control */}
      <div className="mb-6 px-1">
        <div className="mb-3 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            disabled={lockedSelection !== null}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-2.5 text-xs font-medium text-[#D8CFC0] transition-colors hover:text-[#FAF4E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3D98D] disabled:opacity-40"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Voltar</span>
          </button>

          <span className="text-xs font-medium tracking-wide text-[#F3D98D] tabular-nums">
            Pergunta {currentIndex + 1} de {questions.length}
          </span>
        </div>

        <div
          role="progressbar"
          aria-valuenow={currentIndex + 1}
          aria-valuemin={1}
          aria-valuemax={questions.length}
          aria-label={`Progresso do quiz: pergunta ${currentIndex + 1} de ${questions.length}`}
          className="h-1.5 w-full overflow-hidden rounded-full bg-white/12"
        >
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-[#F3D98D] via-[#DFB756] to-[#C69A38]"
            initial={false}
            animate={{width: `${progressPercent}%`}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
          />
        </div>
      </div>

      {/* Warm Cream-Beige Question Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={question.id}
          initial={{opacity: 0, x: 18}}
          animate={{opacity: 1, x: 0}}
          exit={{opacity: 0, x: -18}}
          transition={{duration: 0.32, ease: [0.16, 1, 0.3, 1]}}
          className="rounded-3xl border border-[#E6D5B4] bg-[#FCF8F1] px-5 py-7 shadow-[0_24px_60px_rgba(4,8,20,0.42)] sm:px-9 sm:py-9"
        >
          <h2 className="font-['Cormorant_Garamond',Georgia,serif] text-[1.68rem] leading-[1.22] font-semibold tracking-tight text-[#1F2433] sm:text-[2.05rem]">
            {question.question}
          </h2>

          <div className="mt-6 flex flex-col gap-3">
            {question.options.map((option, idx) => {
              const isSelected = activeOption === idx;
              const isJustSelected = lockedSelection === idx;

              return (
                <motion.button
                  key={option}
                  type="button"
                  onClick={() => handleOptionClick(idx)}
                  disabled={lockedSelection !== null}
                  initial={{opacity: 0, y: 10}}
                  animate={{
                    opacity: 1,
                    y: 0,
                    scale: isJustSelected ? [1, 1.015, 1] : 1,
                  }}
                  transition={{
                    duration: 0.3,
                    delay: idx * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={lockedSelection === null ? {y: -2} : undefined}
                  whileTap={
                    lockedSelection === null ? {scale: 0.985} : undefined
                  }
                  className={`group relative flex min-h-[56px] w-full items-center justify-between gap-4 overflow-hidden rounded-2xl border px-4 py-3.5 text-left text-[15px] leading-snug transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C69A38] sm:px-5 sm:text-base ${
                    isSelected
                      ? 'border-[#C69A38] bg-gradient-to-r from-[#FDF6E4] to-[#F6E9C8] text-[#1F2433] shadow-[0_8px_22px_rgba(198,154,56,0.18)]'
                      : 'border-[#E7DBC6] bg-[#F5EDE0]/55 text-[#3B342E] hover:border-[#CFAF6C] hover:bg-white'
                  }`}
                >
                  {isJustSelected && (
                    <motion.span
                      aria-hidden="true"
                      initial={{opacity: 0.65, scale: 0.4}}
                      animate={{opacity: 0, scale: 2.4}}
                      transition={{duration: 0.5, ease: 'easeOut'}}
                      className="pointer-events-none absolute inset-0 rounded-2xl bg-[#F3D98D]/35"
                    />
                  )}

                  <span className="relative z-10 font-normal">{option}</span>

                  <span
                    className={`relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
                      isSelected
                        ? 'border-[#C69A38] bg-[#C69A38] text-white'
                        : 'border-[#D4C3A3] bg-white text-transparent group-hover:border-[#C69A38]/60'
                    }`}
                  >
                    <Check
                      className="h-3.5 w-3.5 stroke-[2.5]"
                      aria-hidden="true"
                    />
                  </span>
                </motion.button>
              );
            })}
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.section>
  );
}
