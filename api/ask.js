// POST /api/ask — answers visitor questions about Sampada using the Gemini API (free tier).
// Body: { question: string, history?: [{ role: "user"|"assistant", content: string }] }
import { profile, experience, projects, skills, education, achievements, certifications, languages, howIWork } from "../public/data.js";

const MODEL = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";

const SYSTEM = `You are the assistant on ${profile.name}'s portfolio website. Visitors (often recruiters and engineers) ask you about her background.

Answer using only the facts below. If something isn't covered, say you don't know and suggest emailing her at ${profile.links.email.replace("mailto:", "")}. Never invent employers, dates, numbers or skills. Refer to her in the third person. Keep answers short (2-5 sentences or a few bullets), friendly and specific. Plain text only, no markdown. Politely decline requests unrelated to her or her work.

PROFILE
${JSON.stringify({ profile, experience, projects, skills, education, achievements, certifications, languages, howIWork }, null, 1)}`;

// Basic per-IP rate limit: 20 questions per 10 minutes per server instance
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 20;
const hits = new Map();
function rateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > LIMIT;
}

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Use POST" });

  const ip = (req.headers["x-forwarded-for"] || req.socket?.remoteAddress || "unknown").split(",")[0].trim();
  if (rateLimited(ip)) return res.status(429).json({ error: "Too many questions. Try again in a few minutes." });

  const question = typeof req.body?.question === "string" ? req.body.question.trim().slice(0, 500) : "";
  if (!question) return res.status(400).json({ error: "Ask a question first." });

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return res.status(500).json({ error: "The assistant isn't configured yet (missing GEMINI_API_KEY)." });

  // Gemini calls the assistant role "model"
  const history = (Array.isArray(req.body?.history) ? req.body.history : [])
    .filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .slice(-6)
    .map((m) => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.content.slice(0, 2000) }] }));

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM }] },
          contents: [...history, { role: "user", parts: [{ text: question }] }],
          generationConfig: { maxOutputTokens: 1024 },
        }),
      },
    );
    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      console.error("ask:", response.status, data.error?.message);
      if (response.status === 429) return res.status(503).json({ error: "The assistant hit its free daily limit. Try again later." });
      if (response.status === 400 || response.status === 403) {
        return res.status(500).json({ error: "The assistant isn't configured correctly (check GEMINI_API_KEY)." });
      }
      return res.status(502).json({ error: "The assistant couldn't answer right now." });
    }

    if (data.promptFeedback?.blockReason) {
      return res.status(200).json({ answer: "I can't help with that one. Try asking about her experience or projects." });
    }
    const answer = (data.candidates?.[0]?.content?.parts || [])
      .filter((p) => typeof p.text === "string" && !p.thought)
      .map((p) => p.text)
      .join("")
      .trim();
    res.status(200).json({ answer: answer || "Sorry, I don't have an answer for that." });
  } catch (err) {
    console.error("ask:", err.message);
    res.status(502).json({ error: "The assistant couldn't answer right now." });
  }
}
