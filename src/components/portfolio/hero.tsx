import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowDownToLine, ArrowUpRight, MapPin, Sparkles } from "lucide-react";
import portrait from "@/assets/portrait.jpg";
import { heroSocialKeys, profile, socials, stats } from "@/data/profile";
import { BrandIcon } from "./brand-icon";
import { ParticleField } from "./background";

/** Types, pauses, deletes, moves to the next role. */
function TypingRoles({ roles }: { roles: readonly string[] }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setText(roles[0] ?? "");
      return;
    }

    const current = roles[index % roles.length] ?? "";
    const complete = text === current;
    const empty = text === "";

    let delay = deleting ? 40 : 75;
    if (complete && !deleting) delay = 1700;
    if (empty && deleting) delay = 250;

    const timer = window.setTimeout(() => {
      if (!deleting && complete) {
        setDeleting(true);
      } else if (deleting && empty) {
        setDeleting(false);
        setIndex((i) => (i + 1) % roles.length);
      } else {
        setText(deleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [text, deleting, index, roles]);

  return (
    <span className="text-primary">
      <span aria-live="polite">{text}</span>
      <span aria-hidden className="ml-0.5 inline-block w-[3px] translate-y-[2px] self-stretch bg-primary animate-caret">
        &nbsp;
      </span>
    </span>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden pt-32 pb-16 md:pt-40 md:pb-24">
      <ParticleField className="absolute inset-0 -z-10 h-full w-full opacity-70" />

      <div className="section-shell">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 rounded-full border border-glass-border glass px-3.5 py-1.5 text-xs font-medium text-muted-foreground"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              {profile.status}
            </motion.p>

            <h1 className="mt-6 font-display text-[2.6rem] font-semibold leading-[1.02] tracking-tight text-foreground sm:text-6xl lg:text-[4.25rem]">
              {[profile.firstName, profile.lastName].map((word, wordIndex) => (
                <span key={word} className="mr-[0.28em] inline-block overflow-hidden">
                  <motion.span
                    className="inline-block"
                    initial={{ y: "110%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.85,
                      delay: 0.25 + wordIndex * 0.12,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    {wordIndex === 1 ? <span className="text-gradient">{word}</span> : word}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-4 font-display text-xl font-medium text-foreground/90 sm:text-2xl"
            >
              <TypingRoles roles={profile.roles} />
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg"
            >
              {profile.pitch}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.72 }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <a
                href={profile.resumeUrl}
                download="Nikita_Mehra_Resume.pdf"
                target="_blank"
                rel="noreferrer noopener"
                className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-linear-to-r from-primary to-primary-glow px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-elegant transition-transform duration-300 hover:scale-[1.03] active:scale-[0.99]"
              >
                <ArrowDownToLine className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                Download résumé
              </a>
              <a
                href="#contact"
                className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-glass-border glass px-6 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-accent"
              >
                Get in touch
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.85 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <ul className="flex items-center gap-2">
                {heroSocialKeys.map((key) => {
                  const social = socials.find((item) => item.key === key);
                  if (!social) return null;
                  return (
                    <li key={key}>
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label={social.label}
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-glass-border glass text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:text-primary hover:shadow-glow"
                      >
                        <BrandIcon name={key} className="h-4.5 w-4.5" />
                      </a>
                    </li>
                  );
                })}
              </ul>
              <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                {profile.location}
              </span>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto w-full max-w-sm lg:max-w-none"
          >
            <div className="relative aspect-4/5 overflow-hidden rounded-[2rem] gradient-border glass grain shadow-elegant">
              <img
                src={portrait}
                alt="Portrait of Nikita Mehra, software engineer"
                width={960}
                height={1200}
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-linear-to-t from-background/70 via-transparent to-transparent" />
            </div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-5 -left-4 max-w-[13.5rem] rounded-2xl border border-glass-border glass-strong p-4 shadow-elegant"
            >
              <p className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-widest text-muted-foreground">
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                Currently
              </p>
              <p className="mt-1.5 text-sm font-medium leading-snug text-foreground">
                {profile.tagline}
              </p>
            </motion.div>

            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -right-3 top-8 rounded-2xl border border-glass-border glass-strong px-4 py-3 shadow-elegant"
            >
              <p className="font-display text-2xl font-semibold text-foreground">
                {(stats[0]?.value ?? 8.16).toFixed(stats[0]?.decimals ?? 2)}
              </p>
              <p className="text-[0.7rem] uppercase tracking-widest text-muted-foreground">CGPA</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
