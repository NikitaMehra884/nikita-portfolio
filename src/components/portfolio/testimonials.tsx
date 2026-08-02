import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "@/data/profile";
import { Reveal } from "./reveal";
import { Section, SectionHeading } from "./section";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const active = testimonials[index]!;

  const go = (delta: number) =>
    setIndex((prev) => (prev + delta + testimonials.length) % testimonials.length);

  return (
    <Section id="testimonials" labelledBy="testimonials-heading">
      <SectionHeading
        eyebrow="Testimonials"
        title={<span id="testimonials-heading">What faculty, mentors and teammates say</span>}
        lead="Placeholder quotes below — replace each one with the real recommendation once collected."
      />

      <Reveal className="mt-11">
        <div className="relative overflow-hidden rounded-3xl border border-glass-border glass grain p-8 md:p-12">
          <Quote aria-hidden className="h-8 w-8 text-primary/50" />

          <AnimatePresence mode="wait">
            <motion.blockquote
              key={index}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6"
            >
              <p className="font-display text-lg leading-relaxed text-foreground md:text-2xl md:leading-[1.5]">
                {active.quote}
              </p>
              <footer className="mt-7">
                <p className="font-display text-base font-semibold text-foreground">{active.name}</p>
                <p className="mt-0.5 text-sm text-muted-foreground">{active.role}</p>
              </footer>
            </motion.blockquote>
          </AnimatePresence>

          <div className="mt-9 flex items-center justify-between gap-4 border-t border-glass-border pt-6">
            <ul className="flex items-center gap-2">
              {testimonials.map((item, itemIndex) => (
                <li key={item.name}>
                  <button
                    type="button"
                    onClick={() => setIndex(itemIndex)}
                    aria-label={`Show testimonial ${itemIndex + 1}: ${item.name}`}
                    aria-current={itemIndex === index}
                    className={
                      itemIndex === index
                        ? "h-1.5 w-8 rounded-full bg-primary transition-all duration-300"
                        : "h-1.5 w-3 rounded-full bg-border transition-all duration-300 hover:bg-muted-foreground"
                    }
                  />
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-glass-border text-foreground transition-colors hover:bg-accent"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-glass-border text-foreground transition-colors hover:bg-accent"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
