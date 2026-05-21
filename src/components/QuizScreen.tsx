import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Volume2, Check, X, Trophy } from 'lucide-react';
import { useStore } from '../store/useStore';
import { ALL_LESSONS, Word } from '../data/lessons';
import Confetti from 'react-confetti';

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

interface QuizQuestion {
  word: Word;
  options: string[];
  correct: string;
  type: 'en-to-vi' | 'vi-to-en';
}

export default function QuizScreen() {
  const { setScreen, selectedLessonId, markWordLearned, addXP } = useStore();
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);

  const lesson = ALL_LESSONS.find(l => l.id === selectedLessonId);
  const allWords = ALL_LESSONS.flatMap(l => l.words);

  useEffect(() => {
    if (!lesson) return;
    const qs: QuizQuestion[] = lesson.words.map(word => {
      const type = Math.random() > 0.5 ? 'en-to-vi' : 'vi-to-en';
      const distractors = shuffle(allWords.filter(w => w.id !== word.id))
        .slice(0, 3)
        .map(w => type === 'en-to-vi' ? w.vietnamese : w.english);
      const correct = type === 'en-to-vi' ? word.vietnamese : word.english;
      const options = shuffle([correct, ...distractors]);
      return { word, options, correct, type };
    });
    setQuestions(shuffle(qs));
    setCurrentIndex(0);
    setScore(0);
    setDone(false);
    setCombo(0);
    setMaxCombo(0);
  }, [selectedLessonId]);

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'en-US';
      window.speechSynthesis.speak(utter);
    }
  };

  const handleAnswer = (option: string) => {
    if (selected !== null) return;
    setSelected(option);
    const q = questions[currentIndex];
    const isCorrect = option === q.correct;

    markWordLearned(q.word.id, isCorrect);

    if (isCorrect) {
      const newCombo = combo + 1;
      setCombo(newCombo);
      setMaxCombo(m => Math.max(m, newCombo));
      const xp = newCombo >= 3 ? 10 : 5;
      addXP(xp);
      setScore(s => s + xp);
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 1000);
    } else {
      setCombo(0);
    }

    setTimeout(() => {
      setSelected(null);
      if (currentIndex + 1 >= questions.length) {
        setDone(true);
      } else {
        setCurrentIndex(i => i + 1);
      }
    }, 1200);
  };

  if (!lesson || questions.length === 0) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-white text-center">
          <p>Đang tải...</p>
          <button onClick={() => setScreen('lesson-detail')} className="mt-4 text-blue-400">Quay lại</button>
        </div>
      </div>
    );
  }

  if (done) {
    const accuracy = Math.round((score / (questions.length * 5)) * 100);
    return (
      <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center px-4">
        <Confetti recycle={false} numberOfPieces={200} />
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-center">
          <Trophy size={64} className="text-yellow-400 mx-auto mb-4" />
          <h2 className="text-white text-2xl font-bold mb-2">Bài kiểm tra hoàn tất!</h2>
          <div className="grid grid-cols-3 gap-3 my-6">
            <div className="bg-gray-800 rounded-2xl p-3 text-center">
              <div className="text-yellow-400 font-bold text-xl">{score}</div>
              <div className="text-gray-400 text-xs">XP kiếm được</div>
            </div>
            <div className="bg-gray-800 rounded-2xl p-3 text-center">
              <div className="text-green-400 font-bold text-xl">{accuracy}%</div>
              <div className="text-gray-400 text-xs">Chính xác</div>
            </div>
            <div className="bg-gray-800 rounded-2xl p-3 text-center">
              <div className="text-purple-400 font-bold text-xl">{maxCombo}x</div>
              <div className="text-gray-400 text-xs">Combo cao</div>
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <button onClick={() => { setCurrentIndex(0); setScore(0); setDone(false); setCombo(0); }}
              className="flex-1 bg-gray-800 text-white rounded-2xl py-3">
              Làm lại
            </button>
            <button onClick={() => setScreen('lesson-detail')}
              className="flex-1 bg-blue-600 text-white rounded-2xl py-3">
              Xong
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  const q = questions[currentIndex];

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col">
      {showConfetti && <Confetti recycle={false} numberOfPieces={100} height={window.innerHeight} width={window.innerWidth} />}

      {/* Header */}
      <div className="px-4 pt-8 pb-4">
        <div className="flex items-center justify-between mb-3">
          <button onClick={() => setScreen('lesson-detail')} className="text-gray-400">
            <ArrowLeft size={20} />
          </button>
          <div className="flex items-center gap-3">
            {combo >= 3 && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="bg-orange-500 text-white text-xs px-2 py-1 rounded-full font-bold"
              >
                🔥 {combo}x Combo!
              </motion.div>
            )}
            <span className="text-yellow-400 font-bold">{score} XP</span>
          </div>
        </div>
        <div className="w-full bg-gray-800 rounded-full h-2">
          <motion.div
            className="bg-blue-500 h-2 rounded-full"
            animate={{ width: `${((currentIndex) / questions.length) * 100}%` }}
          />
        </div>
        <div className="flex justify-between mt-1">
          <span className="text-gray-500 text-xs">{currentIndex + 1}/{questions.length}</span>
          <span className="text-gray-500 text-xs">{lesson.titleVi}</span>
        </div>
      </div>

      {/* Question */}
      <div className="flex-1 px-4 flex flex-col">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex-1"
          >
            {/* Question Card */}
            <div className="bg-gray-800 rounded-3xl p-6 mb-6 text-center">
              <p className="text-gray-400 text-sm mb-2">
                {q.type === 'en-to-vi' ? '🇺🇸 Nghĩa tiếng Việt của từ này là gì?' : '🇻🇳 Từ tiếng Anh của cụm từ này là gì?'}
              </p>
              <h2 className="text-white text-3xl font-bold mb-2">
                {q.type === 'en-to-vi' ? q.word.english : q.word.vietnamese}
              </h2>
              {q.type === 'en-to-vi' && (
                <div className="flex items-center justify-center gap-2 mt-1">
                  <p className="text-gray-500 text-sm">{q.word.pronunciation}</p>
                  <button onClick={() => speak(q.word.english)}>
                    <Volume2 size={16} className="text-blue-400" />
                  </button>
                </div>
              )}
            </div>

            {/* Options */}
            <div className="grid grid-cols-1 gap-3">
              {q.options.map((option, i) => {
                let bg = 'bg-gray-800 border-gray-700';
                if (selected !== null) {
                  if (option === q.correct) bg = 'bg-green-900/50 border-green-500';
                  else if (option === selected) bg = 'bg-red-900/50 border-red-500';
                }

                return (
                  <motion.button
                    key={option}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    whileTap={{ scale: selected ? 1 : 0.97 }}
                    onClick={() => handleAnswer(option)}
                    className={`border rounded-2xl py-4 px-4 text-left flex items-center justify-between ${bg} transition-colors`}
                  >
                    <span className="text-white font-medium">{option}</span>
                    {selected !== null && option === q.correct && <Check size={20} className="text-green-400" />}
                    {selected !== null && option === selected && option !== q.correct && <X size={20} className="text-red-400" />}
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
