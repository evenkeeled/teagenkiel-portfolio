import { experience, hero, type Experience } from "@/content/experience";

function Pane({ children, label, id }: { children: React.ReactNode; label: string; id?: string }) {
  return (
    <section
      id={id}
      aria-label={label}
      className="flex min-h-dvh snap-start items-center border-b border-white/10 px-6 pt-20 pb-12 md:px-12"
    >
      <div className="mx-auto w-full max-w-6xl">{children}</div>
    </section>
  );
}

function HeroPane() {
  return (
    <Pane label="Introduction">
      <h1 className="text-6xl leading-none font-bold tracking-tighter md:text-9xl">
        {hero.name}
      </h1>
      <p className="mt-8 text-2xl font-bold tracking-tight md:text-4xl">{hero.title}</p>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed md:text-xl">{hero.story}</p>
      <p className="mt-10 text-sm tracking-wide text-muted uppercase">
        {hero.facts.join(" · ")}
      </p>
      <p className="mt-16 text-sm text-muted" aria-hidden>
        ↓ Scroll
      </p>
    </Pane>
  );
}

function ExperiencePane({ job }: { job: Experience }) {
  return (
    <Pane label={job.company} id={job.company.toLowerCase().replace(/\s+/g, "-")}>
      <p className="text-sm tracking-wide text-muted uppercase">
        {job.dates} · {job.location}
      </p>
      <h2 className="mt-4 text-5xl leading-none font-bold tracking-tighter md:text-8xl">
        {job.company}
      </h2>
      <p className="mt-3 text-lg md:text-2xl">{job.role}</p>
      <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/80 md:text-xl">
        {job.thesis}
      </p>
      <dl className="mt-12 grid gap-8 border-t border-white/20 pt-8 sm:grid-cols-3">
        {job.metrics.map((m) => (
          <div key={m.label}>
            <dt className="sr-only">{m.label}</dt>
            <dd className="text-4xl font-bold tracking-tighter md:text-5xl">{m.figure}</dd>
            <dd className="mt-2 text-sm leading-snug text-muted">{m.label}</dd>
          </div>
        ))}
      </dl>
    </Pane>
  );
}

export default function Home() {
  return (
    <main className="h-dvh snap-y snap-mandatory overflow-y-auto">
      <HeroPane />
      {experience.map((job) => (
        <ExperiencePane key={job.company} job={job} />
      ))}
    </main>
  );
}
