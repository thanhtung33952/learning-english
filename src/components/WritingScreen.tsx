import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Sparkles, RefreshCw, PenLine } from 'lucide-react';
import { useStore } from '../store/useStore';
import { ALL_LESSONS } from '../data/lessons';
import { checkWriting } from '../services/gemini';

const WRITING_PROMPTS = [
  { id: 1, prompt: 'Describe your daily routine in English.', vi: 'Mô tả thói quen hằng ngày của bạn', level: 'beginner', tip: 'Use present simple tense: I wake up at...' },
  { id: 2, prompt: 'Write about your favorite food and why you like it.', vi: 'Viết về món ăn yêu thích của bạn', level: 'beginner', tip: 'Start with: My favorite food is... because...' },
  { id: 3, prompt: 'Describe your family members in detail.', vi: 'Mô tả các thành viên trong gia đình bạn', level: 'beginner', tip: 'Mention: appearance, personality, job' },
  { id: 4, prompt: 'Write about a memorable trip you have taken.', vi: 'Viết về một chuyến đi đáng nhớ', level: 'intermediate', tip: 'Use past tense: I went to... It was...' },
  { id: 5, prompt: 'Describe the advantages and disadvantages of social media.', vi: 'Ưu và nhược điểm của mạng xã hội', level: 'intermediate', tip: 'Structure: Introduction, Pros, Cons, Conclusion' },
  { id: 6, prompt: 'Write about climate change and what we can do to help.', vi: 'Biến đổi khí hậu và cách chúng ta có thể giúp đỡ', level: 'intermediate', tip: 'Use: However, Furthermore, In conclusion' },
  { id: 7, prompt: 'Discuss the impact of artificial intelligence on modern society.', vi: 'Tác động của AI lên xã hội hiện đại', level: 'advanced', tip: 'Use academic vocabulary: consequently, substantial' },
  { id: 8, prompt: 'Write a persuasive essay about the importance of learning English.', vi: 'Bài luận thuyết phục về tầm quan trọng của tiếng Anh', level: 'advanced', tip: 'Use: undeniably, crucial, imperative' },
];

type Level = 'all' | 'beginner' | 'intermediate' | 'advanced';

