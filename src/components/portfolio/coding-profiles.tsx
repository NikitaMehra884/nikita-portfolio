import { ArrowUpRight } from "lucide-react";
import { codingProfiles, socials } from "@/data/profile";
import { BrandIcon } from "./brand-icon";
import { RevealGroup, RevealItem } from "./reveal";
import { Section, SectionHeading } from "./section";

export function CodingProfiles() {
  return (
    <Section id="profiles" labelledBy="profiles-heading">
      <SectionHeading
        eyebrow="Coding profiles"
        title={<span id="profiles-heading">Where the daily practice happens</span>}
        lead="Algorithms are a habit, not a sprint. Live stats will populate once the handles below are set to Nikita's real accounts."
      />

      <RevealGroup className="mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {codingProfiles.map((profileItem) => {
          const social = socials.find((item) => item.key === profileItem.key);
          if (!social) return null;

          return (
            <RevealItem key={profileItem.key}>
              <a
                href={social.url}
                target="_blank"
                rel="noreferrer noopener"
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-glass-border glass p-6 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-elegant"
              >
                <span
                  aria-hidden
                  className="absolute -right-12 -top-12 h-28 w-28 rounded-full bg-primary/25 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                />

                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-glass-border bg-accent/50 text-foreground transition-colors duration-300 group-hover:text-primary">
                    <BrandIcon name={profileItem.key} className="h-5 w-5" />
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                </div>

                <h3 className="mt-5 font-display text-lg font-semibold text-foreground">
                  {profileItem.name}
                </h3>
                <p className="mt-0.5 text-sm text-muted-foreground">{social.handle}</p>

                <p className="mt-5 font-display text-2xl font-semibold text-gradient">
                  {profileItem.metric}
                </p>
                <p className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
                  {profileItem.metricLabel}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {profileItem.badges.map((badge) => (
                    <li
                      key={badge}
                      className="rounded-full border border-glass-border bg-accent/50 px-2.5 py-1 text-xs text-foreground"
                    >
                      {badge}
                    </li>
                  ))}
                </ul>
              </a>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </Section>
  );
}
