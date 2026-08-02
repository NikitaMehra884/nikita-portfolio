import { useState } from "react";
import { motion } from "motion/react";
import { experience } from "@/data/profile";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";
import { Section, SectionHeading } from "./section";

export function Experience() {
  const [open, setOpen] = useState(0);

  return (
    <Section id="experience" labelledBy="experience-heading">
      <SectionHeading
        eyebrow="Experience"
        title={<span id="experience-heading">Where the work has actually happened</span>}
        lead="Internship delivery, national competitions, hackathon leadership and mentoring — each with the outcome attached."
      />

      <ol className="relative mt-12 space-y-4 border-l border-border pl-6 md:pl-9">
        {experience.map((item, index) => {
          const expanded = open === index;
          return (
            <Reveal as="li" key={item.role} className="relative">
              <span
                aria-hidden
                className={cn(
                  "absolute -left-[1.72rem] top-6 h-3 w-3 rounded-full border-2 border-background transition-colors duration-300 md:-left-[2.47rem]",
                  expanded ? "bg-primary shadow-glow" : "bg-border",
                )}
              />
              <button
                type="button"
                onClick={() => setOpen(expanded ? -1 : index)}
                aria-expanded={expanded}
                className={cn(
                  "w-full rounded-2xl border border-glass-border p-6 text-left transition-all duration-400",
                  expanded ? "glass-strong shadow-elegant" : "glass hover:-translate-y-0.5",
                )}
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <span className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-primary">
                    {item.kind}
                  </span>
                  <span className="font-display text-xs tabular-nums text-muted-foreground">
                    {item.period}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-lg font-semibold text-foreground md:text-xl">
                  {item.role}
                </h3>
                <p className="mt-1 text-sm font-medium text-primary">{item.org}</p>
                <p className="mt-0.5 text-sm text-muted-foreground">{item.meta}</p>

                <motion.div
                  initial={false}
                  animate={{ height: expanded ? "auto" : 0, opacity: expanded ? 1 : 0 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <ul className="mt-5 space-y-3">
                    {item.bullets.map((bullet) => (
                      <li
                        key={bullet.slice(0, 24)}
                        className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
                      >
                        <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {item.tech.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border border-glass-border bg-accent/50 px-2.5 py-1 text-xs text-foreground"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </motion.div>

                <span className="mt-4 inline-block text-xs font-medium uppercase tracking-[0.14em] text-primary">
                  {expanded ? "Hide details" : "View details"}
                </span>
              </button>
            </Reveal>
          );
        })}
      </ol>
    </Section>
  );
}
