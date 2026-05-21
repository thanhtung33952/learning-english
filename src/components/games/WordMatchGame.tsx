import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Trophy, RotateCcw } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { ALL_LESSONS, Word } from '../../data/lessons';
import Confetti from 'react-confetti';

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

interface MatchItem {
  id: string;
  text: string;
  type: 'english' | 'vietnamese';
  wordId: string;
  matched: boolean;
}

export default function WordMatchGame() {
  const { setScreen, addXP, markWordLearned } = useStore();
  const [items, setItems] = useState<MatchItem[]>([]);
  const [selected, setSelected] = useState<MatchItem | null>(null);
  const [score, setScore] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [done, setDone] = useState(false);
  const [wrong, setWrong] = useState<string[]>([]);
  const [showConfetti, setShowConfetti] = useState(false);
  const [round, setRound] = useState(1);

  const initGame = () => {
    const allWords = ALL_LESSONS.flatMap(l => l.words);
    const picked: Word[] = shuffle(allWords).slice(0, 6);
    const pairs: MatchItem[] = [
      ...picked.map(w => ({ id: `en-${w.id}`, text: w.english, type: 'english' as const, wordId: w.id, matched: false })),
      ...picked.map(w => ({ id: `vi-${w.id}`, text: w.vietnamese, type: 'vietnamese' as const, wordId: w.id, matched: false })),
    ];
    setItems(shuffle(pairs));
    setSelected(null);
    setScore(0);
    setMistakes(0);
    setDone(false);
    setWrong([]);
  };

  useEffect(() => { initGame(); }, [round]);

  const handleSelect = (item: MatchItem) => {
    if (item.matched) return;
    if (selected?.id === item.id) { setSelected(null); return; }

    if (!selected) {
      setSelected(item);
      return;
    }

    // Check if they are the same type - invalid
    if (selected.type === item.type) {
      setSelected(item);
      return;
    }

    // Check match
    if (selected.wordId === item.wordId) {
      const newItems = items.map(i =>
        i.wordId === item.wordId ? { ...i, matched: true } : i
      );
      setItems(newItems);
      setScore(s => s + 10);
      setSelected(null);
      markWordLearned(item.wordId, true);
      addXP(10);
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 800);

      if (newItems.every(i => i.matched)) {
        setTimeout(() => setDone(true), 500);
      }
    } else {
      // Wrong
      setWrong([selected.id, item.id]);
      setMistakes(m => m + 1);
      markWordLearned(item.wordId, false);
      setTimeout(() => {
        setWrong([]);
        setSelected(null);
      }, 600);
    }
  };

  if (done) {
    return (
      <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center px-4">
        <Confetti recycle={false} numberOfPieces={300} />
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-center">
          <Trophy size={64} className="text-yellow-400 mx-auto mb-4" />
          <h2 className="text-white text-2xl font-bold mb-4">Hoàn thành!</h2>
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-gray-800 rounded-2xl p-4">
              <div className="text-yellow-400 font-bold text-2xl">{score}</div>
              <div className="text-gray-400 text-sm">Điểm số</div>
            </div>
            <div className="bg-gray-800 rounded-2xl p-4">
              <div className="text-red-400 font-bold text-2xl">{mistakes}</div>
              <div className="text-gray-400 text-sm">Sai số</div>
            </div>
          </div>
          <div className="flex gap-3">
            <button onClick={() => setRound(r => r + 1)} className="flex-1 bg-blue-600 text-white rounded-2xl py-3 flex items-center justify-center gap-2">
              <RotateCcw size={16} />
              Vòng tiếp
            </button>
            <button onClick={() => setScreen('games')} className="flex-1 bg-gray-700 text-white rounded-2xl py-3">
              Thoát
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  const englishItems = items.filter(i => i.type === 'english');
  const viItems = items.filter(i => i.type === 'vietnamese');

  return (
    <div className="min-h-screen bg-gray-950">
      {showConfetti && <Confetti recycle={false} numberOfPieces={80} />}

      <div className="bg-gradient-to-br from-blue-900 to-cyan-900 px-4 pt-8 pb-5">
        <button onClick={() => setScreen('games')} className="flex items-center gap-2 text-blue-300 mb-3">
          <ArrowLeft size={20} />
          <span>Trò chơi</span>
        </button>
        <div className="flex items-center justify-between">
          <h1 className="text-white text-xl font-bold">🎯 Ghép từ</h1>
          <div className="flex gap-3 text-sm">
            <span className="text-yellow-400 font-bold">{score} điểm</span>
            <span className="text-red-400">{mistakes} sai</span>
          </div>
        </div>
        <p className="text-blue-300 text-sm mt-1">Ghép từ tiếng Anh với nghĩa tiếng Việt</p>
      </div>

      <div className="px-4 py-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-2">
            <p className="text-gray-500 text-xs text-center uppercase">Tiếng Anh</p>
            {englishItems.map(item => (
              <GameCard
                key={item.id}
                item={item}
                isSelected={selected?.id === item.id}
                isWrong={wrong.includes(item.id)}
                onSelect={handleSelect}
              />
            ))}
          </div>
          <div className="space-y-2">
            <p className="text-gray-500 text-xs text-center uppercase">Tiếng Việt</p>
            {viItems.map(item => (
              <GameCard
                key={item.id}
                item={item}
                isSelected={selected?.id === item.id}
                isWrong={wrong.includes(item.id)}
                onSelect={handleSelect}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function GameCard({
  item,
  isSelected,
  isWrong,
  onSelect,
}: {
  item: MatchItem;
  isSelected: boolean;
  isWrong: boolean;
  onSelect: (item: MatchItem) => void;
}) {
  let bg = 'bg-gray-800 border-gray-700';
  if (item.matched) bg = 'bg-green-900/50 border-green-600';
  else if (isWrong) bg = 'bg-red-900/50 border-red-500';
  else if (isSelected) bg = 'bg-blue-900/50 border-blue-500';

  return (
    <motion.button
      whileTap={{ scale: item.matched ? 1 : 0.95 }}
      animate={isWrong ? { x: [-5, 5, -5, 5, 0] } : {}}
      onClick={() => onSelect(item)}
      className={`w-full border rounded-xl py-3 px-2 text-center text-sm font-medium transition-all min-h-[50px] flex items-center justify-center ${bg} ${item.matched ? 'opacity-60' : ''}`}
    >
      <span className="text-white">{item.text}</span>
    </motion.button>
  );
}
