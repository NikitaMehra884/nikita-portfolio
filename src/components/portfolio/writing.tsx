import { ArrowUpRight, Clock } from "lucide-react";
import { blogPosts } from "@/data/profile";
import { RevealGroup, RevealItem } from "./reveal";
import { Section, SectionHeading } from "./section";

export function Writing() {
  return (
    <Section id="writing" labelledBy="writing-heading">
      <SectionHeading
        eyebrow="Writing"
        title={<span id="writing-heading">Notes on AI, engineering and the student-to-engineer path</span>}
        lead="Drafts in progress — each links out to the publication once it goes live."
      />

      <RevealGroup className="mt-11 grid gap-5 md:grid-cols-3">
        {blogPosts.map((post) => (
          <RevealItem key={post.title}>
            <a
              href={post.url}
              target="_blank"
              rel="noreferrer noopener"
              className="group flex h-full flex-col rounded-3xl border border-glass-border glass p-6 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-elegant"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-primary">
                  {post.tag}
                </span>
                <span className="font-display text-xs text-muted-foreground">{post.date}</span>
              </div>

              <h3 className="mt-5 font-display text-lg font-semibold leading-snug text-foreground transition-colors duration-300 group-hover:text-primary">
                {post.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>

              <div className="mt-auto flex items-center justify-between pt-6">
                <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Clock className="h-3.5 w-3.5" />
                  {post.readingTime}
                </span>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
              </div>
            </a>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
