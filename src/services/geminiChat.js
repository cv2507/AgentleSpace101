/**
 * Gemini 4 Neon Integration for "Curiosity Corner" Chat Widget
 *
 * Configuration options (via Vite environment variables in `.env`):
 * 1. VITE_GEMINI_PROXY_URL (Recommended for production):
 *    Point to your own backend endpoint (e.g. "/api/chat") that holds your
 *    Gemini API key server-side and forwards requests safely.
 * 2. VITE_GEMINI_API_KEY (For local prototyping only):
 *    Calls the Gemini generateContent endpoint directly using model
 *    `VITE_GEMINI_MODEL` (defaults to "gemini-4-neon").
 *
 * If neither is configured (or if a network error occurs), this service
 * gracefully falls back to warm, beginner-friendly built-in 101 responses.
 */

export const AGENTLE_CHAT_SYSTEM_PROMPT =
  "You are the friendly, calm educational helper inside the 'Curiosity Corner' chat on AgentleSpace101, a welcoming website designed for beginners exploring Asexual, Aromantic, and AroAce identities. Always be warm, welcoming, patient, and completely free of judgment. Keep every reply concise: strictly 2 to 4 short, clear sentences in plain everyday English. Never use hyphens, em dashes, or en dashes in your responses; use commas, periods, colons, parentheses, or open phrasing instead. Avoid dense academic jargon or overwhelming microlabel lists unless asked. Never diagnose, label, or gatekeep the user; gently remind questioning visitors that labels are optional tools they choose for themselves. If asked for medical advice, suggest speaking with a supportive healthcare professional; if someone expresses distress or crisis, warmly encourage reaching out to a trusted person or free confidential support like The Trevor Project or 988.";

export const STARTER_PROMPTS = [
  'Can an asexual person still fall in love?',
  'What’s the difference between romantic and platonic love?',
  'How can I be supportive of an aroace friend?',
];

function getFallbackReply(userText, activeViewLabel) {
  const q = userText.toLowerCase();

  // Safety / distress check first
  if (
    q.includes('suicide') ||
    q.includes('kill myself') ||
    q.includes('self harm') ||
    q.includes('hopeless') ||
    q.includes('crisis') ||
    q.includes('want to die')
  ) {
    return "You don't have to carry heavy feelings alone, and it's okay to ask for support right now. Please consider reaching out to someone you trust, or contacting free confidential support like 988 (call or text 988 in the US/Canada) or The Trevor Project (trevorproject.org). You deserve care and kindness.";
  }

  // Medical / health check
  if (
    q.includes('hormone') ||
    q.includes('doctor') ||
    q.includes('medical') ||
    q.includes('medication') ||
    q.includes('libido') ||
    q.includes('broken') ||
    q.includes('therapy')
  ) {
    return "Being asexual or aromantic is a natural way of experiencing attraction, not a medical problem that needs fixing. That said, if you ever notice sudden physical changes that worry you or have health questions, speaking with a supportive healthcare professional can give you peace of mind. Only you get to decide what labels feel helpful for your own story.";
  }

  // Starter prompt 1 & love/dating questions
  if (
    q.includes('fall in love') ||
    q.includes('crush') ||
    q.includes('date') ||
    q.includes('dating') ||
    q.includes('marriage')
  ) {
    return 'Yes, absolutely! Romantic attraction (getting crushes, falling in love, wanting a partner) and sexual attraction are two separate things. Many asexual people fall deeply in love, date, and build happy lifelong partnerships, while others prefer close friendships or a solo life. Every path is valid.';
  }

  // Starter prompt 2 & romantic vs platonic / QPR
  if (
    q.includes('platonic') ||
    q.includes('qpr') ||
    q.includes('queerplatonic') ||
    q.includes('friendship') ||
    q.includes('difference between romantic')
  ) {
    return "Romantic love usually involves that 'butterflies' pull or wanting traditional romance like dating, while platonic love is the deep care, loyalty, and joy we share with close friends. Both kinds of love can be equally meaningful and lifelong! Some people also form Queerplatonic Relationships (QPRs), which are committed partnerships built outside traditional romance.";
  }

  // Starter prompt 3 & allyship
  if (
    q.includes('support') ||
    q.includes('ally') ||
    q.includes('friend') ||
    q.includes('came out') ||
    q.includes('come out')
  ) {
    return "Listening with warmth and curiosity is the best place to start! Skip phrases like 'you just haven't met the right person yet,' and celebrate their friendships, creative wins, and life milestones just as warmly as romantic news. Asking gently about their comfort levels shows real care.";
  }

  // Gray / demi / spectrum / questioning
  if (
    q.includes('demi') ||
    q.includes('gray') ||
    q.includes('grey') ||
    q.includes('questioning') ||
    q.includes('am i ') ||
    q.includes('label') ||
    q.includes('confused')
  ) {
    return "It's completely okay to take your time or feel somewhere in the middle! Terms like gray asexual, demisexual, or demiromantic exist because attraction isn't always all or nothing. Remember that labels are optional tools you choose for yourself (never a test you have to pass), and it's okay if your understanding shifts over time.";
  }

  // Celibacy / action vs attraction
  if (q.includes('celib') || q.includes('have sex') || q.includes('kiss') || q.includes('hug')) {
    return "Asexuality is about who you feel sexual attraction toward, whereas celibacy is a personal choice about behavior. Some ace people never want sex, some feel neutral, and many still enjoy affectionate touch like hugs or cuddling. Everyone's boundaries are unique and worth respecting.";
  }

  // AroAce specific
  if (q.includes('aroace') || q.includes('sunset')) {
    return 'AroAce stands for Aromantic Asexual, meaning someone who experiences little to no romantic attraction and little to no sexual attraction. Many AroAce people love the warm sunset flag with orange, yellow, white, and blue stripes because it celebrates AroAce as its own whole, joyful identity. You can thrive deeply through friendships, passions, and chosen community!';
  }

  // Aromantic specific
  if (q.includes('aromantic') || q.includes('aro ')) {
    return 'Being aromantic means experiencing little to no romantic attraction, like rarely or never getting romantic crushes. Aromantic people still feel deep love for friends, family, pets, and passions, and can have any sexual orientation. Loving differently never means loving less!';
  }

  // Asexual specific
  if (q.includes('asexual') || q.includes('ace')) {
    return "Being asexual ('ace') simply means experiencing little to no sexual attraction to others. It's a broad spectrum with plenty of room for different feelings about romance, closeness, and identity. Take your time exploring what resonates, with no rush at all.";
  }

  return `Thanks for asking! Here in ${activeViewLabel}, everything is about exploring at your own pace with zero judgment. Whether you're learning for yourself or to support someone you care about, remember that romantic and sexual attraction are separate spectrums, and labels are simply optional words you choose when they feel helpful.`;
}

