import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { useStore } from '../store/useStore';

const GAMES = [
  {
    id: 'wordmatch',
    icon: '🎯',
    title: 'Ghép từ',
    titleEn: 'Word Match',
    desc: 'Ghép từ tiếng Anh với nghĩa tiếng Việt',
    color: 'from-blue-600 to-cyan-600',
    screen: 'wordmatch' as const,
  },
  {
    id: 'hangman',
    icon: '🪝',
    title: 'Đoán từ',
    titleEn: 'Hangman',
    desc: 'Đoán từ tiếng Anh bị ẩn ký tự',
    color: 'from-purple-600 to-pink-600',
    screen: 'hangman' as const,
  },
  {
    id: 'fillblank',
    icon: '📝',
    title: 'Điền từ',
    titleEn: 'Fill in the Blank',
    desc: 'Điền từ thích hợp vào chỗ trống',
    color: 'from-orange-600 to-red-600',
    screen: 'fillblank' as const,
  },
];

export default function GamesScreen() {
  const { setScreen } = useStore();

  return (
    <div className="min-h-screen bg-gray-950">
      <div className="bg-gradient-to-br from-orange-900 to-red-900 px-4 pt-8 pb-6">
        <button onClick={() => setScreen('home')} className="flex items-center gap-2 text-orange-300 mb-3">
          <ArrowLeft size={20} />
          <span>Quay lại</span>
        </button>
        <h1 className="text-white text-2xl font-bold">🎮 Trò chơi</h1>
        <p className="text-orange-300 text-sm mt-1">Học tiếng Anh qua các trò chơi thú vị</p>
      </div>

      <div className="px-4 py-6 space-y-4">
        {GAMES.map((game, i) => (
          <motion.button
            key={game.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setScreen(game.screen)}
            className={`w-full bg-gradient-to-br ${game.color} rounded-3xl p-5 text-left shadow-lg`}
          >
            <div className="flex items-center gap-4">
              <span className="text-5xl">{game.icon}</span>
              <div>
                <h2 className="text-white text-xl font-bold">{game.title}</h2>
                <p className="text-white/70 text-sm">{game.titleEn}</p>
                <p className="text-white/60 text-xs mt-1">{game.desc}</p>
              </div>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
