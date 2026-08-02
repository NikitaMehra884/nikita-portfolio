import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, ExternalLink, Github, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { isPlaceholder, projects, type Project } from "@/data/profile";
import { cn } from "@/lib/utils";
import resumeAiShot from "@/assets/project-resume-ai.jpg";
import crimeShot from "@/assets/project-crime.jpg";
import multimodalShot from "@/assets/project-multimodal.jpg";
import { Reveal } from "./reveal";
import { Section, SectionHeading } from "./section";

const shots: Record<string, string> = {
  "ai-resume-ranking": resumeAiShot,
  "crime-reporting-system": crimeShot,
  "multimodal-price-regressor": multimodalShot,
};

const filters = ["All", "AI / ML", "Full Stack"] as const;

function CaseStudyBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">{title}</h4>
      <div className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{children}</div>
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const shot = shots[project.slug];

  return (
    <Dialog>
      <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-glass-border glass transition-all duration-500 hover:-translate-y-1.5 hover:shadow-elegant">
        <div className="relative aspect-16/10 overflow-hidden border-b border-glass-border">
          {shot ? (
            <img
              src={shot}
              alt={`${project.name} — abstract visualisation of the system`}
              width={1280}
              height={800}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : null}
          <div className="absolute inset-0 bg-linear-to-t from-card/85 via-card/10 to-transparent" />
          <span className="absolute left-4 top-4 rounded-full border border-glass-border glass-strong px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-foreground">
            {project.category}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <p className="font-display text-xs tabular-nums text-muted-foreground">{project.period}</p>
          <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-foreground">
            {project.name}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>

          <ul className="mt-5 flex flex-wrap gap-2">
            {project.stack.slice(0, 5).map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-glass-border bg-accent/50 px-2.5 py-1 text-xs text-foreground"
              >
                {tech}
              </li>
            ))}
          </ul>

          <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-glass-border pt-5">
            {project.impact.slice(0, 2).map((metric) => (
              <div key={metric.label}>
                <dt className="text-[0.7rem] uppercase tracking-[0.14em] text-muted-foreground">
                  {metric.label}
                </dt>
                <dd className="mt-1 font-display text-lg font-semibold text-foreground">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 flex flex-wrap items-center gap-2 pt-1">
            <DialogTrigger asChild>
              <button
                type="button"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-linear-to-r from-primary to-primary-glow px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-transform duration-300 hover:scale-[1.03]"
              >
                Case study
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </DialogTrigger>
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-glass-border px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
            >
              <Github className="h-4 w-4" />
              Code
            </a>
            {project.demo && !isPlaceholder(project.demo) ? (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-glass-border px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
              >
                <ExternalLink className="h-4 w-4" />
                Live
              </a>
            ) : null}
          </div>
        </div>
      </article>

      <DialogContent
        showCloseButton={false}
        className="max-h-[88vh] max-w-3xl overflow-y-auto border-glass-border glass-strong p-0"
      >
        <div className="relative aspect-16/9 overflow-hidden">
          {shot ? (
            <img
              src={shot}
              alt={`${project.name} — abstract visualisation of the system`}
              width={1280}
              height={800}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          ) : null}
          <div className="absolute inset-0 bg-linear-to-t from-card via-card/40 to-transparent" />
          <button
            type="button"
            onClick={() => document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }))}
            className="sr-only"
          >
            Close
          </button>
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
            <p className="font-display text-xs tabular-nums text-muted-foreground">
              {project.category} · {project.period}
            </p>
            <DialogTitle className="mt-2 font-display text-2xl font-semibold text-foreground md:text-3xl">
              {project.name}
            </DialogTitle>
          </div>
        </div>

        <div className="space-y-8 p-6 md:p-8">
          <DialogDescription className="text-base leading-relaxed text-muted-foreground">
            {project.summary}
          </DialogDescription>

          <dl className="grid grid-cols-2 gap-4 rounded-2xl border border-glass-border bg-accent/40 p-5 md:grid-cols-4">
            {project.impact.map((metric) => (
              <div key={metric.label}>
                <dt className="text-[0.7rem] uppercase tracking-[0.14em] text-muted-foreground">
                  {metric.label}
                </dt>
                <dd className="mt-1 font-display text-lg font-semibold text-foreground">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="grid gap-7 md:grid-cols-2">
            <CaseStudyBlock title="Problem">{project.problem}</CaseStudyBlock>
            <CaseStudyBlock title="Solution">{project.solution}</CaseStudyBlock>
          </div>

          <CaseStudyBlock title="Key features">
            <ul className="space-y-2">
              {project.features.map((feature) => (
                <li key={feature.slice(0, 20)} className="flex gap-2.5">
                  <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                  {feature}
                </li>
              ))}
            </ul>
          </CaseStudyBlock>

          <CaseStudyBlock title="Architecture">
            <ol className="space-y-2.5">
              {project.architecture.map((step, index) => (
                <li key={step.slice(0, 20)} className="flex gap-3">
                  <span className="font-display text-xs tabular-nums text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </CaseStudyBlock>

          <div className="grid gap-7 md:grid-cols-2">
            <CaseStudyBlock title="Challenges">{project.challenges}</CaseStudyBlock>
            <CaseStudyBlock title="What I learned">{project.learning}</CaseStudyBlock>
          </div>

          <CaseStudyBlock title="Tech stack">
            <ul className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-glass-border bg-accent/50 px-3 py-1.5 text-xs text-foreground"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </CaseStudyBlock>

          <div className="flex flex-wrap gap-3 border-t border-glass-border pt-6">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-linear-to-r from-primary to-primary-glow px-5 py-3 text-sm font-semibold text-primary-foreground"
            >
              <Github className="h-4 w-4" />
              View source
            </a>
            {project.demo && !isPlaceholder(project.demo) ? (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-glass-border px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-accent"
              >
                <ExternalLink className="h-4 w-4" />
                Live demo
              </a>
            ) : (
              <p className="inline-flex items-center rounded-full border border-dashed border-border px-5 py-3 text-xs text-muted-foreground">
                Live demo link and video walkthrough to be added
              </p>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");

  const visible = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.category === filter)),
    [filter],
  );

  return (
    <Section id="projects" labelledBy="projects-heading">
      <SectionHeading
        eyebrow="Projects"
        title={<span id="projects-heading">Three systems, built end to end and measured</span>}
        lead="Every project below has a problem it solves, an architecture behind it and numbers attached to the outcome. Open a case study for the full breakdown."
      />

      <Reveal className="mt-9 flex flex-wrap gap-2">
        {filters.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setFilter(option)}
            aria-pressed={filter === option}
            className={cn(
              "relative min-h-11 rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              filter === option
                ? "border-primary/40 text-primary-foreground"
                : "border-glass-border text-muted-foreground hover:text-foreground",
            )}
          >
            {filter === option && (
              <motion.span
                layoutId="project-filter"
                className="absolute inset-0 -z-10 rounded-full bg-linear-to-r from-primary to-primary-glow"
                transition={{ type: "spring", stiffness: 360, damping: 30 }}
              />
            )}
            {option}
          </button>
        ))}
      </Reveal>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {visible.map((project, index) => (
          <Reveal
            key={project.slug}
            delay={index * 0.06}
            className={cn(visible.length === 3 && index === 0 && "lg:col-span-2")}
          >
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>

      <span className="sr-only">
        <X aria-hidden />
      </span>
    </Section>
  );
}