export async function sendChatMessage({ userMessage, history, activeViewLabel }) {
  const env = import.meta.env || {};
  const proxyUrl = env.VITE_GEMINI_PROXY_URL;
  const apiKey = env.VITE_GEMINI_API_KEY;
  const model = env.VITE_GEMINI_MODEL || 'gemini-4-neon';

  const contextMessage = `Context: User is currently viewing: ${activeViewLabel}.`;

  // Option 1: Configured backend proxy endpoint (e.g. /api/chat)
  if (proxyUrl) {
    try {
      const response = await fetch(proxyUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model,
          systemInstruction: AGENTLE_CHAT_SYSTEM_PROMPT,
          context: contextMessage,
          history,
          message: userMessage,
        }),
      });
      if (response.ok) {
        const data = await response.json();
        const reply = data?.reply || data?.text || data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (reply && typeof reply === 'string') {
          return reply.trim();
        }
      }
    } catch {
      // Fall back gracefully to local 101 helper
    }
  }

  // Option 2: Direct Gemini 4 Neon API call when VITE_GEMINI_API_KEY is provided
  if (apiKey) {
    try {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
        model
      )}:generateContent?key=${encodeURIComponent(apiKey)}`;

      const contents = [
        ...history
          .filter((msg) => msg.id !== 'welcome')
          .map((msg) => ({
            role: msg.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: msg.text }],
          })),
        {
          role: 'user',
          parts: [{ text: `${contextMessage}\n\nQuestion: ${userMessage}` }],
        },
      ];

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: AGENTLE_CHAT_SYSTEM_PROMPT }],
          },
          contents,
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 220,
          },
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text && typeof text === 'string') {
          return text.trim();
        }
      }
    } catch {
      // Fall back gracefully to local 101 helper
    }
  }

  // Gentle simulated pause so fallback replies feel calm and natural
  await new Promise((resolve) => setTimeout(resolve, 420));
  return getFallbackReply(userMessage, activeViewLabel);
}
