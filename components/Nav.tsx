"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const items = ["About", "Skills", "Projects", "Career", "Contact"];

export default function Nav({ name }: { name: string }) {
  const [open, setOpen] = useState(false);
  return (
    <nav className="sticky top-0 z-10 border-b border-slate-800 bg-slate-950/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-6 py-4">
        <a href="#top" className="font-bold">{name}</a>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
        <ul className={`${open ? "flex" : "hidden"} w-full flex-col gap-3 pt-4 md:flex md:w-auto md:flex-row md:gap-6 md:pt-0`}>
          {items.map((i) => (
            <li key={i}>
              <a href={`#${i.toLowerCase()}`} onClick={() => setOpen(false)} className="text-slate-300 hover:text-white">{i}</a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
