import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Check, X, Clock, Trophy } from 'lucide-react';
import { useStore } from '../store/useStore';
import { getAllWords, Word } from '../data/lessons';
import Confetti from 'react-confetti';

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

interface ReviewQuestion {
  word: Word;
  options: string[];
  correct: string;
}

export default function ReviewScreen() {
  const { setScreen, progress, markWordLearned, addXP } = useStore();
  const [questions, setQuestions] = useState<ReviewQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reviewIds = Object.values(progress)
      .filter(p => p.learned && p.nextReview <= Date.now())
      .map(p => p.wordId);

    const allWords = getAllWords();
    let reviewWords: Word[];

    if (reviewIds.length === 0) {
      // If no words due for review, pick random learned words or all words
      const learnedIds = Object.values(progress).filter(p => p.learned).map(p => p.wordId);
      if (learnedIds.length > 0) {
        reviewWords = shuffle(allWords.filter(w => learnedIds.includes(w.id))).slice(0, 10);
      } else {
        reviewWords = shuffle(allWords).slice(0, 10);
      }
    } else {
      reviewWords = shuffle(allWords.filter(w => reviewIds.includes(w.id))).slice(0, 10);
    }

    const qs: ReviewQuestion[] = reviewWords.map(word => {
      const distractors = shuffle(allWords.filter(w => w.id !== word.id)).slice(0, 3).map(w => w.vietnamese);
      const options = shuffle([word.vietnamese, ...distractors]);
      return { word, options, correct: word.vietnamese };
    });

    setQuestions(qs);
  }, []);

  const handleAnswer = (opt: string) => {
    if (selected !== null || questions.length === 0) return;
    setSelected(opt);
    const q = questions[currentIndex];
    const isCorrect = opt === q.correct;
    markWordLearned(q.word.id, isCorrect);
    if (isCorrect) {
      addXP(8);
      setScore(s => s + 8);
    }
    setTimeout(() => {
      setSelected(null);
      if (currentIndex + 1 >= questions.length) setDone(true);
      else setCurrentIndex(i => i + 1);
    }, 1200);
  };

  const reviewDue = Object.values(progress).filter(p => p.learned && p.nextReview <= Date.now()).length;

  if (questions.length === 0) {
    return (
      <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center px-4">
        <div className="text-center">
          <Clock size={64} className="text-gray-600 mx-auto mb-4" />
          <h2 className="text-white text-xl font-bold mb-2">Chưa có từ cần ôn</h2>
          <p className="text-gray-400 text-sm mb-6">Học thêm từ vựng và quay lại sau 3 ngày để ôn tập!</p>
          <button onClick={() => setScreen('lessons')} className="bg-blue-600 text-white px-6 py-3 rounded-2xl">
            Học từ vựng ngay
          </button>
          <br />
          <button onClick={() => setScreen('home')} className="mt-3 text-gray-500 text-sm">Quay về trang chủ</button>
        </div>
      </div>
    );
  }

  if (done) {
    return (
      <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center px-4">
        <Confetti recycle={false} numberOfPieces={200} />
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-center">
          <Trophy size={64} className="text-yellow-400 mx-auto mb-4" />
          <h2 className="text-white text-2xl font-bold mb-2">Ôn tập hoàn tất! 🎉</h2>
          <p className="text-gray-400 text-sm mb-6">Tuyệt vời! Các từ đã được đặt lịch ôn tiếp sau 3 ngày</p>
          <div className="bg-gray-800 rounded-2xl p-6 mb-6">
            <div className="text-yellow-400 font-bold text-3xl mb-1">{score} XP</div>
            <div className="text-gray-400 text-sm">điểm kiếm được hôm nay</div>
          </div>
          <button onClick={() => setScreen('home')} className="w-full bg-blue-600 text-white rounded-2xl py-3">
            Về trang chủ
          </button>
        </motion.div>
      </div>
    );
  }

  const q = questions[currentIndex];

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col">
      <div className="bg-gradient-to-br from-pink-900 to-rose-900 px-4 pt-8 pb-5">
        <button onClick={() => setScreen('home')} className="flex items-center gap-2 text-pink-300 mb-3">
          <ArrowLeft size={20} />
          <span>Quay lại</span>
        </button>
        <h1 className="text-white text-xl font-bold">🔄 Ôn tập từ vựng</h1>
        <p className="text-pink-300 text-sm mt-0.5">
          {reviewDue > 0 ? `${reviewDue} từ cần ôn hôm nay • Sau 3 ngày ôn tiếp` : 'Ôn lại những từ đã học'}
        </p>
        <div className="w-full bg-black/20 rounded-full h-1.5 mt-3">
          <motion.div
            className="bg-pink-400 h-1.5 rounded-full"
            animate={{ width: `${(currentIndex / questions.length) * 100}%` }}
          />
        </div>
        <div className="flex justify-between mt-1">
          <span className="text-pink-300 text-xs">{currentIndex + 1}/{questions.length}</span>
          <span className="text-yellow-400 text-xs font-bold">{score} XP</span>
        </div>
      </div>

      <div className="flex-1 px-4 py-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
          >
            {/* Question */}
            <div className="bg-gray-800 rounded-3xl p-6 mb-6 text-center">
              <p className="text-gray-400 text-xs mb-3 uppercase">Nghĩa của từ này là gì?</p>
              <h2 className="text-white text-3xl font-bold mb-1">{q.word.english}</h2>
              <p className="text-blue-400 text-sm">{q.word.pronunciation}</p>
              <p className="text-gray-600 text-xs mt-2 italic">"{q.word.example}"</p>
            </div>

            {/* Options */}
            <div className="space-y-3">
              {q.options.map((opt) => {
                let bg = 'bg-gray-800 border-gray-700';
                if (selected !== null) {
                  if (opt === q.correct) bg = 'bg-green-900/50 border-green-500';
                  else if (opt === selected) bg = 'bg-red-900/50 border-red-500';
                }

                return (
                  <motion.button
                    key={opt}
                    whileTap={{ scale: selected ? 1 : 0.97 }}
                    onClick={() => handleAnswer(opt)}
                    className={`w-full border rounded-2xl py-4 px-4 text-left flex items-center justify-between ${bg} transition-colors`}
                  >
                    <span className="text-white font-medium">{opt}</span>
                    {selected !== null && opt === q.correct && <Check size={20} className="text-green-400" />}
                    {selected !== null && opt === selected && opt !== q.correct && <X size={20} className="text-red-400" />}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
