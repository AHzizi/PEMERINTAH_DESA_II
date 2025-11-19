import { CheckCircle, XCircle, RotateCcw } from 'lucide-react';
import { Question, UserData } from '../types/quiz';

interface ResultsPageProps {
  questions: Question[];
  answers: Record<number, number>;
  userData: UserData;
  timeTaken: number;
  onRestart: () => void;
  darkMode: boolean;
}

export default function ResultsPage({
  questions,
  answers,
  userData,
  timeTaken,
  onRestart,
  darkMode,
}: ResultsPageProps) {
  const score = questions.reduce((acc, question) => {
    return answers[question.id] === question.correctAnswer ? acc + 1 : acc;
  }, 0);

  const percentage = ((score / questions.length) * 100).toFixed(1);
  const minutes = Math.floor(timeTaken / 60);
  const seconds = timeTaken % 60;

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-pink-50 to-white'} p-4 py-8`}>
      <div className="max-w-4xl mx-auto">
        <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-2xl p-8 mb-6`}>
          <div className="text-center mb-8">
            <h1 className={`text-3xl font-bold mb-2 ${darkMode ? 'text-pink-400' : 'text-pink-600'}`}>
              Hasil Kuis
            </h1>
            <h2 className={`text-xl font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              LATIHAN SOAL PEMERINTAH DESA II
            </h2>
          </div>

          <div className={`${darkMode ? 'bg-gray-700' : 'bg-gradient-to-r from-pink-50 to-pink-100'} rounded-xl p-6 mb-6`}>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-1`}>Nama Peserta</p>
                <p className={`text-lg font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>
                  {userData.firstName} {userData.lastName}
                </p>
              </div>
              <div>
                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-1`}>Waktu yang Digunakan</p>
                <p className={`text-lg font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>
                  {minutes} menit {seconds} detik
                </p>
              </div>
            </div>

            <div className="mt-6 text-center">
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-2`}>Skor Anda</p>
              <p className={`text-5xl font-bold ${darkMode ? 'text-pink-400' : 'text-pink-600'}`}>
                {score} / {questions.length}
              </p>
              <p className={`text-2xl font-semibold mt-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                {percentage}%
              </p>
              <div className="mt-4">
                {percentage >= '80' ? (
                  <span className="inline-block bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 px-4 py-2 rounded-full font-semibold">
                    Luar Biasa!
                  </span>
                ) : percentage >= '60' ? (
                  <span className="inline-block bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 px-4 py-2 rounded-full font-semibold">
                    Bagus!
                  </span>
                ) : (
                  <span className="inline-block bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200 px-4 py-2 rounded-full font-semibold">
                    Perlu Belajar Lagi
                  </span>
                )}
              </div>
            </div>
          </div>

          <button
            onClick={onRestart}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white font-semibold py-3 px-6 rounded-lg transition-all transform hover:scale-105"
          >
            <RotateCcw className="w-5 h-5" />
            Ulangi Kuis
          </button>
        </div>

        <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-2xl p-8`}>
          <h3 className={`text-2xl font-bold mb-6 ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>
            Pembahasan Soal
          </h3>

          <div className="space-y-6">
            {questions.map((question, index) => {
              const userAnswer = answers[question.id];
              const isCorrect = userAnswer === question.correctAnswer;
              const answered = userAnswer !== undefined;

              return (
                <div
                  key={question.id}
                  className={`border-2 rounded-xl p-6 ${
                    isCorrect
                      ? darkMode
                        ? 'border-green-700 bg-green-900/20'
                        : 'border-green-200 bg-green-50'
                      : answered
                      ? darkMode
                        ? 'border-red-700 bg-red-900/20'
                        : 'border-red-200 bg-red-50'
                      : darkMode
                      ? 'border-gray-700 bg-gray-700/50'
                      : 'border-gray-200 bg-gray-50'
                  }`}
                >
                  <div className="flex items-start gap-3 mb-4">
                    {isCorrect ? (
                      <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400 flex-shrink-0 mt-1" />
                    ) : answered ? (
                      <XCircle className="w-6 h-6 text-red-600 dark:text-red-400 flex-shrink-0 mt-1" />
                    ) : (
                      <div className="w-6 h-6 rounded-full bg-gray-400 flex-shrink-0 mt-1"></div>
                    )}
                    <div className="flex-1">
                      <p className={`font-semibold mb-2 ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>
                        {index + 1}. {question.question}
                      </p>
                    </div>
                  </div>

                  <div className="ml-9 space-y-3">
                    {question.options.map((option, optIndex) => {
                      const optionLetter = String.fromCharCode(65 + optIndex);
                      const isUserAnswer = userAnswer === optIndex;
                      const isCorrectAnswer = question.correctAnswer === optIndex;

                      return (
                        <div
                          key={optIndex}
                          className={`p-3 rounded-lg ${
                            isCorrectAnswer
                              ? darkMode
                                ? 'bg-green-900/40 border-2 border-green-600'
                                : 'bg-green-100 border-2 border-green-400'
                              : isUserAnswer
                              ? darkMode
                                ? 'bg-red-900/40 border-2 border-red-600'
                                : 'bg-red-100 border-2 border-red-400'
                              : darkMode
                              ? 'bg-gray-700'
                              : 'bg-white border border-gray-200'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span
                              className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-sm font-semibold ${
                                isCorrectAnswer
                                  ? 'bg-green-600 text-white dark:bg-green-500'
                                  : isUserAnswer
                                  ? 'bg-red-600 text-white dark:bg-red-500'
                                  : darkMode
                                  ? 'bg-gray-600 text-gray-300'
                                  : 'bg-gray-300 text-gray-700'
                              }`}
                            >
                              {optionLetter}
                            </span>
                            <span className={darkMode ? 'text-gray-200' : 'text-gray-800'}>
                              {option}
                            </span>
                            {isCorrectAnswer && (
                              <span className="ml-auto text-sm font-semibold text-green-700 dark:text-green-400">
                                Jawaban Benar
                              </span>
                            )}
                            {isUserAnswer && !isCorrectAnswer && (
                              <span className="ml-auto text-sm font-semibold text-red-700 dark:text-red-400">
                                Jawaban Anda
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}

                    {!answered && (
                      <div className={`mt-3 p-3 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-yellow-50 border border-yellow-200'}`}>
                        <p className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-yellow-800'}`}>
                          Soal ini tidak dijawab
                        </p>
                      </div>
                    )}

                    <div className={`mt-4 p-4 rounded-lg ${darkMode ? 'bg-gray-700/50' : 'bg-blue-50 border border-blue-200'}`}>
                      <p className={`text-sm font-semibold mb-2 ${darkMode ? 'text-blue-400' : 'text-blue-800'}`}>
                        Penjelasan:
                      </p>
                      <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                        {question.explanation}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
