import { motion } from 'framer-motion';
import { BookOpen, Gamepad2, Mic, PenLine, RotateCcw, Settings, Star, Flame, Trophy, ChevronRight, Bell } from 'lucide-react';
import { useStore } from '../store/useStore';
import { ALL_LESSONS } from '../data/lessons';

const menuItems = [
  { icon: BookOpen, label: 'Bài học', screen: 'lessons' as const, color: 'from-blue-500 to-blue-600', emoji: '📚' },
  { icon: PenLine, label: 'Luyện viết', screen: 'writing' as const, color: 'from-green-500 to-green-600', emoji: '✍️' },
  { icon: Mic, label: 'Luyện nói', screen: 'speaking' as const, color: 'from-purple-500 to-purple-600', emoji: '🎤' },
  { icon: Gamepad2, label: 'Trò chơi', screen: 'games' as const, color: 'from-orange-500 to-orange-600', emoji: '🎮' },
  { icon: RotateCcw, label: 'Ôn tập', screen: 'review' as const, color: 'from-pink-500 to-pink-600', emoji: '🔄' },
  { icon: Settings, label: 'Cài đặt', screen: 'settings' as const, color: 'from-gray-500 to-gray-600', emoji: '⚙️' },
];

export default function HomeScreen() {
  const { setScreen, totalXP, streak, progress, settings, getWordsForReview } = useStore();

  const learnedCount = Object.values(progress).filter(p => p.learned).length;
  const reviewCount = getWordsForReview().length;
  const totalWords = ALL_LESSONS.flatMap(l => l.words).length;
  const level = Math.floor(totalXP / 100) + 1;
  const xpForNextLevel = level * 100;
  const currentLevelXP = totalXP % 100;
  const userName = settings.userName || 'Học viên';

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 pb-6">
      {/* Header */}
      <div className="px-4 pt-8 pb-4">
        <div className="flex items-center justify-between mb-2">
          <div>
            <p className="text-purple-300 text-sm">Chào mừng trở lại! 👋</p>
            <h1 className="text-white text-2xl font-bold">{userName}</h1>
          </div>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setScreen('settings')}
            className="relative w-10 h-10 bg-white/10 rounded-full flex items-center justify-center"
          >
            <Bell size={20} className="text-white" />
            {reviewCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {reviewCount}
              </span>
            )}
          </motion.button>
        </div>

        {/* XP Bar */}
        <div className="bg-white/10 rounded-2xl p-4 mt-3">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Star size={16} className="text-yellow-400 fill-yellow-400" />
              <span className="text-white font-semibold text-sm">Cấp độ {level}</span>
            </div>
            <span className="text-purple-300 text-sm">{currentLevelXP}/{xpForNextLevel} XP</span>
          </div>
          <div className="w-full bg-white/20 rounded-full h-2">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(currentLevelXP / xpForNextLevel) * 100}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="bg-gradient-to-r from-yellow-400 to-orange-400 h-2 rounded-full"
            />
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="px-4 mb-4">
        <div className="grid grid-cols-3 gap-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/10 backdrop-blur rounded-2xl p-3 text-center"
          >
            <Flame size={20} className="text-orange-400 mx-auto mb-1" />
            <div className="text-white font-bold text-xl">{streak}</div>
            <div className="text-purple-300 text-xs">ngày liên tiếp</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white/10 backdrop-blur rounded-2xl p-3 text-center"
          >
            <Trophy size={20} className="text-yellow-400 mx-auto mb-1" />
            <div className="text-white font-bold text-xl">{learnedCount}</div>
            <div className="text-purple-300 text-xs">từ đã học</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white/10 backdrop-blur rounded-2xl p-3 text-center"
          >
            <BookOpen size={20} className="text-blue-400 mx-auto mb-1" />
            <div className="text-white font-bold text-xl">{totalWords}</div>
            <div className="text-purple-300 text-xs">từ vựng</div>
          </motion.div>
        </div>
      </div>

      {/* Review Banner */}
      {reviewCount > 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mx-4 mb-4"
        >
          <button
            onClick={() => setScreen('review')}
            className="w-full bg-gradient-to-r from-pink-500 to-rose-500 rounded-2xl p-4 flex items-center justify-between shadow-lg shadow-pink-500/30"
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">🔔</span>
              <div className="text-left">
                <div className="text-white font-bold">Đến giờ ôn tập!</div>
                <div className="text-pink-100 text-sm">{reviewCount} từ cần ôn lại hôm nay</div>
              </div>
            </div>
            <ChevronRight className="text-white" />
          </button>
        </motion.div>
      )}

      {/* App Logo */}
      <div className="text-center mb-4">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', duration: 0.5 }}
          className="inline-flex items-center gap-2 bg-white/10 rounded-2xl px-4 py-2"
        >
          <span className="text-2xl">🤖</span>
          <span className="text-white font-bold text-lg">EnglishAI</span>
          <span className="bg-green-500 text-white text-xs px-2 py-0.5 rounded-full">AI</span>
        </motion.div>
      </div>

      {/* Menu Grid */}
      <div className="px-4 grid grid-cols-2 gap-3">
        {menuItems.map((item, i) => (
          <motion.button
            key={item.screen}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 + 0.2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setScreen(item.screen)}
            className={`bg-gradient-to-br ${item.color} rounded-2xl p-4 text-left shadow-lg relative overflow-hidden`}
          >
            <div className="absolute top-2 right-2 text-3xl opacity-20">{item.emoji}</div>
            <item.icon size={28} className="text-white mb-2" />
            <div className="text-white font-bold text-base">{item.label}</div>
            {item.screen === 'review' && reviewCount > 0 && (
              <span className="absolute top-2 right-2 bg-red-400 text-white text-xs rounded-full px-2 py-0.5">
                {reviewCount}
              </span>
            )}
          </motion.button>
        ))}
      </div>

      {/* Progress to next lesson */}
      <div className="mx-4 mt-4 bg-white/10 rounded-2xl p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-white font-semibold text-sm">📈 Tiến độ học tập</span>
          <span className="text-purple-300 text-sm">{Math.round((learnedCount / totalWords) * 100)}%</span>
        </div>
        <div className="w-full bg-white/20 rounded-full h-2">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${(learnedCount / totalWords) * 100}%` }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="bg-gradient-to-r from-green-400 to-emerald-400 h-2 rounded-full"
          />
        </div>
        <div className="text-purple-300 text-xs mt-1">{learnedCount}/{totalWords} từ vựng đã học</div>
      </div>
    </div>
  );
}
