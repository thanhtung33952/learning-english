import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle, BookOpen } from 'lucide-react';
import { useStore } from '../store/useStore';
import { ALL_LESSONS } from '../data/lessons';

const levelColors = {
  beginner: 'from-green-500 to-emerald-500',
  intermediate: 'from-blue-500 to-cyan-500',
  advanced: 'from-purple-500 to-pink-500',
};

const levelLabels = {
  beginner: 'Cơ bản',
  intermediate: 'Trung cấp',
  advanced: 'Nâng cao',
};

const levelBg = {
  beginner: 'bg-green-900/30 border-green-700/50',
  intermediate: 'bg-blue-900/30 border-blue-700/50',
  advanced: 'bg-purple-900/30 border-purple-700/50',
};

export default function LessonsScreen() {
  const { setScreen, setSelectedLesson, progress } = useStore();

  const getLessonProgress = (lessonId: string) => {
    const lesson = ALL_LESSONS.find(l => l.id === lessonId);
    if (!lesson) return 0;
    const learned = lesson.words.filter(w => progress[w.id]?.learned).length;
    return Math.round((learned / lesson.words.length) * 100);
  };

  const groupedLessons = {
    beginner: ALL_LESSONS.filter(l => l.level === 'beginner'),
    intermediate: ALL_LESSONS.filter(l => l.level === 'intermediate'),
    advanced: ALL_LESSONS.filter(l => l.level === 'advanced'),
  };

  return (
    <div className="min-h-screen bg-gray-950 pb-8">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-900 to-indigo-900 px-4 pt-8 pb-6">
        <button
          onClick={() => setScreen('home')}
          className="flex items-center gap-2 text-blue-300 mb-4"
        >
          <ArrowLeft size={20} />
          <span>Quay lại</span>
        </button>
        <h1 className="text-white text-2xl font-bold">📚 Bài học</h1>
        <p className="text-blue-300 text-sm mt-1">{ALL_LESSONS.length} chủ đề • {ALL_LESSONS.flatMap(l => l.words).length} từ vựng</p>
      </div>

      <div className="px-4 pt-4">
        {(['beginner', 'intermediate', 'advanced'] as const).map((level) => (
          <div key={level} className="mb-6">
            <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r ${levelColors[level]} mb-3`}>
              <span className="text-white text-sm font-bold">{levelLabels[level]}</span>
            </div>

            <div className="space-y-3">
              {groupedLessons[level].map((lesson, i) => {
                const pct = getLessonProgress(lesson.id);
                const isCompleted = pct === 100;

                return (
                  <motion.button
                    key={lesson.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setSelectedLesson(lesson.id);
                      setScreen('lesson-detail');
                    }}
                    className={`w-full text-left border rounded-2xl p-4 ${levelBg[level]}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${levelColors[level]} flex items-center justify-center text-2xl flex-shrink-0`}>
                        {lesson.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h3 className="text-white font-semibold text-sm truncate">{lesson.titleVi}</h3>
                          {isCompleted && <CheckCircle size={16} className="text-green-400 flex-shrink-0" />}
                        </div>
                        <p className="text-gray-400 text-xs truncate">{lesson.title}</p>
                        <div className="mt-2 flex items-center gap-2">
                          <div className="flex-1 bg-gray-700 rounded-full h-1.5">
                            <div
                              className={`bg-gradient-to-r ${levelColors[level]} h-1.5 rounded-full transition-all`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                          <span className="text-gray-400 text-xs flex-shrink-0">{pct}%</span>
                        </div>
                      </div>
                      <BookOpen size={16} className="text-gray-500 flex-shrink-0" />
                    </div>
                    <div className="mt-2 flex items-center gap-2">
                      <span className="text-xs bg-gray-800/50 text-gray-400 px-2 py-0.5 rounded-full">
                        {lesson.words.length} từ
                      </span>
                      <span className="text-xs bg-gray-800/50 text-gray-400 px-2 py-0.5 rounded-full">
                        {lesson.category}
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
