import {motion} from 'motion/react';
import {BookOpen, MessageCircle, RotateCcw} from 'lucide-react';
import {buildWhatsAppAnswersUrl, CLOSING_COPY} from '../config/giftConfig';
import {MoonIllustration} from './MoonIllustration';

interface ClosingScreenProps {
  answers: Record<number, number>;
  onReadAgain: () => void;
  onRestart: () => void;
}

export function ClosingScreen({
  answers,
  onReadAgain,
  onRestart,
}: ClosingScreenProps) {
  const whatsappUrl = buildWhatsAppAnswersUrl(answers);

  return (
    <motion.section
      key="closing"
      initial={{opacity: 0, y: 16}}
      animate={{opacity: 1, y: 0}}
      exit={{opacity: 0, y: -12}}
      transition={{duration: 0.8, ease: [0.16, 1, 0.3, 1]}}
      className="mx-auto flex w-full max-w-lg flex-col items-center text-center"
    >
      <div className="w-full rounded-3xl border border-[#E8C673]/22 bg-[#141E36]/75 px-6 py-10 shadow-[0_24px_60px_rgba(4,8,20,0.48)] backdrop-blur-md sm:px-10 sm:py-12">
        <div className="mb-6">
          <MoonIllustration mood="closing" size="lg" />
        </div>

        <p className="mx-auto max-w-md font-serif text-2xl leading-snug font-medium text-[#FAF4E8] sm:text-[1.75rem]">
          {CLOSING_COPY.phrase}
        </p>

        <div className="mt-9 flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={onReadAgain}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#E8C673]/45 bg-[#E8C673]/14 px-7 py-2.5 text-sm font-medium text-[#F6E6B8] transition-colors duration-200 hover:bg-[#E8C673]/24 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3D98D] sm:w-auto sm:min-w-[210px]"
          >
            <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{CLOSING_COPY.readAgainButton}</span>
          </button>

          <div className="mt-3 flex flex-col items-center gap-2 sm:flex-row sm:gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-[#E5D7BC] transition-colors hover:text-[#F3D98D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3D98D]"
            >
              <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Enviar respostas no WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={onRestart}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-[#B8B0A4] transition-colors hover:text-[#FAF4E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3D98D]"
            >
              <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{CLOSING_COPY.restartButton}</span>
            </button>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