export default function WritingScreen() {
  const { setScreen, selectedLessonId, settings, addXP } = useStore();
  const [mode, setMode] = useState<'prompt' | 'vocab'>('prompt');
  const [selectedPrompt, setSelectedPrompt] = useState(WRITING_PROMPTS[0]);
  const [userText, setUserText] = useState('');
  const [feedback, setFeedback] = useState('');
  const [loading, setLoading] = useState(false);
  const [levelFilter, setLevelFilter] = useState<Level>('all');

  const lesson = ALL_LESSONS.find(l => l.id === selectedLessonId);
  const vocabWords = lesson?.words || ALL_LESSONS.flatMap(l => l.words).slice(0, 10);
  const [vocabIndex, setVocabIndex] = useState(0);
  const currentVocab = vocabWords[vocabIndex];
  const [vocabAnswer, setVocabAnswer] = useState('');
  const [vocabFeedback, setVocabFeedback] = useState('');
  const [vocabLoading, setVocabLoading] = useState(false);

  const filteredPrompts = WRITING_PROMPTS.filter(p => levelFilter === 'all' || p.level === levelFilter);

  const handleCheckWriting = async () => {
    if (!userText.trim()) return;
    if (!settings.geminiApiKey) {
      setFeedback('⚠️ Vui lòng nhập Gemini API Key trong Cài đặt để sử dụng tính năng AI.');
      return;
    }
    setLoading(true);
    const res = await checkWriting(userText, selectedPrompt.prompt, settings.geminiApiKey);
    setFeedback(res.error ? `❌ ${res.error}` : res.text);
    setLoading(false);
    addXP(15);
  };

  const handleVocabCheck = async () => {
    if (!vocabAnswer.trim()) return;
    if (!settings.geminiApiKey) {
      setVocabFeedback('⚠️ Vui lòng nhập Gemini API Key trong Cài đặt.');
      return;
    }
    setVocabLoading(true);
    const prompt = `Use the word "${currentVocab.english}" in a sentence.`;
    const res = await checkWriting(vocabAnswer, prompt, settings.geminiApiKey);
    setVocabFeedback(res.error ? `❌ ${res.error}` : res.text);
    setVocabLoading(false);
    addXP(10);
  };

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-br from-green-900 to-emerald-900 px-4 pt-8 pb-5">
        <button onClick={() => setScreen('home')} className="flex items-center gap-2 text-green-300 mb-3">
          <ArrowLeft size={20} />
          <span>Quay lại</span>
        </button>
        <h1 className="text-white text-xl font-bold">✍️ Luyện viết</h1>

        {/* Mode Toggle */}
        <div className="flex gap-2 mt-3 bg-black/20 rounded-xl p-1">
          <button
            onClick={() => setMode('prompt')}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${mode === 'prompt' ? 'bg-white text-green-900' : 'text-green-300'}`}
          >
            📝 Viết luận
          </button>
          <button
            onClick={() => setMode('vocab')}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${mode === 'vocab' ? 'bg-white text-green-900' : 'text-green-300'}`}
          >
            📖 Đặt câu
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto px-4 py-4 pb-8">
        {mode === 'prompt' ? (
          <div className="space-y-4">
            {/* Level Filter */}
            <div className="flex gap-2 overflow-x-auto pb-1">
              {(['all', 'beginner', 'intermediate', 'advanced'] as Level[]).map(l => (
                <button
                  key={l}
                  onClick={() => setLevelFilter(l)}
                  className={`flex-shrink-0 px-3 py-1.5 rounded-xl text-xs font-medium border transition-all ${
                    levelFilter === l ? 'bg-green-600 border-green-500 text-white' : 'bg-gray-800 border-gray-700 text-gray-400'
                  }`}
                >
                  {l === 'all' ? 'Tất cả' : l === 'beginner' ? 'Cơ bản' : l === 'intermediate' ? 'Trung cấp' : 'Nâng cao'}
                </button>
              ))}
            </div>

            {/* Prompt Selection */}
            <div className="space-y-2">
              <p className="text-gray-400 text-sm">Chọn đề bài:</p>
              {filteredPrompts.map(p => (
                <button
                  key={p.id}
                  onClick={() => { setSelectedPrompt(p); setUserText(''); setFeedback(''); }}
                  className={`w-full text-left border rounded-2xl p-3 transition-all ${
                    selectedPrompt.id === p.id ? 'bg-green-900/30 border-green-600/50' : 'bg-gray-900 border-gray-800'
                  }`}
                >
                  <div className="text-white text-sm font-medium">{p.vi}</div>
                  <div className="text-gray-500 text-xs mt-0.5">{p.prompt}</div>
                  <span className={`text-xs px-2 py-0.5 rounded-full mt-1 inline-block ${
                    p.level === 'beginner' ? 'bg-green-900/50 text-green-400' :
                    p.level === 'intermediate' ? 'bg-blue-900/50 text-blue-400' : 'bg-purple-900/50 text-purple-400'
                  }`}>
                    {p.level === 'beginner' ? 'Cơ bản' : p.level === 'intermediate' ? 'Trung cấp' : 'Nâng cao'}
                  </span>
                </button>
              ))}
            </div>

            {/* Writing Prompt Display */}
            <div className="bg-green-900/20 border border-green-700/30 rounded-2xl p-4">
              <p className="text-green-300 text-xs mb-1">📝 Đề bài:</p>
              <p className="text-white font-medium text-sm">{selectedPrompt.prompt}</p>
              <p className="text-green-400 text-xs mt-2">💡 Gợi ý: {selectedPrompt.tip}</p>
            </div>

            {/* Text Area */}
            <div>
              <textarea
                value={userText}
                onChange={e => setUserText(e.target.value)}
                placeholder="Viết bài của bạn ở đây... (ít nhất 50 từ)"
                className="w-full bg-gray-800 border border-gray-700 rounded-2xl p-4 text-white text-sm min-h-[150px] resize-none focus:outline-none focus:border-green-500"
              />
              <div className="flex justify-between mt-1">
                <span className="text-gray-600 text-xs">{userText.split(/\s+/).filter(Boolean).length} từ</span>
                <button onClick={() => { setUserText(''); setFeedback(''); }} className="text-gray-600 text-xs flex items-center gap-1">
                  <RefreshCw size={12} />
                  Xóa
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              onClick={handleCheckWriting}
              disabled={loading || userText.split(/\s+/).filter(Boolean).length < 5}
              className="w-full bg-green-600 disabled:opacity-50 text-white rounded-2xl py-3 flex items-center justify-center gap-2 font-medium"
            >
              <Sparkles size={18} />
              {loading ? 'AI đang chấm bài...' : 'Nộp bài & nhận nhận xét AI'}
            </button>

            {/* Feedback */}
            <AnimatePresence>
              {feedback && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-green-900/20 border border-green-700/30 rounded-2xl p-4"
                >
                  <p className="text-green-300 text-xs mb-2">🤖 Nhận xét từ AI Giáo viên:</p>
                  <p className="text-green-100 text-sm whitespace-pre-wrap">{feedback}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Vocab Practice */}
            <div className="bg-gray-800 rounded-3xl p-5 text-center">
              <p className="text-gray-400 text-xs mb-2 uppercase">Đặt câu với từ:</p>
              <h2 className="text-white text-3xl font-bold mb-1">{currentVocab?.english}</h2>
              <p className="text-blue-400 text-sm">{currentVocab?.pronunciation}</p>
              <p className="text-gray-500 text-sm mt-1">{currentVocab?.vietnamese}</p>
              <p className="text-gray-600 text-xs mt-2 italic">Ví dụ: {currentVocab?.example}</p>
            </div>

            {/* Navigation */}
            <div className="flex justify-between">
              <button onClick={() => { setVocabIndex(i => Math.max(0, i - 1)); setVocabAnswer(''); setVocabFeedback(''); }} className="text-gray-400 text-sm">← Từ trước</button>
              <span className="text-gray-500 text-sm">{vocabIndex + 1}/{vocabWords.length}</span>
              <button onClick={() => { setVocabIndex(i => Math.min(vocabWords.length - 1, i + 1)); setVocabAnswer(''); setVocabFeedback(''); }} className="text-gray-400 text-sm">Từ tiếp →</button>
            </div>

            {/* Input */}
            <div>
              <textarea
                value={vocabAnswer}
                onChange={e => setVocabAnswer(e.target.value)}
                placeholder={`Viết câu sử dụng từ "${currentVocab?.english}"...`}
                className="w-full bg-gray-800 border border-gray-700 rounded-2xl p-4 text-white text-sm min-h-[100px] resize-none focus:outline-none focus:border-green-500"
              />
            </div>

            <button
              onClick={handleVocabCheck}
              disabled={vocabLoading || !vocabAnswer.trim()}
              className="w-full bg-green-600 disabled:opacity-50 text-white rounded-2xl py-3 flex items-center justify-center gap-2 font-medium"
            >
              <PenLine size={18} />
              {vocabLoading ? 'Đang kiểm tra...' : 'Kiểm tra câu của tôi'}
            </button>

            {vocabFeedback && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-green-900/20 border border-green-700/30 rounded-2xl p-4">
                <p className="text-green-300 text-xs mb-1">🤖 Nhận xét:</p>
                <p className="text-green-100 text-sm whitespace-pre-wrap">{vocabFeedback}</p>
              </motion.div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
