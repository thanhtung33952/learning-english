import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Mic, MicOff, Volume2, RefreshCw, Sparkles } from 'lucide-react';
import { useStore } from '../store/useStore';
import { ALL_LESSONS } from '../data/lessons';
import { generateSpeakingFeedback, generateConversation } from '../services/gemini';

type Mode = 'repeat' | 'conversation';

const CONVERSATION_TOPICS = [
  { id: 'daily', label: 'Hằng ngày', en: 'Daily Routine', icon: '☀️' },
  { id: 'travel', label: 'Du lịch', en: 'Travel', icon: '✈️' },
  { id: 'food', label: 'Ẩm thực', en: 'Food & Cooking', icon: '🍜' },
  { id: 'work', label: 'Công việc', en: 'Work & Career', icon: '💼' },
  { id: 'hobby', label: 'Sở thích', en: 'Hobbies', icon: '🎨' },
];

interface ChatMessage {
  role: 'user' | 'ai';
  text: string;
  isError?: boolean;
}

export default function SpeakingScreen() {
  const { setScreen, selectedLessonId, settings, addXP } = useStore();
  const [mode, setMode] = useState<Mode>('repeat');
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [feedback, setFeedback] = useState('');
  const [loadingFeedback, setLoadingFeedback] = useState(false);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [selectedTopic, setSelectedTopic] = useState(CONVERSATION_TOPICS[0]);
  const [chatLoading, setChatLoading] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const recognitionRef = useRef<any>(null);

  const lesson = ALL_LESSONS.find(l => l.id === selectedLessonId);
  const practiceWords = lesson?.words || ALL_LESSONS.flatMap(l => l.words).slice(0, 20);
  const currentPhrase = practiceWords[phraseIndex];

  const speak = (text: string, lang = 'en-US') => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = lang;
      utter.rate = 0.85;
      window.speechSynthesis.speak(utter);
    }
  };

  const startListening = () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const w = window as any;
    const SpeechRecognitionAPI = w.SpeechRecognition || w.webkitSpeechRecognition;

    if (!SpeechRecognitionAPI) {
      setTranscript('❌ Trình duyệt không hỗ trợ nhận dạng giọng nói. Vui lòng dùng Chrome.');
      return;
    }

    const recognition = new SpeechRecognitionAPI();
    recognition.lang = 'en-US';
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;
    recognitionRef.current = recognition;

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => { setIsListening(false); setTranscript('❌ Lỗi nhận giọng nói. Thử lại!'); };

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    recognition.onresult = (event: any) => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const spoken = Array.from(event.results).map((r: any) => r[0].transcript).join('');
      setTranscript(spoken);
    };

    recognition.start();
  };

  const stopListening = () => {
    recognitionRef.current?.stop();
    setIsListening(false);
  };

  const handleGetFeedback = async () => {
    if (!transcript.trim()) return;
    if (!settings.geminiApiKey) {
      setFeedback('⚠️ Vui lòng nhập Gemini API Key trong Cài đặt.');
      return;
    }
    setLoadingFeedback(true);
    const target = mode === 'repeat' ? currentPhrase.english : transcript;
    const res = await generateSpeakingFeedback(transcript, target, settings.geminiApiKey);
    setFeedback(res.error ? `❌ ${res.error}` : res.text);
    setLoadingFeedback(false);
    addXP(10);
  };

  const sendConversationMessage = async () => {
    if (!transcript.trim()) return;
    if (!settings.geminiApiKey) {
      setChatMessages(prev => [...prev, { role: 'ai', text: '⚠️ Vui lòng nhập Gemini API Key trong Cài đặt.', isError: true }]);
      return;
    }

    const userMsg: ChatMessage = { role: 'user', text: transcript };
    const newMessages = [...chatMessages, userMsg];
    setChatMessages(newMessages);
    setTranscript('');
    setChatLoading(true);

    const history = chatMessages.map(m => ({ role: m.role === 'user' ? 'Student' : 'Teacher', text: m.text }));
    const res = await generateConversation(selectedTopic.en, 'intermediate', transcript, history, settings.geminiApiKey);

    const aiMsg: ChatMessage = {
      role: 'ai',
      text: res.error ? `❌ ${res.error}` : res.text,
      isError: !!res.error,
    };
    setChatMessages([...newMessages, aiMsg]);
    setChatLoading(false);
    addXP(15);

    if (!res.error && res.text) {
      speak(res.text.replace(/\[.*?\]/g, '').trim());
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-br from-purple-900 to-pink-900 px-4 pt-8 pb-5">
        <button onClick={() => setScreen('home')} className="flex items-center gap-2 text-purple-300 mb-3">
          <ArrowLeft size={20} />
          <span>Quay lại</span>
        </button>
        <h1 className="text-white text-xl font-bold">🎤 Luyện nói</h1>

        {/* Mode Toggle */}
        <div className="flex gap-2 mt-3 bg-black/20 rounded-xl p-1">
          <button
            onClick={() => setMode('repeat')}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${mode === 'repeat' ? 'bg-white text-purple-900' : 'text-purple-300'}`}
          >
            🔁 Lặp câu
          </button>
          <button
            onClick={() => setMode('conversation')}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${mode === 'conversation' ? 'bg-white text-purple-900' : 'text-purple-300'}`}
          >
            💬 Hội thoại AI
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto px-4 py-4">
        {mode === 'repeat' ? (
          <div className="space-y-4">
            {/* Target Phrase */}
            <div className="bg-gray-800 rounded-3xl p-5 text-center">
              <p className="text-gray-400 text-xs mb-2 uppercase">Lặp lại câu này</p>
              <h2 className="text-white text-2xl font-bold mb-1">{currentPhrase?.english}</h2>
              <p className="text-blue-400 text-sm">{currentPhrase?.pronunciation}</p>
              <p className="text-gray-500 text-sm mt-1">{currentPhrase?.vietnamese}</p>
              <button
                onClick={() => speak(currentPhrase?.english || '')}
                className="mt-3 flex items-center gap-2 mx-auto bg-blue-900/50 text-blue-400 px-4 py-2 rounded-xl text-sm"
              >
                <Volume2 size={16} />
                Nghe mẫu
              </button>
            </div>

            {/* Navigation */}
            <div className="flex justify-between items-center">
              <button
                onClick={() => { setPhraseIndex(i => Math.max(0, i - 1)); setTranscript(''); setFeedback(''); }}
                className="text-gray-400 text-sm"
              >
                ← Trước
              </button>
              <span className="text-gray-500 text-sm">{phraseIndex + 1}/{practiceWords.length}</span>
              <button
                onClick={() => { setPhraseIndex(i => Math.min(practiceWords.length - 1, i + 1)); setTranscript(''); setFeedback(''); }}
                className="text-gray-400 text-sm"
              >
                Tiếp →
              </button>
            </div>

            {/* Mic Button */}
            <div className="flex flex-col items-center gap-3">
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={isListening ? stopListening : startListening}
                animate={isListening ? { scale: [1, 1.1, 1], transition: { repeat: Infinity, duration: 1 } } : {}}
                className={`w-20 h-20 rounded-full flex items-center justify-center shadow-lg ${
                  isListening ? 'bg-red-500 shadow-red-500/50' : 'bg-purple-600 shadow-purple-600/50'
                }`}
              >
                {isListening ? <MicOff size={32} className="text-white" /> : <Mic size={32} className="text-white" />}
              </motion.button>
              <p className="text-gray-400 text-sm">{isListening ? '🔴 Đang nghe...' : 'Nhấn để nói'}</p>
            </div>

            {/* Transcript */}
            {transcript && (
              <div className="bg-gray-800 rounded-2xl p-4">
                <p className="text-gray-400 text-xs mb-1">Bạn vừa nói:</p>
                <p className="text-white font-medium">"{transcript}"</p>
                <div className="flex gap-2 mt-3">
                  <button onClick={() => setTranscript('')} className="flex items-center gap-1 text-gray-400 text-sm">
                    <RefreshCw size={14} />
                    Xóa
                  </button>
                  <button
                    onClick={handleGetFeedback}
                    disabled={loadingFeedback}
                    className="flex-1 bg-purple-600 text-white rounded-xl py-2 flex items-center justify-center gap-2 text-sm"
                  >
                    <Sparkles size={14} />
                    {loadingFeedback ? 'Đang phân tích...' : 'AI nhận xét'}
                  </button>
                </div>
              </div>
            )}

            {/* Feedback */}
            {feedback && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-purple-900/30 border border-purple-700/30 rounded-2xl p-4">
                <p className="text-purple-300 text-xs mb-1">🤖 Nhận xét từ AI:</p>
                <p className="text-purple-100 text-sm whitespace-pre-wrap">{feedback}</p>
              </motion.div>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {/* Topic Selection */}
            <div>
              <p className="text-gray-400 text-sm mb-2">Chọn chủ đề:</p>
              <div className="flex gap-2 overflow-x-auto pb-1">
                {CONVERSATION_TOPICS.map(topic => (
                  <button
                    key={topic.id}
                    onClick={() => { setSelectedTopic(topic); setChatMessages([]); }}
                    className={`flex-shrink-0 flex items-center gap-1 px-3 py-1.5 rounded-xl text-sm border transition-all ${
                      selectedTopic.id === topic.id
                        ? 'bg-purple-600 border-purple-500 text-white'
                        : 'bg-gray-800 border-gray-700 text-gray-400'
                    }`}
                  >
                    {topic.icon} {topic.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Chat Messages */}
            <div className="space-y-3 min-h-[200px]">
              {chatMessages.length === 0 && (
                <div className="text-center py-8">
                  <div className="text-4xl mb-2">🤖</div>
                  <p className="text-gray-500 text-sm">Bắt đầu nói để AI phản hồi!</p>
                  <p className="text-gray-600 text-xs mt-1">Chủ đề: {selectedTopic.label}</p>
                </div>
              )}
              <AnimatePresence>
                {chatMessages.map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                      msg.role === 'user'
                        ? 'bg-purple-600 text-white'
                        : msg.isError ? 'bg-red-900/50 text-red-300' : 'bg-gray-800 text-white'
                    }`}>
                      {msg.role === 'ai' && <p className="text-xs text-gray-400 mb-1">🤖 AI</p>}
                      <p className="text-sm">{msg.text}</p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              {chatLoading && (
                <div className="flex justify-start">
                  <div className="bg-gray-800 rounded-2xl px-4 py-3">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" />
                      <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                      <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input Area */}
            <div className="space-y-2">
              <div className="bg-gray-800 rounded-2xl p-3 min-h-[60px]">
                <p className="text-white text-sm">{transcript || <span className="text-gray-500">Nhấn mic để nói...</span>}</p>
              </div>
              <div className="flex gap-2">
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={isListening ? stopListening : startListening}
                  animate={isListening ? { scale: [1, 1.05, 1], transition: { repeat: Infinity, duration: 0.8 } } : {}}
                  className={`w-12 h-12 rounded-full flex items-center justify-center ${isListening ? 'bg-red-500' : 'bg-purple-600'}`}
                >
                  {isListening ? <MicOff size={20} className="text-white" /> : <Mic size={20} className="text-white" />}
                </motion.button>
                <button
                  onClick={sendConversationMessage}
                  disabled={!transcript.trim() || chatLoading}
                  className="flex-1 bg-purple-600 disabled:opacity-50 text-white rounded-xl py-2 text-sm font-medium"
                >
                  Gửi & nhận phản hồi AI
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
