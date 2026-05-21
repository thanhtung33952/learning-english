import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Volume2, Check, X, RotateCcw, Sparkles } from 'lucide-react';
import { useStore } from '../store/useStore';
import { ALL_LESSONS } from '../data/lessons';
import { getWordExplanation } from '../services/gemini';

export default function FlashcardScreen() {
  const { setScreen, selectedLessonId, markWordLearned, addXP, settings } = useStore();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [direction, setDirection] = useState<'left' | 'right' | null>(null);
  const [done, setDone] = useState(false);
  const [correct, setCorrect] = useState(0);
  const [aiExplanation, setAiExplanation] = useState('');
  const [loadingAI, setLoadingAI] = useState(false);

  const lesson = ALL_LESSONS.find(l => l.id === selectedLessonId);
  const words = lesson?.words || [];

  useEffect(() => {
    setCurrentIndex(0);
    setIsFlipped(false);
    setDone(false);
    setCorrect(0);
  }, [selectedLessonId]);

  const currentWord = words[currentIndex];

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'en-US';
      utter.rate = 0.85;
      window.speechSynthesis.speak(utter);
    }
  };

  const handleSwipe = (isCorrect: boolean) => {
    setDirection(isCorrect ? 'right' : 'left');
    markWordLearned(currentWord.id, isCorrect);
    if (isCorrect) {
      addXP(5);
      setCorrect(c => c + 1);
    }
    setTimeout(() => {
      setDirection(null);
      setIsFlipped(false);
      setAiExplanation('');
      if (currentIndex + 1 >= words.length) {
        setDone(true);
      } else {
        setCurrentIndex(i => i + 1);
      }
    }, 300);
  };

  const handleAIExplain = async () => {
    if (!settings.geminiApiKey) {
      setAiExplanation('⚠️ Vui lòng nhập Gemini API Key trong Cài đặt để sử dụng tính năng AI.');
      return;
    }
    setLoadingAI(true);
    const res = await getWordExplanation(currentWord.english, settings.geminiApiKey);
    setAiExplanation(res.error ? `❌ ${res.error}` : res.text);
    setLoadingAI(false);
  };

  if (!lesson || words.length === 0) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-white text-center">
          <p>Không tìm thấy bài học</p>
          <button onClick={() => setScreen('lessons')} className="mt-4 text-blue-400">Quay lại</button>
        </div>
      </div>
    );
  }

  if (done) {
    const accuracy = Math.round((correct / words.length) * 100);
    return (
      <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center px-4">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="text-center"
        >
          <div className="text-6xl mb-4">{accuracy >= 70 ? '🎉' : '💪'}</div>
          <h2 className="text-white text-2xl font-bold mb-2">Hoàn thành!</h2>
          <p className="text-gray-400 mb-6">{lesson.titleVi}</p>
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-green-900/30 border border-green-700/30 rounded-2xl p-4">
              <div className="text-green-400 font-bold text-2xl">{correct}</div>
              <div className="text-gray-400 text-sm">Đúng</div>
            </div>
            <div className="bg-red-900/30 border border-red-700/30 rounded-2xl p-4">
              <div className="text-red-400 font-bold text-2xl">{words.length - correct}</div>
              <div className="text-gray-400 text-sm">Sai</div>
            </div>
          </div>
          <div className="text-yellow-400 font-bold text-lg mb-6">+{correct * 5} XP</div>
          <div className="flex gap-3">
            <button
              onClick={() => { setCurrentIndex(0); setIsFlipped(false); setDone(false); setCorrect(0); }}
              className="flex-1 bg-gray-800 text-white rounded-2xl py-3 flex items-center justify-center gap-2"
            >
              <RotateCcw size={16} />
              Học lại
            </button>
            <button
              onClick={() => setScreen('lesson-detail')}
              className="flex-1 bg-blue-600 text-white rounded-2xl py-3"
            >
              Tiếp tục
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col">
      {/* Header */}
      <div className="px-4 pt-8 pb-4">
        <div className="flex items-center justify-between mb-4">
          <button onClick={() => setScreen('lesson-detail')} className="flex items-center gap-2 text-gray-400">
            <ArrowLeft size={20} />
          </button>
          <div className="text-center">
            <div className="text-white font-semibold text-sm">{lesson.titleVi}</div>
            <div className="text-gray-500 text-xs">{currentIndex + 1} / {words.length}</div>
          </div>
          <button onClick={() => speak(currentWord.english)} className="text-blue-400">
            <Volume2 size={20} />
          </button>
        </div>

        {/* Progress */}
        <div className="w-full bg-gray-800 rounded-full h-1.5">
          <div
            className="bg-blue-500 h-1.5 rounded-full transition-all duration-500"
            style={{ width: `${((currentIndex) / words.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Card */}
      <div className="flex-1 flex flex-col items-center justify-center px-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: direction === 'right' ? -100 : direction === 'left' ? 100 : 0, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: direction === 'right' ? 200 : -200 }}
            transition={{ duration: 0.3 }}
            className="w-full perspective-1000"
          >
            <motion.div
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={{ duration: 0.5 }}
              style={{ transformStyle: 'preserve-3d' as 'preserve-3d', minHeight: '280px' }}
              onClick={() => { setIsFlipped(!isFlipped); if (!isFlipped) speak(currentWord.english); }}
              className="relative w-full"
            >
              {/* Front */}
              <div
                className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-3xl p-6 flex flex-col items-center justify-center"
                style={{ backfaceVisibility: 'hidden' as 'hidden' }}
              >
                <div className="text-xs text-gray-500 mb-4 uppercase tracking-wider">Tiếng Anh</div>
                <h2 className="text-white text-4xl font-bold text-center mb-2">{currentWord.english}</h2>
                <p className="text-blue-400 text-lg">{currentWord.pronunciation}</p>
                <p className="text-gray-500 text-xs mt-4">Nhấn để xem nghĩa</p>
              </div>

              {/* Back */}
              <div
                className="absolute inset-0 bg-gradient-to-br from-blue-900 to-indigo-900 border border-blue-700/50 rounded-3xl p-6 flex flex-col items-center justify-center"
                style={{ backfaceVisibility: 'hidden' as 'hidden', transform: 'rotateY(180deg)' }}
              >
                <div className="text-xs text-blue-300 mb-4 uppercase tracking-wider">Tiếng Việt</div>
                <h2 className="text-white text-3xl font-bold text-center mb-2">{currentWord.vietnamese}</h2>
                <p className="text-blue-300 text-sm text-center mt-2 italic">"{currentWord.example}"</p>
                <p className="text-blue-400 text-xs text-center mt-1">({currentWord.exampleVi})</p>
              </div>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* AI Explain Button */}
        {isFlipped && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full mt-3">
            <button
              onClick={handleAIExplain}
              disabled={loadingAI}
              className="w-full bg-purple-900/50 border border-purple-700/50 rounded-2xl py-2.5 flex items-center justify-center gap-2"
            >
              <Sparkles size={16} className="text-purple-400" />
              <span className="text-purple-300 text-sm">{loadingAI ? 'Đang phân tích...' : 'AI giải thích chi tiết'}</span>
            </button>

            {aiExplanation && (
              <div className="mt-2 bg-purple-900/20 border border-purple-700/30 rounded-2xl p-3">
                <p className="text-purple-200 text-xs whitespace-pre-wrap">{aiExplanation}</p>
              </div>
            )}
          </motion.div>
        )}

        {/* Action Buttons */}
        {isFlipped && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex gap-4 mt-4 w-full"
          >
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => handleSwipe(false)}
              className="flex-1 bg-red-900/50 border-2 border-red-500/50 rounded-2xl py-4 flex flex-col items-center gap-1"
            >
              <X size={24} className="text-red-400" />
              <span className="text-red-400 text-sm font-medium">Chưa biết</span>
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => handleSwipe(true)}
              className="flex-1 bg-green-900/50 border-2 border-green-500/50 rounded-2xl py-4 flex flex-col items-center gap-1"
            >
              <Check size={24} className="text-green-400" />
              <span className="text-green-400 text-sm font-medium">Đã biết!</span>
            </motion.button>
          </motion.div>
        )}

        {!isFlipped && (
          <p className="text-gray-600 text-xs mt-4">👆 Nhấn vào thẻ để lật</p>
        )}
      </div>
    </div>
  );
}
