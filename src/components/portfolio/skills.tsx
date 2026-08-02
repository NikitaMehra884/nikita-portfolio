import { useState } from "react";
import { motion } from "motion/react";
import { skillCategories } from "@/data/profile";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";
import { Section, SectionHeading } from "./section";

function SkillMeter({ name, level, index }: { name: string; level: number; index: number }) {
  return (
    <li className="group">
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-sm font-medium text-foreground transition-colors group-hover:text-primary">
          {name}
        </span>
        <span className="font-display text-xs tabular-nums text-muted-foreground">{level}%</span>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-accent">
        <motion.div
          className="h-full rounded-full bg-linear-to-r from-primary to-primary-glow"
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </li>
  );
}

export function Skills() {
  const [activeTab, setActiveTab] = useState(skillCategories[0]!.name);
  const active = skillCategories.find((category) => category.name === activeTab) ?? skillCategories[0]!;

  return (
    <Section id="skills" labelledBy="skills-heading">
      <SectionHeading
        eyebrow="Skills"
        title={<span id="skills-heading">A stack deep enough to own a feature end to end</span>}
        lead="Proficiency reflects what I have actually shipped with — not what I have merely read about."
      />

      <Reveal className="mt-10">
        <div
          role="tablist"
          aria-label="Skill categories"
          className="flex flex-wrap gap-2 rounded-2xl border border-glass-border glass p-2"
        >
          {skillCategories.map((category) => (
            <button
              key={category.name}
              type="button"
              role="tab"
              aria-selected={activeTab === category.name}
              onClick={() => setActiveTab(category.name)}
              className={cn(
                "relative min-h-11 rounded-xl px-4 py-2 text-sm font-medium transition-colors",
                activeTab === category.name
                  ? "text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {activeTab === category.name && (
                <motion.span
                  layoutId="skill-tab"
                  className="absolute inset-0 -z-10 rounded-xl bg-linear-to-r from-primary to-primary-glow"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                />
              )}
              {category.name}
            </button>
          ))}
        </div>
      </Reveal>

      <Reveal className="mt-6" delay={0.05}>
        <motion.div
          key={active.name}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl border border-glass-border glass grain p-7 md:p-9"
        >
          <p className="text-sm font-medium uppercase tracking-[0.16em] text-muted-foreground">
            {active.blurb}
          </p>
          <ul className="mt-7 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {active.skills.map((skill, index) => (
              <SkillMeter key={skill.name} name={skill.name} level={skill.level} index={index} />
            ))}
          </ul>
        </motion.div>
      </Reveal>
    </Section>
  );
}
