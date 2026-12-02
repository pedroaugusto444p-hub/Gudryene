import {useCallback, useEffect, useState} from 'react';
import {AnimatePresence} from 'motion/react';
import {AmbientBackground} from './components/AmbientBackground';
import {ClosingScreen} from './components/ClosingScreen';
import {FinalScreen} from './components/FinalScreen';
import {MusicToggle} from './components/MusicToggle';
import {QuizScreen} from './components/QuizScreen';
import {RevealSequence} from './components/RevealSequence';
import {SuspenseScreen} from './components/SuspenseScreen';
import {WelcomeScreen} from './components/WelcomeScreen';
import {QUIZ_QUESTIONS} from './config/giftConfig';
import {ambientMusic} from './utils/ambientMusic';

type ExperienceStage =
  | 'welcome'
  | 'quiz'
  | 'suspense'
  | 'revealing'
  | 'final'
  | 'closing';

export default function App() {
  const [stage, setStage] = useState<ExperienceStage>('welcome');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [musicEnabled, setMusicEnabled] = useState(false);

  useEffect(() => {
    return () => {
      ambientMusic.stop();
    };
  }, []);

  const handleToggleMusic = useCallback(() => {
    setMusicEnabled((prev) => {
      if (!prev) {
        const started = ambientMusic.start();
        return started;
      }
      ambientMusic.stop();
      return false;
    });
  }, []);

  const handleStartQuiz = useCallback(() => {
    setQuestionIndex(0);
    setStage('quiz');
  }, []);

  const handleSelectAnswer = useCallback(
    (questionId: number, optionIndex: number) => {
      setAnswers((prev) => ({...prev, [questionId]: optionIndex}));
    },
    [],
  );

  const handleAdvanceQuiz = useCallback(() => {
    if (questionIndex < QUIZ_QUESTIONS.length - 1) {
      setQuestionIndex((prev) => prev + 1);
    } else {
      setStage('suspense');
    }
  }, [questionIndex]);

  const handleBackQuiz = useCallback(() => {
    if (questionIndex > 0) {
      setQuestionIndex((prev) => prev - 1);
    } else {
      setStage('welcome');
    }
  }, [questionIndex]);

  const handleStartReveal = useCallback(() => {
    setStage('revealing');
  }, []);

  const handleRevealComplete = useCallback(() => {
    setStage('final');
    window.scrollTo({top: 0, behavior: 'smooth'});
  }, []);

  const handleGoToClosing = useCallback(() => {
    setStage('closing');
    window.scrollTo({top: 0, behavior: 'smooth'});
  }, []);

  const handleReadAgain = useCallback(() => {
    setStage('final');
    window.scrollTo({top: 0, behavior: 'smooth'});
  }, []);

  const handleRestart = useCallback(() => {
    setAnswers({});
    setQuestionIndex(0);
    setStage('welcome');
    window.scrollTo({top: 0, behavior: 'smooth'});
  }, []);

  const backgroundMode =
    stage === 'revealing'
      ? 'deep-night'
      : stage === 'final' || stage === 'closing'
        ? 'revealed'
        : 'night';

  return (
    <div className="relative flex min-h-dvh flex-col overflow-x-hidden">
      <AmbientBackground mode={backgroundMode} />

      {/* Minimal Top Utility Bar (Music Toggle Only) */}
      <header className="relative z-30 mx-auto flex w-full max-w-5xl items-center justify-end px-4 pt-4 sm:px-6 sm:pt-5">
        <MusicToggle enabled={musicEnabled} onToggle={handleToggleMusic} />
      </header>

      {/* Main Centered Experience Stage */}
      <main className="relative z-20 mx-auto flex w-full max-w-5xl flex-1 items-center justify-center px-4 py-6 sm:px-6 sm:py-10">
        <AnimatePresence mode="wait">
          {stage === 'welcome' && <WelcomeScreen onStart={handleStartQuiz} />}

          {stage === 'quiz' && (
            <QuizScreen
              questions={QUIZ_QUESTIONS}
              currentIndex={questionIndex}
              answers={answers}
              onSelectAnswer={handleSelectAnswer}
              onAdvance={handleAdvanceQuiz}
              onBack={handleBackQuiz}
            />
          )}

          {stage === 'suspense' && (
            <SuspenseScreen onReveal={handleStartReveal} />
          )}

          {stage === 'revealing' && (
            <RevealSequence onComplete={handleRevealComplete} />
          )}

          {stage === 'final' && <FinalScreen onContinue={handleGoToClosing} />}

          {stage === 'closing' && (
            <ClosingScreen
              answers={answers}
              onReadAgain={handleReadAgain}
              onRestart={handleRestart}
            />
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
