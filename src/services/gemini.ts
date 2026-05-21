const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

export interface GeminiResponse {
  text: string;
  error?: string;
}

export async function callGemini(
  prompt: string,
  apiKey: string,
  systemInstruction?: string
): Promise<GeminiResponse> {
  if (!apiKey) {
    return { text: '', error: 'Vui lòng nhập Gemini API Key trong phần Cài đặt' };
  }

  try {
    const body: Record<string, unknown> = {
      contents: [
        {
          parts: [{ text: prompt }],
          role: 'user',
        },
      ],
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 1024,
      },
    };

    if (systemInstruction) {
      body.systemInstruction = {
        parts: [{ text: systemInstruction }],
      };
    }

    const response = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const err = await response.json();
      const msg = err?.error?.message || `HTTP Error ${response.status}`;
      return { text: '', error: msg };
    }

    const data = await response.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    return { text };
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : 'Network error';
    return { text: '', error: msg };
  }
}

export async function checkWriting(
  userText: string,
  prompt: string,
  apiKey: string
): Promise<GeminiResponse> {
  const systemPrompt = `You are an English teacher helping Vietnamese students learn English. 
  Be encouraging, concise, and helpful. Always respond in Vietnamese mixed with English examples.
  Keep responses under 200 words.`;

  const fullPrompt = `The student was asked: "${prompt}"
  
Their answer: "${userText}"

Please:
1. Rate their answer (Excellent/Good/Fair/Needs improvement)
2. Point out 1-2 grammar or vocabulary mistakes if any
3. Provide a better version or example
4. Give encouragement in Vietnamese

Be brief and friendly!`;

  return callGemini(fullPrompt, apiKey, systemPrompt);
}

export async function generateSpeakingFeedback(
  spokenText: string,
  targetPhrase: string,
  apiKey: string
): Promise<GeminiResponse> {
  const systemPrompt = `You are a friendly English pronunciation and speaking coach for Vietnamese learners. 
  Be encouraging and specific. Respond in Vietnamese with English examples. Keep under 150 words.`;

  const fullPrompt = `Target phrase: "${targetPhrase}"
  
What the student said: "${spokenText}"

Please:
1. Compare what they said vs target (✅ if match, ⚠️ if different)
2. Note pronunciation tips for Vietnamese speakers (briefly)
3. Give encouragement

Be friendly and motivating!`;

  return callGemini(fullPrompt, apiKey, systemPrompt);
}

export async function generateConversation(
  topic: string,
  level: string,
  userMessage: string,
  history: Array<{ role: string; text: string }>,
  apiKey: string
): Promise<GeminiResponse> {
  const systemPrompt = `You are an English conversation partner for Vietnamese learners at ${level} level.
  Topic: ${topic}
  Rules:
  - Respond naturally in English
  - Keep responses 1-3 sentences max
  - If the user makes a mistake, gently correct it in Vietnamese in brackets [Gợi ý: ...]
  - Be friendly and encouraging`;

  const historyText = history.map(h => `${h.role}: ${h.text}`).join('\n');
  const fullPrompt = `${historyText ? 'Conversation so far:\n' + historyText + '\n\n' : ''}Student: ${userMessage}`;

  return callGemini(fullPrompt, apiKey, systemPrompt);
}

export async function getWordExplanation(
  word: string,
  apiKey: string
): Promise<GeminiResponse> {
  const prompt = `Explain the English word "${word}" for a Vietnamese learner:
  
1. Meaning in Vietnamese (brief)
2. Part of speech
3. 2 example sentences (simple)
4. Common collocations or related words
5. Memory tip for Vietnamese speakers

Keep it short and practical!`;

  return callGemini(prompt, apiKey);
}
