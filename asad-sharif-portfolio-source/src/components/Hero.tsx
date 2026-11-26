import { ArrowDown, Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import { profile } from "@/lib/portfolio";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-4 pb-20 pt-32 md:pt-40">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute right-0 top-1/3 h-80 w-80 rounded-full bg-violet-500/20 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(148,163,184,0.25)_1px,transparent_0)] [background-size:32px_32px]" />
      </div>
      <div className="relative mx-auto grid max-w-6xl gap-12 md:grid-cols-[1.4fr_1fr] md:items-center">
        <div>
          <p className="text-lg text-cyan-500 dark:text-cyan-300">Hi, I&rsquo;m {profile.name}.</p>
          <h1 className="mt-3 text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
            AI/ML Developer <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">| Deep Learning Enthusiast</span> | Full-Stack Developer
          </h1>
          <p className="mt-5 max-w-xl text-lg text-slate-600 dark:text-slate-300">{profile.shortBio}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#projects" className="btn-primary">View My Projects</a>
            <a href="#contact" className="btn-secondary">Contact Me</a>
          </div>
          <div className="mt-8 flex items-center gap-4">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="rounded-full border border-slate-300 p-3 transition hover:border-cyan-400 hover:text-cyan-500 dark:border-white/20"><Github size={20} /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="rounded-full border border-slate-300 p-3 transition hover:border-cyan-400 hover:text-cyan-500 dark:border-white/20"><Linkedin size={20} /></a>
            <a href={`mailto:${profile.email}`} aria-label="Email" className="rounded-full border border-slate-300 p-3 transition hover:border-cyan-400 hover:text-cyan-500 dark:border-white/20"><Mail size={20} /></a>
            <a href={profile.whatsappLink} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="rounded-full border border-slate-300 p-3 transition hover:border-cyan-400 hover:text-cyan-500 dark:border-white/20"><MessageCircle size={20} /></a>
          </div>
        </div>
        <div className="glass animate-floaty mx-auto flex aspect-square w-full max-w-sm flex-col items-center justify-center rounded-3xl p-8 text-center">
          <div className="flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-violet-500 text-4xl font-bold text-white" aria-label="Profile photo placeholder">AS</div>
          <p className="mt-5 text-xl font-bold">{profile.name}</p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">AI/ML Developer</p>
          <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
            Profile photo placeholder — replace the initials block in <code>src/components/Hero.tsx</code> with your photo.
          </p>
        </div>
      </div>
      <div className="relative mt-16 flex justify-center">
        <a href="#about" aria-label="Scroll to About" className="flex flex-col items-center gap-1 text-sm text-slate-500 dark:text-slate-400">
          Scroll <ArrowDown size={18} className="animate-bounce" />
        </a>
      </div>
    </section>
  );
}
