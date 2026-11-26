"use client";

import { useState } from "react";
import { ExternalLink, Github, X } from "lucide-react";
import { projects, profile, type Project } from "@/lib/portfolio";

const FILTERS = ["All", "Artificial Intelligence", "Machine Learning", "Deep Learning", "Computer Vision", "Web Development"];

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<Project | null>(null);

  const visible = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20">
      <h2 className="section-title">Projects</h2>
      <p className="mt-3 text-slate-600 dark:text-slate-300">
        Sample projects — each card is clearly labelled as a sample. Replace them with your real
        projects in <code>src/lib/portfolio.ts</code>.
      </p>

      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              filter === f
                ? "bg-cyan-500 text-slate-950"
                : "border border-slate-300 hover:border-cyan-400 dark:border-white/20"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="mt-8 text-slate-500">No projects in this category yet.</p>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => (
            <article key={p.id} className="glass flex flex-col rounded-3xl p-6 transition hover:border-cyan-400/60">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-cyan-500/15 px-3 py-1 text-xs font-semibold text-cyan-600 dark:text-cyan-300">{p.category}</span>
                {p.sample && <span className="rounded-full bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-600 dark:text-amber-300">Sample</span>}
              </div>
              <h3 className="mt-4 text-lg font-bold leading-snug">{p.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{p.description}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.technologies.map((t) => (
                  <span key={t} className="rounded-full bg-slate-100 px-2.5 py-1 text-xs dark:bg-white/10">{t}</span>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                <button onClick={() => setSelected(p)} className="btn-primary px-4 py-2 text-sm">View Details</button>
                <a href={profile.github} target="_blank" rel="noreferrer" className="btn-secondary px-4 py-2 text-sm">
                  <Github size={16} /> GitHub
                </a>
              </div>
            </article>
          ))}
        </div>
      )}

      {selected && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4 sm:items-center" role="dialog" aria-modal="true" aria-label={`${selected.title} details`} onClick={() => setSelected(null)}>
          <div className="glass max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 dark:bg-panel sm:p-8" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="rounded-full bg-cyan-500/15 px-3 py-1 text-xs font-semibold text-cyan-600 dark:text-cyan-300">{selected.category}</span>
                {selected.sample && <span className="ml-2 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-600 dark:text-amber-300">Sample project</span>}
                <h3 className="mt-3 text-2xl font-bold">{selected.title}</h3>
              </div>
              <button onClick={() => setSelected(null)} aria-label="Close details" className="rounded-full border border-slate-300 p-2 dark:border-white/20"><X size={18} /></button>
            </div>
            <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-300">{selected.description}</p>
            <h4 className="mt-6 font-bold">Features</h4>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-600 dark:text-slate-300">
              {selected.features.map((f) => <li key={f}>{f}</li>)}
            </ul>
            <h4 className="mt-6 font-bold">Technologies</h4>
            <div className="mt-2 flex flex-wrap gap-2">
              {selected.technologies.map((t) => (
                <span key={t} className="rounded-full bg-slate-100 px-3 py-1 text-sm dark:bg-white/10">{t}</span>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={profile.github} target="_blank" rel="noreferrer" className="btn-secondary px-4 py-2 text-sm">
                <Github size={16} /> GitHub Profile <ExternalLink size={14} />
              </a>
              <button onClick={() => setSelected(null)} className="btn-primary px-4 py-2 text-sm">Close</button>
            </div>
            <p className="mt-4 text-xs text-slate-500">No live demo link is shown for sample projects — add a real demo URL in src/lib/portfolio.ts when you have one.</p>
          </div>
        </div>
      )}
    </section>
  );
}
