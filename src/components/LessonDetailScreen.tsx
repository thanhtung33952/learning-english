import { motion } from 'framer-motion';
import { ArrowLeft, CreditCard, Brain, Volume2 } from 'lucide-react';
import { useStore } from '../store/useStore';
import { ALL_LESSONS } from '../data/lessons';

export default function LessonDetailScreen() {
  const { setScreen, selectedLessonId, progress } = useStore();
  const lesson = ALL_LESSONS.find(l => l.id === selectedLessonId);

  if (!lesson) {
    setScreen('lessons');
    return null;
  }

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'en-US';
      window.speechSynthesis.speak(utter);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 pb-8">
      {/* Header */}
      <div className="bg-gradient-to-br from-indigo-900 to-purple-900 px-4 pt-8 pb-6">
        <button onClick={() => setScreen('lessons')} className="flex items-center gap-2 text-purple-300 mb-4">
          <ArrowLeft size={20} />
          <span>Danh sách bài học</span>
        </button>
        <div className="flex items-center gap-3">
          <span className="text-4xl">{lesson.icon}</span>
          <div>
            <h1 className="text-white text-xl font-bold">{lesson.titleVi}</h1>
            <p className="text-purple-300 text-sm">{lesson.title} • {lesson.words.length} từ vựng</p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="px-4 py-4 grid grid-cols-2 gap-3">
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => setScreen('flashcard')}
          className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-4 text-left"
        >
          <CreditCard size={24} className="text-white mb-2" />
          <div className="text-white font-bold">Thẻ ghi nhớ</div>
          <div className="text-blue-200 text-xs">Học bằng flashcard</div>
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => setScreen('quiz')}
          className="bg-gradient-to-br from-green-600 to-green-700 rounded-2xl p-4 text-left"
        >
          <Brain size={24} className="text-white mb-2" />
          <div className="text-white font-bold">Kiểm tra</div>
          <div className="text-green-200 text-xs">Trắc nghiệm từ vựng</div>
        </motion.button>
      </div>

      {/* Word List */}
      <div className="px-4">
        <h2 className="text-white font-semibold mb-3">📝 Danh sách từ vựng</h2>
        <div className="space-y-2">
          {lesson.words.map((word, i) => {
            const learned = progress[word.id]?.learned;
            return (
              <motion.div
                key={word.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                className={`rounded-2xl p-3 border ${learned ? 'bg-green-900/20 border-green-700/30' : 'bg-gray-900 border-gray-800'}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-white font-bold">{word.english}</span>
                      {learned && <span className="text-green-400 text-xs">✓ Đã học</span>}
                    </div>
                    <div className="text-gray-400 text-xs">{word.pronunciation}</div>
                    <div className="text-blue-400 text-sm mt-0.5">{word.vietnamese}</div>
                    <div className="text-gray-500 text-xs mt-1 italic">"{word.example}"</div>
                  </div>
                  <button
                    onClick={() => speak(word.english)}
                    className="ml-2 w-8 h-8 bg-blue-900/50 rounded-full flex items-center justify-center flex-shrink-0"
                  >
                    <Volume2 size={14} className="text-blue-400" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
