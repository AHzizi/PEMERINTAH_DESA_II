interface ProgressBarProps {
  current: number;
  total: number;
  darkMode: boolean;
}

export default function ProgressBar({ current, total, darkMode }: ProgressBarProps) {
  const percentage = (current / total) * 100;

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-2">
        <span className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
          Progress
        </span>
        <span className={`text-sm font-semibold ${darkMode ? 'text-pink-400' : 'text-pink-600'}`}>
          {current} / {total} soal dijawab
        </span>
      </div>
      <div className={`w-full h-3 rounded-full overflow-hidden ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
        <div
          className="h-full bg-gradient-to-r from-pink-400 to-pink-600 transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
}
