"use client";

import { useEffect, useState } from "react";
import { FileText } from "lucide-react";
import { site } from "@/data/site";

const allLinks = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "research", label: "Research" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export function Nav({ sections }: { sections: string[] }) {
  const links = allLinks.filter((l) => l.id === "about" || sections.includes(l.id));
  const [active, setActive] = useState("about");

  // Highlight whichever section is currently on screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    links.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sections.join()]);

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <nav className="flex items-center gap-1 rounded-full border border-line bg-surface/70 p-1.5 shadow-lg shadow-black/40 backdrop-blur-md">
        <a
          href="#about"
          className="mr-1 grid size-8 place-items-center rounded-full bg-accent/15 font-mono text-xs font-semibold text-accent-soft"
          aria-label="Back to top"
        >
          {site.initials}
        </a>
        {links.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            className={`hidden rounded-full px-3 py-1.5 text-sm transition-colors md:block ${
              active === id ? "bg-white/[0.07] text-fg" : "text-muted hover:text-fg"
            }`}
          >
            {label}
          </a>
        ))}
        <a
          href={site.resume}
          target="_blank"
          rel="noreferrer"
          className="ml-1 flex items-center gap-1.5 rounded-full bg-accent px-3.5 py-1.5 text-sm font-medium text-white transition hover:brightness-110"
        >
          <FileText className="size-3.5" />
          Resume
        </a>
      </nav>
    </header>
  );
}
