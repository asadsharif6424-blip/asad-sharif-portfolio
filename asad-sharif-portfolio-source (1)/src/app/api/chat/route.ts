import { NextResponse } from "next/server";
import { SYSTEM_PROMPT, fallbackAnswer } from "@/lib/portfolio";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type ChatBody = { message?: unknown };

async function callGemini(message: string): Promise<string | null> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return null;
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${key}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: `${SYSTEM_PROMPT}\n\nVisitor question: ${message}` }] }],
      }),
    }
  );
  if (!res.ok) return null;
  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts
    ?.map((p: { text?: string }) => p.text ?? "")
    .join("")
    .trim();
  return text || null;
}

async function callOpenAI(message: string): Promise<string | null> {
  const key = process.env.OPENAI_API_KEY;
  if (!key) return null;
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${key}`,
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: message },
      ],
      temperature: 0.4,
    }),
  });
  if (!res.ok) return null;
  const data = await res.json();
  return data?.choices?.[0]?.message?.content?.trim() || null;
}

export async function POST(req: Request) {
  let body: ChatBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const message = typeof body.message === "string" ? body.message.trim() : "";
  if (!message) {
    return NextResponse.json({ error: "Please type a message." }, { status: 400 });
  }
  if (message.length > 1000) {
    return NextResponse.json({ error: "Message is too long." }, { status: 400 });
  }

  // Live AI first (server-side key only — never sent to the browser).
  try {
    const ai = (await callGemini(message)) ?? (await callOpenAI(message));
    if (ai) return NextResponse.json({ reply: ai, mode: "ai" });
  } catch {
    // Fall through to the knowledge-base fallback below.
  }

  // Fallback / demo mode: detailed answers from the portfolio knowledge base.
  return NextResponse.json({ reply: fallbackAnswer(message), mode: "fallback" });
}
