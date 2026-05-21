import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, RotateCcw } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { ALL_LESSONS } from '../../data/lessons';

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const MAX_WRONG = 6;

export default function HangmanGame() {
  const { setScreen, addXP, markWordLearned } = useStore();
  const [wordIndex, setWordIndex] = useState(0);
  const [guessed, setGuessed] = useState<Set<string>>(new Set());
  const [score, setScore] = useState(0);
  const [gameWords, setGameWords] = useState<typeof ALL_LESSONS[0]['words']>([]);

  useEffect(() => {
    const allWords = ALL_LESSONS.flatMap(l => l.words);
    setGameWords(shuffle(allWords));
  }, []);

  const word = gameWords[wordIndex];
  if (!word) return null;

  const upperWord = word.english.toUpperCase();
  const wrongGuesses = [...guessed].filter(l => !upperWord.includes(l));
  const wrongCount = wrongGuesses.length;
  const isWon = upperWord.split('').every(l => l === ' ' || guessed.has(l));
  const isLost = wrongCount >= MAX_WRONG;

  const handleGuess = (letter: string) => {
    if (guessed.has(letter) || isWon || isLost) return;
    const newGuessed = new Set(guessed).add(letter);
    setGuessed(newGuessed);

    const newWrongCount = [...newGuessed].filter(l => !upperWord.includes(l)).length;
    const newIsWon = upperWord.split('').every(l => l === ' ' || newGuessed.has(l));

    if (newIsWon) {
      const bonus = MAX_WRONG - newWrongCount;
      addXP(10 + bonus * 5);
      setScore(s => s + 10 + bonus * 5);
      markWordLearned(word.id, true);
    } else if (newWrongCount >= MAX_WRONG) {
      markWordLearned(word.id, false);
    }
  };

  const nextWord = () => {
    setWordIndex(i => (i + 1) % Math.max(1, gameWords.length));
    setGuessed(new Set());
  };

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'en-US';
      window.speechSynthesis.speak(utter);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950">
      <div className="bg-gradient-to-br from-purple-900 to-pink-900 px-4 pt-8 pb-5">
        <button onClick={() => setScreen('games')} className="flex items-center gap-2 text-purple-300 mb-3">
          <ArrowLeft size={20} />
          <span>Trò chơi</span>
        </button>
        <div className="flex items-center justify-between">
          <h1 className="text-white text-xl font-bold">🪝 Đoán từ</h1>
          <span className="text-yellow-400 font-bold">{score} điểm</span>
        </div>
        <p className="text-purple-300 text-sm">Đoán ký tự để tìm ra từ</p>
      </div>

      <div className="px-4 py-4">
        {/* Hint */}
        <div className="text-center mb-4">
          <p className="text-gray-500 text-sm">Nghĩa: <span className="text-blue-400 font-medium">{word.vietnamese}</span></p>
          <p className="text-gray-600 text-xs mt-1">Gợi ý: {word.pronunciation}</p>
        </div>

        {/* Hangman Drawing */}
        <HangmanDrawing wrongCount={wrongCount} />

        {/* Word Display */}
        <div className="flex justify-center flex-wrap gap-2 my-6">
          {upperWord.split('').map((letter, i) => (
            <div key={i} className="flex flex-col items-center">
              {letter === ' ' ? (
                <div className="w-4" />
              ) : (
                <>
                  <span className={`text-xl font-bold min-w-[1.5rem] text-center ${guessed.has(letter) ? 'text-white' : 'text-transparent'}`}>
                    {letter}
                  </span>
                  <div className="w-6 h-0.5 bg-gray-600 mt-0.5" />
                </>
              )}
            </div>
          ))}
        </div>

        {/* Status */}
        {isWon && (
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-center mb-4">
            <div className="text-3xl mb-2">🎉</div>
            <p className="text-green-400 font-bold text-lg">Xuất sắc!</p>
            <button onClick={() => { speak(word.english); nextWord(); }} className="mt-2 bg-green-600 text-white px-6 py-2 rounded-xl text-sm">
              Từ tiếp theo →
            </button>
          </motion.div>
        )}

        {isLost && (
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-center mb-4">
            <div className="text-3xl mb-2">😢</div>
            <p className="text-red-400 font-bold">Đáp án là: <span className="text-white">{word.english}</span></p>
            <button onClick={() => speak(word.english)} className="mt-1 text-blue-400 text-sm underline">Nghe phát âm</button>
            <br />
            <button onClick={nextWord} className="mt-2 bg-red-600 text-white px-6 py-2 rounded-xl text-sm flex items-center gap-2 mx-auto">
              <RotateCcw size={14} />
              Từ tiếp theo
            </button>
          </motion.div>
        )}

        {/* Wrong letters */}
        {wrongGuesses.length > 0 && (
          <div className="text-center mb-3">
            <p className="text-gray-500 text-xs">Đã đoán sai: <span className="text-red-400">{wrongGuesses.join(', ')}</span></p>
            <p className="text-gray-600 text-xs">{MAX_WRONG - wrongCount} lần còn lại</p>
          </div>
        )}

        {/* Keyboard */}
        <div className="flex flex-wrap justify-center gap-2">
          {ALPHABET.map(letter => {
            const isGuessed = guessed.has(letter);
            const isCorrect = isGuessed && upperWord.includes(letter);
            const isWrong2 = isGuessed && !upperWord.includes(letter);

            return (
              <motion.button
                key={letter}
                whileTap={{ scale: 0.9 }}
                onClick={() => handleGuess(letter)}
                disabled={isGuessed || isWon || isLost}
                className={`w-9 h-9 rounded-lg text-sm font-bold border transition-all ${
                  isCorrect ? 'bg-green-700 border-green-600 text-white' :
                  isWrong2 ? 'bg-red-900/50 border-red-700 text-red-400 opacity-60' :
                  'bg-gray-800 border-gray-700 text-white active:bg-blue-600'
                }`}
              >
                {letter}
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function HangmanDrawing({ wrongCount }: { wrongCount: number }) {
  return (
    <svg width="160" height="120" className="mx-auto" viewBox="0 0 160 120">
      {/* Gallows */}
      <line x1="20" y1="115" x2="140" y2="115" stroke="#6b7280" strokeWidth="3" strokeLinecap="round" />
      <line x1="60" y1="115" x2="60" y2="10" stroke="#6b7280" strokeWidth="3" strokeLinecap="round" />
      <line x1="60" y1="10" x2="100" y2="10" stroke="#6b7280" strokeWidth="3" strokeLinecap="round" />
      <line x1="100" y1="10" x2="100" y2="25" stroke="#6b7280" strokeWidth="3" strokeLinecap="round" />

      {/* Head */}
      {wrongCount >= 1 && <circle cx="100" cy="35" r="10" stroke="#ef4444" strokeWidth="2.5" fill="none" />}
      {/* Body */}
      {wrongCount >= 2 && <line x1="100" y1="45" x2="100" y2="75" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" />}
      {/* Left arm */}
      {wrongCount >= 3 && <line x1="100" y1="55" x2="82" y2="68" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" />}
      {/* Right arm */}
      {wrongCount >= 4 && <line x1="100" y1="55" x2="118" y2="68" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" />}
      {/* Left leg */}
      {wrongCount >= 5 && <line x1="100" y1="75" x2="82" y2="95" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" />}
      {/* Right leg */}
      {wrongCount >= 6 && <line x1="100" y1="75" x2="118" y2="95" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" />}
    </svg>
  );
}
