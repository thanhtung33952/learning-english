import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Check, X, RotateCcw } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { ALL_LESSONS, Word } from '../../data/lessons';

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

interface BlankQuestion {
  word: Word;
  sentence: string;
  displaySentence: string;
  options: string[];
  correct: string;
}

export default function FillBlankGame() {
  const { setScreen, addXP, markWordLearned } = useStore();
  const [questions, setQuestions] = useState<BlankQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const allWords = ALL_LESSONS.flatMap(l => l.words);
    const picked = shuffle(allWords).slice(0, 12);
    const qs: BlankQuestion[] = picked.map(word => {
      const sentence = word.example;
      const displaySentence = sentence.replace(new RegExp(word.english, 'gi'), '_____');
      const distractors = shuffle(allWords.filter(w => w.id !== word.id)).slice(0, 3).map(w => w.english);
      const options = shuffle([word.english, ...distractors]);
      return { word, sentence, displaySentence, options, correct: word.english };
    });
    setQuestions(qs);
  }, []);

  const q = questions[currentIndex];

  const handleAnswer = (opt: string) => {
    if (selected !== null) return;
    setSelected(opt);
    const isCorrect = opt.toLowerCase() === q.correct.toLowerCase();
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

  if (!q) return <div className="min-h-screen bg-gray-950 flex items-center justify-center"><div className="text-white">Đang tải...</div></div>;

  if (done) {
    return (
      <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center px-4">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-center">
          <div className="text-6xl mb-4">🎊</div>
          <h2 className="text-white text-2xl font-bold mb-4">Hoàn thành!</h2>
          <div className="bg-gray-800 rounded-2xl p-6 mb-6">
            <div className="text-yellow-400 font-bold text-3xl">{score}</div>
            <div className="text-gray-400">điểm</div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => {
                setCurrentIndex(0);
                setScore(0);
                setDone(false);
                setSelected(null);
                const allWords = ALL_LESSONS.flatMap(l => l.words);
                const picked = shuffle(allWords).slice(0, 12);
                const qs: BlankQuestion[] = picked.map(word => {
                  const sentence = word.example;
                  const displaySentence = sentence.replace(new RegExp(word.english, 'gi'), '_____');
                  const distractors = shuffle(allWords.filter(w => w.id !== word.id)).slice(0, 3).map(w => w.english);
                  const options = shuffle([word.english, ...distractors]);
                  return { word, sentence, displaySentence, options, correct: word.english };
                });
                setQuestions(qs);
              }}
              className="flex-1 bg-orange-600 text-white rounded-2xl py-3 flex items-center justify-center gap-2"
            >
              <RotateCcw size={16} />
              Chơi lại
            </button>
            <button onClick={() => setScreen('games')} className="flex-1 bg-gray-700 text-white rounded-2xl py-3">
              Thoát
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col">
      <div className="bg-gradient-to-br from-orange-900 to-red-900 px-4 pt-8 pb-5">
        <button onClick={() => setScreen('games')} className="flex items-center gap-2 text-orange-300 mb-3">
          <ArrowLeft size={20} />
          <span>Trò chơi</span>
        </button>
        <div className="flex items-center justify-between">
          <h1 className="text-white text-xl font-bold">📝 Điền từ</h1>
          <span className="text-yellow-400 font-bold">{score} điểm</span>
        </div>
        <div className="w-full bg-black/20 rounded-full h-1.5 mt-2">
          <div
            className="bg-orange-400 h-1.5 rounded-full transition-all"
            style={{ width: `${(currentIndex / questions.length) * 100}%` }}
          />
        </div>
        <div className="text-orange-300 text-xs mt-1">{currentIndex + 1}/{questions.length}</div>
      </div>

      <div className="flex-1 px-4 py-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            {/* Sentence */}
            <div className="bg-gray-800 rounded-3xl p-6 mb-4 text-center">
              <p className="text-gray-400 text-xs mb-3 uppercase">Điền từ vào chỗ trống</p>
              <p className="text-white text-lg font-medium leading-relaxed">{q.displaySentence}</p>
              <p className="text-blue-400 text-sm mt-3 italic">({q.word.exampleVi.replace(new RegExp(q.word.vietnamese, 'gi'), '...')})</p>
              <p className="text-gray-500 text-xs mt-2">Nghĩa của từ cần điền: <span className="text-gray-300">{q.word.vietnamese}</span></p>
            </div>

            {/* Options */}
            <div className="grid grid-cols-2 gap-3">
              {q.options.map((opt, i) => {
                let bg = 'bg-gray-800 border-gray-700';
                if (selected !== null) {
                  if (opt.toLowerCase() === q.correct.toLowerCase()) bg = 'bg-green-900/50 border-green-500';
                  else if (opt === selected) bg = 'bg-red-900/50 border-red-500';
                }

                return (
                  <motion.button
                    key={opt}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.05 }}
                    whileTap={{ scale: selected ? 1 : 0.95 }}
                    onClick={() => handleAnswer(opt)}
                    className={`border rounded-2xl py-4 px-3 text-center font-medium transition-all ${bg}`}
                  >
                    <span className="text-white">{opt}</span>
                    {selected !== null && opt.toLowerCase() === q.correct.toLowerCase() && (
                      <Check size={16} className="text-green-400 ml-1 inline" />
                    )}
                    {selected !== null && opt === selected && opt.toLowerCase() !== q.correct.toLowerCase() && (
                      <X size={16} className="text-red-400 ml-1 inline" />
                    )}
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
