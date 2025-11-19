import { useState, useEffect } from 'react';
import UserEntryForm from './components/UserEntryForm';
import QuizInterface from './components/QuizInterface';
import ResultsPage from './components/ResultsPage';
import DarkModeToggle from './components/DarkModeToggle';
import Footer from './components/Footer';
import { UserData, Question } from './types/quiz';
import questionsData from './data/questions.json';

type AppState = 'entry' | 'quiz' | 'results';

function App() {
  const [appState, setAppState] = useState<AppState>('entry');
  const [userData, setUserData] = useState<UserData | null>(null);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [timeTaken, setTimeTaken] = useState(0);
  const [darkMode, setDarkMode] = useState(false);

  const questions: Question[] = questionsData;

  useEffect(() => {
    const savedDarkMode = localStorage.getItem('darkMode');
    if (savedDarkMode === 'true') {
      setDarkMode(true);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('darkMode', darkMode.toString());
  }, [darkMode]);

  const handleStart = (user: UserData) => {
    setUserData(user);
    setAppState('quiz');
  };

  const handleComplete = (finalAnswers: Record<number, number>, time: number) => {
    setAnswers(finalAnswers);
    setTimeTaken(time);
    setAppState('results');
  };

  const handleRestart = () => {
    setAnswers({});
    setTimeTaken(0);
    setUserData(null);
    setAppState('entry');
    localStorage.removeItem('quizProgress');
  };

  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev);
  };

  return (
    <>
      <DarkModeToggle darkMode={darkMode} onToggle={toggleDarkMode} />

      {appState === 'entry' && (
        <UserEntryForm onStart={handleStart} darkMode={darkMode} />
      )}

      {appState === 'quiz' && userData && (
        <QuizInterface
          questions={questions}
          userData={userData}
          onComplete={handleComplete}
          darkMode={darkMode}
        />
      )}

      {appState === 'results' && userData && (
        <ResultsPage
          questions={questions}
          answers={answers}
          userData={userData}
          timeTaken={timeTaken}
          onRestart={handleRestart}
          darkMode={darkMode}
        />
      )}

      {appState !== 'quiz' && <Footer darkMode={darkMode} />}
    </>
  );
}

export default App;
