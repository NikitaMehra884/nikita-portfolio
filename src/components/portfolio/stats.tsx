import { stats } from "@/data/profile";
import { Counter } from "./counter";
import { RevealGroup, RevealItem } from "./reveal";

export function Stats() {
  return (
    <div className="section-shell py-4">
      <RevealGroup className="grid gap-4 rounded-3xl border border-glass-border glass p-6 sm:grid-cols-2 md:p-8 lg:grid-cols-4">
        {stats.map((stat) => (
          <RevealItem
            key={stat.label}
            className="group relative rounded-2xl px-4 py-5 transition-colors duration-300 hover:bg-accent/60"
          >
            <p className="font-display text-4xl font-semibold tracking-tight text-foreground md:text-[2.75rem]">
              <Counter
                value={stat.value}
                decimals={stat.decimals ?? 0}
                suffix={stat.suffix}
              />
            </p>
            <p className="mt-2 text-sm font-medium text-foreground">{stat.label}</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{stat.note}</p>
            <span className="absolute inset-x-4 bottom-0 h-px scale-x-0 bg-linear-to-r from-primary to-transparent transition-transform duration-500 group-hover:scale-x-100" />
          </RevealItem>
        ))}
      </RevealGroup>
    </div>
  );
}
