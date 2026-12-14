import { ArrowUpRight, Award, MapPin } from "lucide-react";
import { BlurFade } from "@/components/blur-fade";
import { Nav } from "@/components/nav";
import { icons, type IconName } from "@/components/icons";
import { education, experience, projects, research, site } from "@/data/site";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const STEP = 0.05;

function SectionLabel({ index, children }: { index: string; children: React.ReactNode }) {
  return (
    <h2 className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted">
      <span className="text-accent">{index}</span>
      {children}
      <span className="h-px flex-1 bg-gradient-to-r from-line to-transparent" />
    </h2>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-md border border-accent/20 bg-accent/10 px-2 py-0.5 font-mono text-xs text-accent-soft">
      {children}
    </span>
  );
}

// Decorative: the name is always next to it, so the alt text is empty.
function Logo({ src }: { src?: string }) {
  if (!src) return null;
  return (
    <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-line bg-white/[0.04]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`${base}${src}`} alt="" className="size-6 object-contain" />
    </span>
  );
}

// The inside of a job, school or research card.
function EntryBody({
  name,
  logo,
  title,
  period,
  badge,
  points,
  links = [],
  tags = [],
}: {
  name: string;
  logo?: string;
  title: string;
  period: string;
  badge?: string;
  points: string[];
  links?: { label: string; href: string }[];
  tags?: string[];
}) {
  return (
    <>
      <div className="flex items-center gap-3">
        <Logo src={logo} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="flex flex-wrap items-center gap-x-2 gap-y-1 font-medium">
              {name}
              {badge && (
                <span className="rounded bg-accent/10 px-1.5 py-0.5 font-mono text-xs text-accent-soft">
                  {badge}
                </span>
              )}
            </h3>
            {period && <span className="font-mono text-xs text-faint">{period}</span>}
          </div>
          <p className="mt-0.5 text-sm text-accent-soft/80">{title}</p>
        </div>
      </div>
      {points.length > 0 && <ul className="mt-3 space-y-1.5 text-[0.9375rem] leading-relaxed text-muted">
        {points.map((p) => (
          <li key={p} className="flex gap-2">
            <span className="mt-2 size-1 shrink-0 rounded-full bg-faint" />
            {p}
          </li>
        ))}
      </ul>}
      {links.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm">
          {links.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-accent-soft underline-offset-4 hover:underline"
            >
              {label} <ArrowUpRight className="size-3.5" />
            </a>
          ))}
        </div>
      )}
      {tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {tags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
      )}
    </>
  );
}

function Socials() {
  return (
    <div className="flex flex-wrap gap-2">
      {site.socials.map(({ label, href, icon }) => {
        const Icon = icons[icon as IconName];
        return (
          <a
            key={label}
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel="noreferrer"
            className="flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-3.5 py-1.5 text-sm text-muted transition hover:border-accent/40 hover:text-fg"
          >
            <Icon className="size-4" />
            {label}
          </a>
        );
      })}
    </div>
  );
}

// Sections show up only when they have content, and are numbered in order.
const sections = [
  experience.length > 0 && "experience",
  education.length > 0 && "education",
  research.length > 0 && "research",
  site.skills.length > 0 && "skills",
  projects.length > 0 && "projects",
  "contact",
].filter(Boolean) as string[];
const num = (id: string) => String(sections.indexOf(id) + 1).padStart(2, "0");

