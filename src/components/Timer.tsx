import { Clock } from 'lucide-react';

interface TimerProps {
  timeRemaining: number;
  darkMode: boolean;
}

export default function Timer({ timeRemaining, darkMode }: TimerProps) {
  const minutes = Math.floor(timeRemaining / 60);
  const seconds = timeRemaining % 60;

  const isLowTime = timeRemaining < 60;

  return (
    <div className={`flex items-center gap-2 px-4 py-2 rounded-lg ${
      isLowTime
        ? 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-200'
        : darkMode
        ? 'bg-gray-700 text-gray-200'
        : 'bg-pink-100 text-pink-700'
    }`}>
      <Clock className="w-5 h-5" />
      <span className="font-mono font-semibold text-lg">
        {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
      </span>
    </div>
  );
}
