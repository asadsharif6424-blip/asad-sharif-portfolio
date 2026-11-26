import { timeline } from "@/lib/portfolio";

export default function Timeline() {
  return (
    <section id="journey" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20">
      <h2 className="section-title">Experience &amp; Education</h2>
      <p className="mt-3 text-slate-600 dark:text-slate-300">
        Honest placeholders — nothing here is invented. Fill in real entries in <code>src/lib/portfolio.ts</code>.
      </p>
      <ol className="mt-8 space-y-6 border-l-2 border-cyan-500/40 pl-6">
        {timeline.map((entry) => (
          <li key={entry.title} className="glass relative rounded-3xl p-6">
            <span aria-hidden className="absolute -left-[33px] top-6 h-4 w-4 rounded-full bg-cyan-400 ring-4 ring-cyan-400/20" />
            <p className="text-sm font-semibold text-cyan-600 dark:text-cyan-300">{entry.period}</p>
            <h3 className="mt-1 text-xl font-bold">{entry.title}</h3>
            <p className="mt-2 leading-relaxed text-slate-600 dark:text-slate-300">{entry.detail}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
