import { Download } from "lucide-react";
import { profile } from "@/lib/portfolio";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20">
      <h2 className="section-title">About Me</h2>
      <div className="mt-6 grid gap-8 md:grid-cols-2">
        <div className="glass rounded-3xl p-8">
          <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-300">{profile.shortBio}</p>
          <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-300">
            My interests are {profile.interests.join(", ")}. {profile.goals}
          </p>
          <a href="/api/resume" className="btn-primary mt-8">
            <Download size={18} /> Download Resume
          </a>
        </div>
        <div className="glass rounded-3xl p-8">
          <h3 className="text-xl font-bold">Education &amp; Background</h3>
          <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-300">
            Education details have not been added yet. Add your real degree, institution and dates in{" "}
            <code>src/lib/portfolio.ts</code> (the timeline section) — do not invent them.
          </p>
          <h3 className="mt-6 text-xl font-bold">Career Goals</h3>
          <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-300">{profile.goals}</p>
          <p className="mt-6 text-sm text-slate-500 dark:text-slate-400">Based in {profile.location}.</p>
        </div>
      </div>
    </section>
  );
}
