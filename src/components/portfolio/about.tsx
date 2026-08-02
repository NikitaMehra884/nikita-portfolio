import { Compass, Heart, Lightbulb, Quote } from "lucide-react";
import { about } from "@/data/profile";
import { Reveal, RevealGroup, RevealItem } from "./reveal";
import { Section, SectionHeading } from "./section";

export function About() {
  return (
    <Section id="about" labelledBy="about-heading">
      <SectionHeading
        eyebrow="About"
        title={
          <span id="about-heading">
            I build the model, the API and the interface — then measure whether it got better.
          </span>
        }
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-[1.35fr_1fr]">
        <Reveal className="rounded-3xl border border-glass-border glass grain p-7 md:p-9">
          <div className="space-y-5">
            {about.summary.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="text-base leading-relaxed text-muted-foreground">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-glass-border bg-accent/50 p-5">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              <Compass className="h-4 w-4 text-primary" />
              Career objective
            </p>
            <p className="mt-2.5 text-base leading-relaxed text-foreground">{about.objective}</p>
          </div>
        </Reveal>

        <div className="space-y-6">
          <Reveal className="rounded-3xl border border-glass-border glass p-7">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              <Heart className="h-4 w-4 text-primary" />
              Interests & passions
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {about.interests.map((interest) => (
                <li
                  key={interest}
                  className="rounded-full border border-glass-border bg-accent/40 px-3 py-1.5 text-sm text-foreground transition-colors duration-300 hover:border-primary/50 hover:bg-accent"
                >
                  {interest}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="rounded-3xl border border-glass-border glass p-7">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              <Lightbulb className="h-4 w-4 text-primary" />
              Fun facts
            </p>
            <ul className="mt-4 space-y-3.5">
              {about.funFacts.map((fact) => (
                <li key={fact.slice(0, 20)} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                  <Quote className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary/70" />
                  {fact}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>

      <RevealGroup className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {about.strengths.map((strength) => (
          <RevealItem
            key={strength.title}
            className="group relative overflow-hidden rounded-2xl border border-glass-border glass p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-elegant"
          >
            <span
              aria-hidden
              className="absolute -right-16 -top-16 h-32 w-32 rounded-full bg-primary/20 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
            />
            <h3 className="font-display text-lg font-semibold text-foreground">{strength.title}</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{strength.body}</p>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
