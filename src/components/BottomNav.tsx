import { motion } from 'framer-motion';
import { Home, BookOpen, Gamepad2, RotateCcw, Settings } from 'lucide-react';
import { useStore, Screen } from '../store/useStore';

const NAV_ITEMS = [
  { icon: Home, label: 'Trang chủ', screen: 'home' as Screen },
  { icon: BookOpen, label: 'Bài học', screen: 'lessons' as Screen },
  { icon: Gamepad2, label: 'Trò chơi', screen: 'games' as Screen },
  { icon: RotateCcw, label: 'Ôn tập', screen: 'review' as Screen },
  { icon: Settings, label: 'Cài đặt', screen: 'settings' as Screen },
];

const SCREENS_WITH_NAV: Screen[] = ['home', 'lessons', 'games', 'review', 'settings'];

export default function BottomNav() {
  const { screen, setScreen, getWordsForReview } = useStore();
  const reviewCount = getWordsForReview().length;

  if (!SCREENS_WITH_NAV.includes(screen)) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-gray-900/95 backdrop-blur border-t border-gray-800 z-50">
      <div className="flex items-center">
        {NAV_ITEMS.map((item) => {
          const isActive = screen === item.screen;
          const showBadge = item.screen === 'review' && reviewCount > 0;

          return (
            <button
              key={item.screen}
              onClick={() => setScreen(item.screen)}
              className="flex-1 flex flex-col items-center py-2 relative"
            >
              <div className="relative">
                <item.icon
                  size={22}
                  className={`transition-colors ${isActive ? 'text-indigo-400' : 'text-gray-600'}`}
                />
                {showBadge && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center text-[10px]">
                    {reviewCount > 9 ? '9+' : reviewCount}
                  </span>
                )}
              </div>
              <span className={`text-[10px] mt-0.5 transition-colors ${isActive ? 'text-indigo-400' : 'text-gray-600'}`}>
                {item.label}
              </span>
              {isActive && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-indigo-400 rounded-full"
                />
              )}
            </button>
          );
        })}
      </div>
      {/* Safe area */}
      <div className="h-safe-area-inset-bottom" />
    </div>
  );
}
