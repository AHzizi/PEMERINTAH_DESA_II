import { useState, useEffect } from 'react';
import { ChevronRight, SkipForward } from 'lucide-react';
import { Question, UserData } from '../types/quiz';
import Timer from './Timer';
import QuestionNavigator from './QuestionNavigator';
import ProgressBar from './ProgressBar';

interface QuizInterfaceProps {
  questions: Question[];
  userData: UserData;
  onComplete: (answers: Record<number, number>, timeTaken: number) => void;
  darkMode: boolean;
}

export default function QuizInterface({
  questions,
  userData,
  onComplete,
  darkMode,
}: QuizInterfaceProps) {
  const QUIZ_DURATION = 20 * 60;
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [timeRemaining, setTimeRemaining] = useState(QUIZ_DURATION);
  const [showUnansweredAlert, setShowUnansweredAlert] = useState(false);

  const currentQuestion = questions[currentQuestionIndex];
  const totalQuestions = questions.length;
  const answeredCount = Object.keys(answers).length;

  useEffect(() => {
    const saved = localStorage.getItem('quizProgress');
    if (saved) {
      const { answers: savedAnswers, timeRemaining: savedTime, currentIndex } = JSON.parse(saved);
      setAnswers(savedAnswers);
      setTimeRemaining(savedTime);
      setCurrentQuestionIndex(currentIndex);
    }
  }, []);

  useEffect(() => {
    const progress = {
      answers,
      timeRemaining,
      currentIndex: currentQuestionIndex,
    };
    localStorage.setItem('quizProgress', JSON.stringify(progress));
  }, [answers, timeRemaining, currentQuestionIndex]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          handleSubmit(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [answers]);

  const handleAnswerSelect = (optionIndex: number) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIndex,
    }));
  };

  const handleNext = () => {
    if (currentQuestionIndex === totalQuestions - 1) {
      const unanswered = questions.filter((q) => answers[q.id] === undefined);
      if (unanswered.length > 0) {
        setShowUnansweredAlert(true);
        return;
      }
      handleSubmit(false);
    } else {
      setCurrentQuestionIndex((prev) => prev + 1);
    }
  };

  const handleSkip = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    }
  };

  const handleNavigate = (questionId: number) => {
    const index = questions.findIndex((q) => q.id === questionId);
    if (index !== -1) {
      setCurrentQuestionIndex(index);
    }
  };

  const handleSubmit = (autoSubmit: boolean) => {
    const timeTaken = QUIZ_DURATION - timeRemaining;
    localStorage.removeItem('quizProgress');
    onComplete(answers, timeTaken);
  };

  const handleForceSubmit = () => {
    setShowUnansweredAlert(false);
    handleSubmit(false);
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-pink-50 to-white'} p-4`}>
      <div className="max-w-7xl mx-auto">
        <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-2xl p-6 mb-4`}>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <div>
              <h1 className={`text-2xl font-bold ${darkMode ? 'text-pink-400' : 'text-pink-600'}`}>
                LATIHAN SOAL PEMERINTAH DESA II
              </h1>
              <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Peserta: {userData.firstName} {userData.lastName}
              </p>
            </div>
            <Timer timeRemaining={timeRemaining} darkMode={darkMode} />
          </div>

          <ProgressBar current={answeredCount} total={totalQuestions} darkMode={darkMode} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 space-y-4">
            <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-6`}>
              <div className="mb-6">
                <span className={`text-sm font-semibold ${darkMode ? 'text-pink-400' : 'text-pink-600'}`}>
                  Soal {currentQuestionIndex + 1} dari {totalQuestions}
                </span>
                <h2 className={`text-xl font-bold mt-2 ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>
                  {currentQuestion.question}
                </h2>
              </div>

              <div className="space-y-3">
                {currentQuestion.options.map((option, index) => {
                  const optionLetter = String.fromCharCode(65 + index);
                  const isSelected = answers[currentQuestion.id] === index;

                  return (
                    <button
                      key={index}
                      onClick={() => handleAnswerSelect(index)}
                      className={`w-full text-left p-4 rounded-lg border-2 transition-all transform hover:scale-[1.02] ${
                        isSelected
                          ? 'border-pink-500 bg-pink-50 dark:bg-pink-900/30 dark:border-pink-400'
                          : darkMode
                          ? 'border-gray-700 bg-gray-700 hover:border-gray-600 hover:bg-gray-600'
                          : 'border-gray-200 hover:border-pink-300 hover:bg-pink-50'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-semibold ${
                            isSelected
                              ? 'bg-pink-500 text-white'
                              : darkMode
                              ? 'bg-gray-600 text-gray-300'
                              : 'bg-gray-200 text-gray-700'
                          }`}
                        >
                          {optionLetter}
                        </span>
                        <span className={`flex-1 ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>
                          {option}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={handleSkip}
                  disabled={currentQuestionIndex === totalQuestions - 1}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 px-6 rounded-lg font-semibold transition-all ${
                    currentQuestionIndex === totalQuestions - 1
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed dark:bg-gray-700 dark:text-gray-500'
                      : darkMode
                      ? 'bg-gray-700 text-gray-200 hover:bg-gray-600'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  <SkipForward className="w-5 h-5" />
                  Lewati
                </button>
                <button
                  onClick={handleNext}
                  className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white font-semibold py-3 px-6 rounded-lg transition-all transform hover:scale-105"
                >
                  {currentQuestionIndex === totalQuestions - 1 ? 'Selesai' : 'Selanjutnya'}
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <QuestionNavigator
              totalQuestions={totalQuestions}
              currentQuestion={currentQuestion.id}
              answers={answers}
              onNavigate={handleNavigate}
              darkMode={darkMode}
            />
          </div>
        </div>
      </div>

      {showUnansweredAlert && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-2xl p-6 max-w-md w-full`}>
            <h3 className={`text-xl font-bold mb-4 ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>
              Ada Soal yang Belum Dijawab
            </h3>
            <p className={`mb-6 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Anda masih memiliki {totalQuestions - answeredCount} soal yang belum dijawab.
              Apakah Anda yakin ingin menyelesaikan kuis sekarang?
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowUnansweredAlert(false)}
                className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all ${
                  darkMode
                    ? 'bg-gray-700 text-gray-200 hover:bg-gray-600'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Tinjau Ulang
              </button>
              <button
                onClick={handleForceSubmit}
                className="flex-1 bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white font-semibold py-3 px-6 rounded-lg transition-all"
              >
                Tetap Selesai
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
