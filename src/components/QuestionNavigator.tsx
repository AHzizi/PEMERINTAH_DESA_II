interface QuestionNavigatorProps {
  totalQuestions: number;
  currentQuestion: number;
  answers: Record<number, number>;
  onNavigate: (questionId: number) => void;
  darkMode: boolean;
}

export default function QuestionNavigator({
  totalQuestions,
  currentQuestion,
  answers,
  onNavigate,
  darkMode,
}: QuestionNavigatorProps) {
  return (
    <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-4`}>
      <h3 className={`font-semibold mb-3 ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
        Navigasi Soal
      </h3>
      <div className="grid grid-cols-5 gap-2">
        {Array.from({ length: totalQuestions }, (_, i) => i + 1).map((num) => {
          const isAnswered = answers[num] !== undefined;
          const isCurrent = currentQuestion === num;

          return (
            <button
              key={num}
              onClick={() => onNavigate(num)}
              className={`
                aspect-square rounded-lg font-semibold text-sm transition-all transform hover:scale-110
                ${isCurrent
                  ? 'bg-red-500 text-white ring-4 ring-red-300 dark:ring-red-700'
                  : isAnswered
                  ? 'bg-pink-400 text-white hover:bg-pink-500'
                  : darkMode
                  ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }
              `}
            >
              {num}
            </button>
          );
        })}
      </div>
      <div className={`mt-4 space-y-2 text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-500 rounded"></div>
          <span>Soal Saat Ini</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-pink-400 rounded"></div>
          <span>Sudah Dijawab</span>
        </div>
        <div className={`flex items-center gap-2`}>
          <div className={`w-4 h-4 rounded ${darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}></div>
          <span>Belum Dijawab</span>
        </div>
      </div>
    </div>
  );
}
