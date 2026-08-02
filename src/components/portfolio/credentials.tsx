import { Award, BadgeCheck, ExternalLink, GraduationCap, Trophy } from "lucide-react";
import { achievements, certifications, education, isPlaceholder } from "@/data/profile";
import { Reveal, RevealGroup, RevealItem } from "./reveal";
import { Section, SectionHeading } from "./section";

export function Credentials() {
  return (
    <Section id="credentials" labelledBy="credentials-heading">
      <SectionHeading
        eyebrow="Credentials"
        title={<span id="credentials-heading">Certifications, achievements and academics</span>}
        lead="What I have been recognised for, verified where a credential exists."
      />

      {/* Certifications */}
      <RevealGroup className="mt-11 grid gap-5 md:grid-cols-3">
        {certifications.map((cert) => (
          <RevealItem
            key={cert.name}
            className="group flex h-full flex-col rounded-3xl border border-glass-border glass p-6 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-elegant"
          >
            <div className="flex items-start justify-between gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-linear-to-br from-primary/25 to-primary-glow/15 text-primary">
                <BadgeCheck className="h-5 w-5" />
              </span>
              <span className="font-display text-xs tabular-nums text-muted-foreground">
                {cert.period}
              </span>
            </div>

            <h3 className="mt-5 font-display text-lg font-semibold leading-snug text-foreground">
              {cert.name}
            </h3>
            <p className="mt-1 text-sm font-medium text-primary">{cert.provider}</p>

            <ul className="mt-5 flex flex-wrap gap-2">
              {cert.skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-glass-border bg-accent/50 px-2.5 py-1 text-xs text-foreground"
                >
                  {skill}
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-6">
              {isPlaceholder(cert.url) ? (
                <p className="text-xs text-muted-foreground">Credential link to be added</p>
              ) : (
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                >
                  Verify credential
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </RevealItem>
        ))}
      </RevealGroup>

      {/* Achievements */}
      <Reveal className="mt-16 flex items-center gap-2.5">
        <Trophy className="h-5 w-5 text-primary" />
        <h3 className="font-display text-xl font-semibold text-foreground">Achievements</h3>
      </Reveal>

      <RevealGroup className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {achievements.map((item) => (
          <RevealItem
            key={item.title}
            className="group relative overflow-hidden rounded-2xl border border-glass-border glass p-6 transition-all duration-500 hover:-translate-y-1"
          >
            <span
              aria-hidden
              className="absolute -right-14 -top-14 h-28 w-28 rounded-full bg-primary-glow/25 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
            />
            <div className="flex items-center gap-2">
              <Award className="h-4 w-4 text-primary" />
              <span className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                {item.tag}
              </span>
            </div>
            <h4 className="mt-3.5 font-display text-base font-semibold text-foreground">
              {item.title}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
          </RevealItem>
        ))}
      </RevealGroup>

      {/* Education */}
      <Reveal className="mt-16 flex items-center gap-2.5">
        <GraduationCap className="h-5 w-5 text-primary" />
        <h3 className="font-display text-xl font-semibold text-foreground">Education</h3>
      </Reveal>

      {education.map((school) => (
        <Reveal key={school.school} className="mt-6">
          <article className="rounded-3xl border border-glass-border glass grain p-7 md:p-9">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h4 className="font-display text-xl font-semibold text-foreground">
                  {school.school}
                </h4>
                <p className="mt-1 text-sm text-muted-foreground">{school.place}</p>
                <p className="mt-3 text-base font-medium text-foreground">{school.degree}</p>
              </div>
              <div className="text-right">
                <p className="font-display text-3xl font-semibold text-gradient">{school.score}</p>
                <p className="mt-1 font-display text-xs tabular-nums text-muted-foreground">
                  {school.period}
                </p>
              </div>
            </div>

            <ul className="mt-7 space-y-3 border-t border-glass-border pt-6">
              {school.highlights.map((highlight) => (
                <li
                  key={highlight.slice(0, 20)}
                  className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
                >
                  <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                  {highlight}
                </li>
              ))}
            </ul>

            <div className="mt-7">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                Relevant coursework
              </p>
              <ul className="mt-3.5 flex flex-wrap gap-2">
                {school.coursework.map((course) => (
                  <li
                    key={course}
                    className="rounded-full border border-glass-border bg-accent/40 px-3 py-1.5 text-xs text-foreground transition-colors duration-300 hover:border-primary/50"
                  >
                    {course}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </Reveal>
      ))}
    </Section>
  );
}
