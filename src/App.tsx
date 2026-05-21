import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useStore } from './store/useStore';
import HomeScreen from './components/HomeScreen';
import LessonsScreen from './components/LessonsScreen';
import LessonDetailScreen from './components/LessonDetailScreen';
import FlashcardScreen from './components/FlashcardScreen';
import QuizScreen from './components/QuizScreen';
import SpeakingScreen from './components/SpeakingScreen';
import WritingScreen from './components/WritingScreen';
import GamesScreen from './components/GamesScreen';
import ReviewScreen from './components/ReviewScreen';
import SettingsScreen from './components/SettingsScreen';
import WordMatchGame from './components/games/WordMatchGame';
import HangmanGame from './components/games/HangmanGame';
import FillBlankGame from './components/games/FillBlankGame';
import OnboardingScreen from './components/OnboardingScreen';
import BottomNav from './components/BottomNav';

function App() {
  const { screen } = useStore();
  const [onboardingDone, setOnboardingDone] = useState(() => {
    return !!localStorage.getItem('englishai_onboarded');
  });

  const handleOnboardingDone = () => {
    localStorage.setItem('englishai_onboarded', '1');
    setOnboardingDone(true);
  };

  if (!onboardingDone) {
    return (
      <div className="min-h-screen bg-gray-950 max-w-md mx-auto relative overflow-hidden">
        <OnboardingScreen onDone={handleOnboardingDone} />
      </div>
    );
  }

  const renderScreen = () => {
    switch (screen) {
      case 'home': return <HomeScreen />;
      case 'lessons': return <LessonsScreen />;
      case 'lesson-detail': return <LessonDetailScreen />;
      case 'flashcard': return <FlashcardScreen />;
      case 'quiz': return <QuizScreen />;
      case 'speaking': return <SpeakingScreen />;
      case 'writing': return <WritingScreen />;
      case 'games': return <GamesScreen />;
      case 'review': return <ReviewScreen />;
      case 'settings': return <SettingsScreen />;
      case 'wordmatch': return <WordMatchGame />;
      case 'hangman': return <HangmanGame />;
      case 'fillblank': return <FillBlankGame />;
      default: return <HomeScreen />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 max-w-md mx-auto relative overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={screen}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
          className="min-h-screen pb-16"
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>
      <BottomNav />
    </div>
  );
}

export default App;
