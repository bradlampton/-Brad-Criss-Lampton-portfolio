"use client";
import { useState } from "react";
import { projects, skills } from "@/data/profile";

const filters = ["All", "Data", "Cloud", "Development"];

export default function Explorer() {
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState<string | null>(null);
  const shown = projects.filter((p) => filter === "All" || p.tags.includes(filter));

  return (
    <>
      <section id="skills" className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="mb-3 text-4xl font-bold">Core Skills</h2>
        <p className="mb-6 text-slate-400">Pick a category to filter skills and projects.</p>
        <div className="mb-6 flex flex-wrap gap-2">
          {filters.map((f) => (
            <button key={f} onClick={() => { setFilter(f); setActive(null); }} aria-pressed={filter === f}
              className={`rounded-full border px-4 py-2 transition ${filter === f ? "border-blue-500 bg-blue-600" : "border-slate-700 hover:bg-slate-800"}`}>
              {f}
            </button>
          ))}
        </div>
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {skills.map((s) => (
            <li key={s.name} className={`rounded-xl border border-slate-800 bg-slate-900 p-5 text-center font-medium transition ${filter !== "All" && s.group !== filter ? "opacity-30" : ""}`}>
              {s.name}
            </li>
          ))}
        </ul>
      </section>

      <section id="projects" className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="mb-8 text-4xl font-bold">Featured Projects</h2>
        <div className="grid items-start gap-6 md:grid-cols-3">
          {shown.map((p) => (
            <button key={p.title} onClick={() => setActive(active === p.title ? null : p.title)} aria-expanded={active === p.title}
              className="rounded-xl border border-slate-800 bg-slate-900 p-6 text-left transition hover:-translate-y-1 hover:border-blue-500">
              <span className="block text-xl font-bold">{p.title}</span>
              {active === p.title && <span className="mt-3 block text-slate-300">{p.description}</span>}
              <span className="mt-4 block text-sm text-blue-400">{active === p.title ? "Hide details" : "View details"} · {p.tags.join(", ")}</span>
            </button>
          ))}
        </div>
      </section>
    </>
  );
}
