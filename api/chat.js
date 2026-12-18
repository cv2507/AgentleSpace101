const SYSTEM_PROMPT =
  "You are the friendly, calm educational helper inside the 'Curiosity Corner' chat on AgentleSpace101, a welcoming website designed for beginners exploring Asexual, Aromantic, and AroAce identities. Always be warm, welcoming, patient, and completely free of judgment. Keep every reply concise: strictly 2 to 4 short, clear sentences in plain everyday English. Never use hyphens, em dashes, or en dashes in your responses; use commas, periods, colons, parentheses, or open phrasing instead. Avoid dense academic jargon or overwhelming microlabel lists unless asked. Never diagnose, label, or gatekeep the user; gently remind questioning visitors that labels are optional tools they choose for themselves. If asked for medical advice, suggest speaking with a supportive healthcare professional; if someone expresses distress or crisis, warmly encourage reaching out to a trusted person or free confidential support like The Trevor Project or 988.";

const ALLOWED_ORIGINS = new Set([
  'https://agentlespace101.vercel.app',
  'http://localhost:5173',
  'http://localhost:3000',
]);

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Reject cross-site calls from other websites
  const origin = req.headers.origin;
  if (origin && !ALLOWED_ORIGINS.has(origin)) {
    return res.status(403).json({ error: 'Forbidden origin' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  const model = process.env.GEMINI_MODEL || 'gemini-3.8-flash';

  if (!apiKey) {
    return res.status(500).json({ error: 'Server is not configured' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const userMessage = typeof body.message === 'string' ? body.message.trim() : '';

    if (!userMessage || userMessage.length > 600) {
      return res.status(400).json({ error: 'Invalid message length' });
    }

    const context =
      typeof body.context === 'string' ? body.context.trim().slice(0, 150) : '';

    const safeHistory = Array.isArray(body.history)
      ? body.history
          .filter((msg) => msg && msg.id !== 'welcome' && typeof msg.text === 'string')
          .slice(-10)
          .map((msg) => ({
            role: msg.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: msg.text.slice(0, 800) }],
          }))
      : [];

    const contents = [
      ...safeHistory,
      {
        role: 'user',
        parts: [
          {
            text: context ? `${context}\n\nQuestion: ${userMessage}` : userMessage,
          },
        ],
      },
    ];

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      model
    )}:generateContent`;

    const geminiRes = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: SYSTEM_PROMPT }],
        },
        contents,
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 2048,
          thinkingConfig: {
           thinkingLevel: 'LOW',  
          }
        },
      }),
    });

    if (!geminiRes.ok) {
      return res.status(502).json({ error: 'Upstream AI request failed' });
    }

    const data = await geminiRes.json();
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!reply || typeof reply !== 'string') {
      return res.status(502).json({ error: 'Empty AI response' });
    }

    return res.status(200).json({ reply: reply.trim() });
  } catch {
    return res.status(500).json({ error: 'Internal server error' });
  }
}