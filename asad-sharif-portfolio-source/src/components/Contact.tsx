"use client";

import { useState, type FormEvent } from "react";
import { Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import { profile } from "@/lib/portfolio";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<{ type: "ok" | "error"; text: string } | null>(null);
  const [sending, setSending] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus(null);
    if (name.trim().length < 2) return setStatus({ type: "error", text: "Please enter your full name." });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setStatus({ type: "error", text: "Please enter a valid email address." });
    if (!subject.trim()) return setStatus({ type: "error", text: "Please enter a subject." });
    if (message.trim().length < 10) return setStatus({ type: "error", text: "Please write a message of at least 10 characters." });

    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message, website: "" }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Submission failed.");
      setStatus({ type: "ok", text: data.message || "Message sent." });
      setName(""); setEmail(""); setSubject(""); setMessage("");
    } catch (err) {
      setStatus({ type: "error", text: err instanceof Error ? err.message : "Your message could not be sent. Please try again." });
    } finally {
      setSending(false);
    }
  }

  const inputCls = "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-300 dark:border-white/15 dark:bg-white/5 dark:text-slate-100";

  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20">
      <h2 className="section-title">Contact Me</h2>
      <div className="mt-8 grid gap-8 md:grid-cols-[1fr_1.4fr]">
        <div className="glass rounded-3xl p-8">
          <p className="leading-relaxed text-slate-600 dark:text-slate-300">Have a project, role or question? Send a message — or reach out directly.</p>
          <ul className="mt-6 space-y-4">
            <li><a href={`mailto:${profile.email}`} className="flex items-center gap-3 hover:text-cyan-500"><Mail size={18} /> {profile.email}</a></li>
            <li><a href={profile.whatsappLink} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-cyan-500"><MessageCircle size={18} /> WhatsApp {profile.whatsapp}</a></li>
            <li><a href={profile.github} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-cyan-500"><Github size={18} /> GitHub</a></li>
            <li><a href={profile.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-cyan-500"><Linkedin size={18} /> LinkedIn</a></li>
          </ul>
        </div>
        <form onSubmit={onSubmit} className="glass rounded-3xl p-8" noValidate>
          <label className="block text-sm font-semibold" htmlFor="contact-name">Full Name</label>
          <input id="contact-name" className={`${inputCls} mt-2`} value={name} onChange={(e) => setName(e.target.value)} placeholder="Your full name" autoComplete="name" />
          <label className="mt-4 block text-sm font-semibold" htmlFor="contact-email">Email Address</label>
          <input id="contact-email" type="email" className={`${inputCls} mt-2`} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" />
          <label className="mt-4 block text-sm font-semibold" htmlFor="contact-subject">Subject</label>
          <input id="contact-subject" className={`${inputCls} mt-2`} value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Project, role, or question" />
          <label className="mt-4 block text-sm font-semibold" htmlFor="contact-message">Message</label>
          <textarea id="contact-message" rows={5} className={`${inputCls} mt-2`} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Tell me about your project or opportunity…" />
          {/* Honeypot: hidden from real visitors, filled by bots. */}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" defaultValue="" />
          {status && (
            <p role="status" className={`mt-4 rounded-xl px-4 py-3 text-sm font-medium ${status.type === "ok" ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300" : "bg-red-500/15 text-red-600 dark:text-red-300"}`}>
              {status.text}
            </p>
          )}
          <button type="submit" disabled={sending} className="btn-primary mt-6 disabled:opacity-60">
            {sending ? "Sending…" : "Send Message"}
          </button>
        </form>
      </div>
    </section>
  );
}
