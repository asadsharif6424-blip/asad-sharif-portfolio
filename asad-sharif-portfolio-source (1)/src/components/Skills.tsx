import { skillCategories } from "@/lib/portfolio";

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20">
      <h2 className="section-title">Technical Skills</h2>
      <p className="mt-3 text-slate-600 dark:text-slate-300">
        Skills are listed by category. No proficiency levels are shown — none were provided.
        Edit them in <code>src/lib/portfolio.ts</code>.
      </p>
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((cat) => (
          <article key={cat.title} className="glass rounded-3xl p-6 transition hover:border-cyan-400/60">
            <h3 className="text-lg font-bold text-cyan-600 dark:text-cyan-300">{cat.title}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {cat.skills.map((skill) => (
                <span key={skill} className="rounded-full bg-slate-100 px-3 py-1.5 text-sm font-medium dark:bg-white/10">
                  {skill}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