export default function Home() {
  return (
    <>
      <Nav sections={sections} />
      <main className="mx-auto max-w-2xl px-5 lg:max-w-4xl pt-32 pb-24 sm:px-6">
        {/* About */}
        <section id="about">
          <div className="flex flex-col-reverse items-start gap-6 sm:flex-row sm:items-center sm:justify-between lg:gap-12">
            <div className="space-y-3">
              <BlurFade>
                <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">{site.name}</h1>
              </BlurFade>
              <BlurFade delay={STEP}>
                <p className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/10 px-3 py-1 font-mono text-xs text-accent-soft">
                  <span className="size-1.5 animate-pulse rounded-full bg-accent" />
                  {site.role}
                </p>
              </BlurFade>
              <BlurFade delay={STEP * 2}>
                <div className="max-w-md space-y-3 text-lg leading-relaxed text-muted lg:max-w-xl lg:text-xl lg:leading-relaxed">
                  {site.intro.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </BlurFade>
              {site.location && (
                <BlurFade delay={STEP * 3}>
                  <p className="flex items-center gap-1.5 text-sm text-faint">
                    <MapPin className="size-3.5" /> {site.location}
                  </p>
                </BlurFade>
              )}
            </div>
            <BlurFade delay={STEP * 2} className="shrink-0">
              <div className="relative">
                <div className="absolute -inset-1 rounded-full bg-accent opacity-40 blur-lg" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${base}${site.avatar}`}
                  alt={site.name}
                  className="relative size-32 rounded-full object-cover ring-3 ring-accent sm:size-50 lg:size-60"
                />
              </div>
            </BlurFade>
          </div>

          <BlurFade delay={STEP * 4} className="mt-8">
            <Socials />
          </BlurFade>
        </section>

        {/* Experience */}
        {experience.length > 0 && <section id="experience" className="mt-24">
          <BlurFade>
            <SectionLabel index={num("experience")}>Experience</SectionLabel>
          </BlurFade>
          <ol className="relative space-y-3 border-l border-line pl-6">
            {experience.map((job, i) => (
              <BlurFade key={`${job.company}-${i}`} delay={i * STEP}>
                <li className="card p-5">
                  <span className="absolute top-6 -left-[1.8125rem] size-2.5 rounded-full border-2 border-bg bg-accent ring-4 ring-accent/15" />
                  <EntryBody {...job} name={job.company} />
                </li>
              </BlurFade>
            ))}
          </ol>
        </section>}

        {/* Education */}
        {education.length > 0 && <section id="education" className="mt-24">
          <BlurFade>
            <SectionLabel index={num("education")}>Education</SectionLabel>
          </BlurFade>
          <div className="space-y-3">
            {education.map((ed, i) => (
              <BlurFade key={`${ed.school}-${i}`} delay={i * STEP}>
                <div className="card p-5">
                  <EntryBody {...ed} name={ed.school} title={ed.degree} />
                </div>
              </BlurFade>
            ))}
          </div>
        </section>}

        {/* Research */}
        {research.length > 0 && <section id="research" className="mt-24">
          <BlurFade>
            <SectionLabel index={num("research")}>Research</SectionLabel>
          </BlurFade>
          <div className="space-y-3">
            {research.map((r, i) => (
              <BlurFade key={`${r.company}-${i}`} delay={i * STEP}>
                <div className="card p-5">
                  <EntryBody {...r} name={r.company} />
                </div>
              </BlurFade>
            ))}
          </div>
        </section>}

        {/* Skills */}
        {site.skills.length > 0 && <section id="skills" className="mt-24">
          <BlurFade>
            <SectionLabel index={num("skills")}>Skills</SectionLabel>
          </BlurFade>
          <div className="space-y-6">
            {site.skills.map(({ group, items }, i) => (
              <BlurFade key={group} delay={i * STEP}>
                <h3 className="mb-3 text-sm font-medium">{group}</h3>
                <ul className="flex flex-wrap gap-2">
                  {items.map((s) => (
                    <li
                      key={s}
                      className="rounded-lg border border-line bg-white/[0.03] px-3 py-1.5 text-sm text-muted"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </BlurFade>
            ))}
          </div>
        </section>}

        {/* Projects */}
        {projects.length > 0 && <section id="projects" className="mt-24">
          <BlurFade>
            <SectionLabel index={num("projects")}>Projects</SectionLabel>
          </BlurFade>
          <div className="grid gap-3 sm:grid-cols-2">
            {projects.map((p, i) => {
              const Wrapper = p.href ? "a" : "div";
              return (
                <BlurFade key={p.title} delay={i * STEP} className="h-full">
                  <Wrapper
                    {...(p.href ? { href: p.href, target: "_blank", rel: "noreferrer" } : {})}
                    className="card group flex h-full flex-col p-5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-medium">
                        {p.emoji && <span aria-hidden className="mr-2">{p.emoji}</span>}
                        {p.title}
                      </h3>
                      {p.href && (
                        <ArrowUpRight className="size-4 shrink-0 text-faint transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                      )}
                    </div>
                    {p.highlight && (
                      <p className="mt-2 inline-flex w-fit items-center gap-1 rounded-full bg-accent/10 px-2 py-0.5 text-xs text-accent-soft">
                        <Award className="size-3" /> {p.highlight}
                      </p>
                    )}
                    <p className="mt-2 flex-1 text-[0.9375rem] leading-relaxed text-muted">{p.description}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {p.tags.map((t) => (
                        <Tag key={t}>{t}</Tag>
                      ))}
                    </div>
                  </Wrapper>
                </BlurFade>
              );
            })}
          </div>
        </section>}

        {/* Contact */}
        <section id="contact" className="mt-24">
          <BlurFade>
            <SectionLabel index={num("contact")}>Contact</SectionLabel>
          </BlurFade>
          <BlurFade delay={STEP}>
            <div className="card overflow-hidden p-8 text-center">
              <div className="pointer-events-none absolute inset-x-0 -top-24 mx-auto h-48 w-2/3 rounded-full bg-accent/20 blur-3xl" />
              <h3 className="relative text-2xl font-semibold tracking-tight">Let&apos;s connect!</h3>
              <p className="relative mx-auto mt-2 max-w-sm text-sm text-muted">
                {site.contact}
              </p>
              <div className="relative mt-6 flex flex-wrap justify-center gap-2">
                <a
                  href={`mailto:${site.email}`}
                  className="rounded-full bg-accent px-5 py-2 text-sm font-medium text-white transition hover:brightness-110"
                >
                  Say hello
                </a>
                <a
                  href={site.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-line px-5 py-2 text-sm text-muted transition hover:border-accent/40 hover:text-fg"
                >
                  View resume
                </a>
              </div>
            </div>
          </BlurFade>
        </section>

        <footer className="mt-16 flex items-center justify-between font-mono text-xs text-faint">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <span>Built with Next.js</span>
        </footer>
      </main>
    </>
  );
}
