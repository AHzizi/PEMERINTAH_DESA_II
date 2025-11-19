import { Github } from 'lucide-react';

interface FooterProps {
  darkMode: boolean;
}

export default function Footer({ darkMode }: FooterProps) {
  return (
    <footer className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-t mt-8`}>
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex items-center justify-center gap-2">
          <a
            href="https://github.com/ahzizi"
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center gap-2 transition-colors ${
              darkMode
                ? 'text-gray-400 hover:text-pink-400'
                : 'text-gray-600 hover:text-pink-600'
            }`}
          >
            <Github className="w-5 h-5" />
            <span className="font-medium">AHzizi</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
