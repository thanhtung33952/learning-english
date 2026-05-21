import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../store/useStore';

const STEPS = [
  {
    emoji: '🤖',
    title: 'EnglishAI',
    subtitle: 'Học tiếng Anh thông minh',
    desc: 'Ứng dụng học tiếng Anh sử dụng AI tiên tiến nhất, giúp bạn học hiệu quả qua trò chơi, luyện nói và viết.',
    color: 'from-indigo-900 via-purple-900 to-pink-900',
  },
  {
    emoji: '🎮',
    title: 'Học qua Trò chơi',
    subtitle: 'Vừa chơi vừa học',
    desc: 'Ghép từ, Đoán từ, Điền vào chỗ trống - những trò chơi thú vị giúp bạn nhớ từ vựng lâu hơn.',
    color: 'from-orange-900 via-red-900 to-pink-900',
  },
  {
    emoji: '🎤',
    title: 'Luyện Nói với AI',
    subtitle: 'AI phân tích phát âm của bạn',
    desc: 'Nói tiếng Anh và nhận phản hồi tức thì từ Google Gemini AI. Hội thoại tự nhiên về mọi chủ đề.',
    color: 'from-purple-900 via-violet-900 to-blue-900',
  },
  {
    emoji: '🔄',
    title: 'Ôn tập thông minh',
    subtitle: 'Spaced Repetition System',
    desc: 'Từ vựng được nhắc ôn tập sau mỗi 3 ngày. Hệ thống thông minh giúp bạn nhớ lâu và không quên.',
    color: 'from-green-900 via-emerald-900 to-teal-900',
  },
];

export default function OnboardingScreen({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [apiKey, setApiKey] = useState('');
  const { updateSettings } = useStore();
  const [showSetup, setShowSetup] = useState(false);

  const handleFinish = () => {
    updateSettings({
      userName: name || 'Học viên',
      geminiApiKey: apiKey,
    });
    onDone();
  };

  const current = STEPS[step];

  if (showSetup) {
    return (
      <div className="min-h-screen bg-gray-950 flex flex-col px-6 py-12">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="flex-1">
          <div className="text-4xl mb-4 text-center">👤</div>
          <h2 className="text-white text-2xl font-bold text-center mb-1">Thiết lập tài khoản</h2>
          <p className="text-gray-400 text-sm text-center mb-8">Chỉ mất 1 phút!</p>

          <div className="space-y-4">
            <div>
              <label className="text-gray-400 text-sm mb-2 block">Tên của bạn (tùy chọn)</label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Ví dụ: Minh Tuấn"
                className="w-full bg-gray-800 border border-gray-700 rounded-2xl px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="text-gray-400 text-sm mb-1 block">Gemini API Key (cho tính năng AI)</label>
              <p className="text-gray-600 text-xs mb-2">
                Miễn phí tại{' '}
                <a href="https://aistudio.google.com" target="_blank" rel="noopener noreferrer" className="text-blue-400 underline">
                  aistudio.google.com
                </a>
                {' '}→ Get API Key
              </p>
              <input
                type="text"
                value={apiKey}
                onChange={e => setApiKey(e.target.value)}
                placeholder="AIza... (bỏ qua nếu chưa có)"
                className="w-full bg-gray-800 border border-gray-700 rounded-2xl px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="bg-blue-900/20 border border-blue-700/30 rounded-2xl p-3">
              <p className="text-blue-300 text-xs">
                💡 <strong>Không có API Key?</strong> Bạn vẫn có thể học bình thường với flashcard, quiz và trò chơi. Chỉ cần API Key để dùng tính năng AI nhận xét bài viết và hội thoại.
              </p>
            </div>
          </div>
        </motion.div>

        <button
          onClick={handleFinish}
          className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl py-4 font-bold text-lg mt-6"
        >
          Bắt đầu học! 🚀
        </button>
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-gradient-to-br ${current.color} flex flex-col`}>
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        {/* Step Indicators */}
        <div className="flex gap-2 mb-12">
          {STEPS.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === step ? 'w-8 bg-white' : i < step ? 'w-4 bg-white/60' : 'w-4 bg-white/20'
              }`}
            />
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            className="text-center"
          >
            <div className="text-8xl mb-6">{current.emoji}</div>
            <h1 className="text-white text-3xl font-bold mb-2">{current.title}</h1>
            <p className="text-white/70 text-lg mb-4">{current.subtitle}</p>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs mx-auto">{current.desc}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="px-6 pb-10 space-y-3">
        <button
          onClick={() => {
            if (step === STEPS.length - 1) {
              setShowSetup(true);
            } else {
              setStep(s => s + 1);
            }
          }}
          className="w-full bg-white text-gray-900 rounded-2xl py-4 font-bold text-lg"
        >
          {step === STEPS.length - 1 ? 'Bắt đầu ngay! 🚀' : 'Tiếp tục →'}
        </button>
        {step < STEPS.length - 1 && (
          <button
            onClick={() => setShowSetup(true)}
            className="w-full text-white/50 text-sm py-2"
          >
            Bỏ qua phần giới thiệu
          </button>
        )}
      </div>
    </div>
  );
}
