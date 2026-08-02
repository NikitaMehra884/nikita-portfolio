import { ArrowUp } from "lucide-react";
import { navItems, profile, socials } from "@/data/profile";
import { BrandIcon } from "./brand-icon";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-glass-border">
      <div className="mx-auto w-full max-w-7xl px-6 py-14 md:px-10">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <a
              href="#top"
              className="font-display text-lg font-semibold tracking-tight text-foreground"
            >
              {profile.firstName}
              <span className="text-primary">.</span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {profile.tagline}
            </p>
            <p className="mt-4 text-sm text-muted-foreground">{profile.location}</p>
          </div>

          <nav aria-label="Footer">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              Navigate
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              Connect
            </p>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {socials.map((social) => (
                <li key={social.key}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-glass-border text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary"
                  >
                    <BrandIcon name={social.key} className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={`mailto:${profile.email}`}
              className="mt-5 inline-block text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              {profile.email}
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-glass-border pt-7 sm:flex-row sm:items-center">
          <p className="text-xs text-muted-foreground">
            © {year} {profile.name}. Designed and built from scratch.
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
