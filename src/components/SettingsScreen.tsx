import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Key, User, Target, Volume2, Trash2, ExternalLink, Eye, EyeOff, CheckCircle } from 'lucide-react';
import { useStore } from '../store/useStore';

export default function SettingsScreen() {
  const { setScreen, settings, updateSettings, totalXP, streak, progress, resetProgress } = useStore();
  const [showKey, setShowKey] = useState(false);
  const [saved, setSaved] = useState(false);
  const [localSettings, setLocalSettings] = useState({ ...settings });

  const handleSave = () => {
    updateSettings(localSettings);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const learnedCount = Object.values(progress).filter(p => p.learned).length;
  const level = Math.floor(totalXP / 100) + 1;

  return (
    <div className="min-h-screen bg-gray-950 pb-10">
      <div className="bg-gradient-to-br from-gray-800 to-gray-900 px-4 pt-8 pb-6">
        <button onClick={() => setScreen('home')} className="flex items-center gap-2 text-gray-400 mb-3">
          <ArrowLeft size={20} />
          <span>Quay lại</span>
        </button>
        <h1 className="text-white text-xl font-bold">⚙️ Cài đặt</h1>
      </div>

      <div className="px-4 py-4 space-y-4">
        {/* Stats Card */}
        <div className="bg-gray-800 rounded-2xl p-4">
          <h2 className="text-white font-semibold mb-3">📊 Thống kê của bạn</h2>
          <div className="grid grid-cols-3 gap-3">
            <div className="text-center">
              <div className="text-yellow-400 font-bold text-xl">{totalXP}</div>
              <div className="text-gray-500 text-xs">Tổng XP</div>
            </div>
            <div className="text-center">
              <div className="text-orange-400 font-bold text-xl">{streak}</div>
              <div className="text-gray-500 text-xs">Chuỗi ngày</div>
            </div>
            <div className="text-center">
              <div className="text-blue-400 font-bold text-xl">{learnedCount}</div>
              <div className="text-gray-500 text-xs">Từ đã học</div>
            </div>
          </div>
          <div className="mt-3 bg-gray-700 rounded-full h-2">
            <div
              className="bg-yellow-400 h-2 rounded-full"
              style={{ width: `${(totalXP % 100)}%` }}
            />
          </div>
          <p className="text-gray-500 text-xs mt-1">Cấp độ {level} • {100 - (totalXP % 100)} XP lên cấp tiếp theo</p>
        </div>

        {/* API Key */}
        <div className="bg-gray-800 rounded-2xl p-4">
          <h2 className="text-white font-semibold mb-1 flex items-center gap-2">
            <Key size={16} className="text-yellow-400" />
            Gemini API Key
          </h2>
          <p className="text-gray-500 text-xs mb-3">
            Dùng cho tính năng AI: Nhận xét bài viết, Hội thoại, Giải thích từ.
            Miễn phí tại{' '}
            <a
              href="https://aistudio.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 underline inline-flex items-center gap-1"
            >
              aistudio.google.com <ExternalLink size={10} />
            </a>
          </p>
          <div className="relative">
            <input
              type={showKey ? 'text' : 'password'}
              value={localSettings.geminiApiKey}
              onChange={e => setLocalSettings(s => ({ ...s, geminiApiKey: e.target.value }))}
              placeholder="AIza..."
              className="w-full bg-gray-700 border border-gray-600 rounded-xl px-4 py-2.5 text-white text-sm pr-10 focus:outline-none focus:border-blue-500"
            />
            <button
              onClick={() => setShowKey(!showKey)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            >
              {showKey ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          {localSettings.geminiApiKey && (
            <p className="text-green-400 text-xs mt-1 flex items-center gap-1">
              <CheckCircle size={12} />
              API Key đã được cấu hình
            </p>
          )}
        </div>

        {/* User Settings */}
        <div className="bg-gray-800 rounded-2xl p-4 space-y-3">
          <h2 className="text-white font-semibold flex items-center gap-2">
            <User size={16} className="text-blue-400" />
            Thông tin cá nhân
          </h2>
          <div>
            <label className="text-gray-400 text-xs mb-1 block">Tên của bạn</label>
            <input
              type="text"
              value={localSettings.userName}
              onChange={e => setLocalSettings(s => ({ ...s, userName: e.target.value }))}
              placeholder="Nhập tên của bạn"
              className="w-full bg-gray-700 border border-gray-600 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        {/* Learning Goals */}
        <div className="bg-gray-800 rounded-2xl p-4">
          <h2 className="text-white font-semibold mb-3 flex items-center gap-2">
            <Target size={16} className="text-green-400" />
            Mục tiêu học tập
          </h2>
          <div>
            <label className="text-gray-400 text-xs mb-1 block">Mục tiêu từ/ngày: {localSettings.dailyGoal} từ</label>
            <input
              type="range"
              min="5"
              max="50"
              step="5"
              value={localSettings.dailyGoal}
              onChange={e => setLocalSettings(s => ({ ...s, dailyGoal: Number(e.target.value) }))}
              className="w-full accent-green-500"
            />
            <div className="flex justify-between text-gray-600 text-xs mt-1">
              <span>5</span>
              <span>25</span>
              <span>50</span>
            </div>
          </div>
        </div>

        {/* Sound */}
        <div className="bg-gray-800 rounded-2xl p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Volume2 size={16} className="text-purple-400" />
              <span className="text-white font-semibold">Âm thanh</span>
            </div>
            <button
              onClick={() => setLocalSettings(s => ({ ...s, soundEnabled: !s.soundEnabled }))}
              className={`w-12 h-6 rounded-full transition-all ${localSettings.soundEnabled ? 'bg-purple-600' : 'bg-gray-600'}`}
            >
              <div className={`w-5 h-5 bg-white rounded-full mx-0.5 transition-all ${localSettings.soundEnabled ? 'translate-x-6' : 'translate-x-0'}`} />
            </button>
          </div>
        </div>

        {/* Save Button */}
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={handleSave}
          className={`w-full py-3.5 rounded-2xl font-bold text-white transition-all ${saved ? 'bg-green-600' : 'bg-blue-600'}`}
        >
          {saved ? '✓ Đã lưu!' : 'Lưu cài đặt'}
        </motion.button>

        {/* Spaced Repetition Info */}
        <div className="bg-blue-900/20 border border-blue-700/30 rounded-2xl p-4">
          <h3 className="text-blue-300 font-semibold text-sm mb-2">🧠 Hệ thống ôn tập thông minh</h3>
          <p className="text-gray-400 text-xs leading-relaxed">
            Ứng dụng sử dụng thuật toán <strong className="text-blue-300">Spaced Repetition</strong>:
            Sau khi học, từ vựng sẽ được nhắc ôn tập sau <strong className="text-white">3 ngày</strong>.
            Học đúng nhiều lần → khoảng cách ôn dài hơn. Đây là cách hiệu quả nhất để ghi nhớ lâu dài!
          </p>
        </div>

        {/* Reset */}
        <div className="bg-red-900/20 border border-red-700/30 rounded-2xl p-4">
          <h3 className="text-red-300 font-semibold text-sm mb-2 flex items-center gap-2">
            <Trash2 size={14} />
            Đặt lại tiến độ
          </h3>
          <p className="text-gray-500 text-xs mb-3">Xóa toàn bộ tiến độ học tập (không thể hoàn tác)</p>
          <button
            onClick={() => {
              if (confirm('Bạn có chắc muốn xóa toàn bộ tiến độ?')) {
                resetProgress();
              }
            }}
            className="bg-red-700 text-white px-4 py-2 rounded-xl text-sm"
          >
            Đặt lại tất cả
          </button>
        </div>
      </div>
    </div>
  );
}
