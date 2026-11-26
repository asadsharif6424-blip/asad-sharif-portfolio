"use client";

import { useRef, useState } from "react";
import { MessageCircle, Minus, Send, Trash2, X } from "lucide-react";

type ChatMessage = {
  role: "user" | "assistant";
  text: string;
  time: string;
};

const WELCOME =
  "Hello, and welcome to Asad Sharif's portfolio. Ask me anything about Asad — his skills, his projects and how each one works, or how to contact him. Type your question below.";

function now() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", text: WELCOME, time: now() },
  ]);
  const bottomRef = useRef<HTMLDivElement>(null);

  async function send(text?: string) {
    const value = (text ?? input).trim();
    if (!value || typing) return;
    setInput("");
    setError(null);
    setMessages((m) => [...m, { role: "user", text: value, time: now() }]);
    setTyping(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: value }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "The chatbot is unavailable right now.");
      setMessages((m) => [...m, { role: "assistant", text: data.reply, time: now() }]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sorry, the chatbot is unavailable right now. Please try again, or contact Asad on WhatsApp.");
    } finally {
      setTyping(false);
      setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: "smooth" }), 50);
    }
  }

  function clearChat() {
    setMessages([{ role: "assistant", text: WELCOME, time: now() }]);
    setError(null);
  }

  return (
    <>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          aria-label="Open chatbot"
          className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-cyan-500 text-slate-950 shadow-xl shadow-cyan-500/30 transition hover:bg-cyan-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
        >
          <MessageCircle size={26} />
        </button>
      )}

      {open && (
        <section aria-label="Portfolio chatbot" className="fixed bottom-5 right-5 z-50 flex w-[calc(100vw-2.5rem)] max-w-sm flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-white/15 dark:bg-panel">
          <header className="flex items-center justify-between bg-cyan-500 px-4 py-3 text-slate-950">
            <div>
              <p className="font-bold">Asad&apos;s Assistant</p>
              <p className="text-xs">Ask about Asad&apos;s skills, projects &amp; contact</p>
            </div>
            <div className="flex items-center gap-1">
              <button onClick={clearChat} aria-label="Clear chat" className="rounded-full p-2 hover:bg-white/20"><Trash2 size={17} /></button>
              <button onClick={() => setMinimized(!minimized)} aria-label={minimized ? "Expand chat" : "Minimize chat"} className="rounded-full p-2 hover:bg-white/20"><Minus size={17} /></button>
              <button onClick={() => setOpen(false)} aria-label="Close chat" className="rounded-full p-2 hover:bg-white/20"><X size={17} /></button>
            </div>
          </header>

          {!minimized && (
            <>
              <div className="flex h-96 flex-col gap-3 overflow-y-auto px-4 py-4" aria-live="polite">
                {messages.map((m, i) => (
                  <div key={i} className={`animate-fade-up flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}>
                    <div className={`max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                      m.role === "user"
                        ? "rounded-br-sm bg-cyan-500 text-slate-950"
                        : "rounded-bl-sm bg-slate-100 text-slate-800 dark:bg-white/10 dark:text-slate-100"
                    }`}>
                      {m.text}
                    </div>
                    <span className="mt-1 text-[11px] text-slate-400">{m.time}</span>
                  </div>
                ))}
                {typing && (
                  <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm bg-slate-100 px-4 py-3 dark:bg-white/10" aria-label="Assistant is typing">
                    <span className="typing-dot h-2 w-2 rounded-full bg-slate-400" />
                    <span className="typing-dot h-2 w-2 rounded-full bg-slate-400" />
                    <span className="typing-dot h-2 w-2 rounded-full bg-slate-400" />
                  </div>
                )}
                {error && <p role="alert" className="rounded-xl bg-red-500/15 px-3 py-2 text-sm text-red-600 dark:text-red-300">{error}</p>}
                <div ref={bottomRef} />
              </div>
              <form
                className="flex items-center gap-2 border-t border-slate-200 p-3 dark:border-white/10"
                onSubmit={(e) => { e.preventDefault(); void send(); }}
              >
                <label htmlFor="chat-input" className="sr-only">Type your question</label>
                <input
                  id="chat-input"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type your question…"
                  className="min-w-0 flex-1 rounded-full border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-300 dark:border-white/15 dark:bg-white/5 dark:text-slate-100"
                />
                <button type="submit" disabled={typing || !input.trim()} aria-label="Send message" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cyan-500 text-slate-950 disabled:opacity-50">
                  <Send size={18} />
                </button>
              </form>
            </>
          )}
        </section>
      )}
    </>
  );
}
