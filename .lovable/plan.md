# Nikita Mehra — Premium Portfolio (Single Scrolling Page)

A recruiter-facing, single-page portfolio built on the real content from the uploaded resume. Midnight Indigo palette, Sora + Manrope typography, glassmorphism, motion throughout.

## Design direction

- Palette: deep navy `#0a0a1a` base, `#141432` surfaces, `#1e1e5a` depth, indigo `#4f46e5` accent — defined as oklch semantic tokens in `src/styles.css`. Light mode is a mirrored warm-white variant, toggled by a class-based dark variant with the preference persisted.
- Type: Sora for headings, Manrope for body, loaded via `<link>` in the root route head.
- Glass cards (translucent surface + blur + hairline border), soft animated gradient orbs behind sections, grain overlay, generous spacing rhythm, radius scale reused everywhere.
- Motion: scroll-reveal on sections, animated counters, animated skill meters, magnetic/ripple buttons, custom cursor on pointer-fine devices, typing animation in the hero, page-load intro animation. All motion respects `prefers-reduced-motion`.

## Sections (one page, anchor nav)

1. **Hero** — animated name, title "Software Engineer | Full Stack Developer | AI/ML Engineer", typed rotating roles, elevator pitch, profile image, Resume download + Contact CTAs, social row, animated gradient background.
2. **About** — recruiter-focused summary (AI/ML, full stack, problem solving, leadership, open source), strengths, interests, fun facts.
3. **Stats strip** — animated counters: CGPA 8.11, 100+ DSA problems, 5+ deployed projects, 30% engagement lift.
4. **Skills** — categorized (Languages, Frontend, Backend, Databases, AI/ML, Cloud/DevOps, Tools, Soft Skills) with icons, proficiency meters that animate in, hover lift.
5. **Experience** — interactive vertical timeline: Full Stack Web Development Intern at TBI, GEU (Nov 2024–Feb 2025) with the three measurable bullets, plus hackathon/leadership entries.
6. **Projects** — the strongest section. Filterable cards for AI Resume Ranking System, Crime Reporting System, Multimodal Price Regressor; each expands to a detail view with problem, solution, features, tech stack, architecture, challenges, learning, impact metrics, GitHub/Live links, and a generated hero visual.
7. **Certifications** — IBM Generative AI Engineering, Full Stack Software Developer, Microsoft UI/UX Design — glass cards with provider, dates, credential link, skills learned.
8. **Achievements** — Amazon ML Challenge 2025 (score 52, SMAPE), Google Arcade, Smart India Hackathon, 5+ deployed projects, 100+ DSA problems.
9. **Education** — Graphic Era Hill University, B.Tech CSE, Aug 2023–Jul 2027, CGPA 8.11, full coursework list.
10. **Coding profiles** — GitHub, LeetCode, CodeChef, Codeforces, GeeksforGeeks, HackerRank cards with logo, handle, and stat placeholders.
11. **Testimonials** — carousel of professor / mentor / team lead / peer recommendations, clearly marked as awaiting real quotes.
12. **Blog** — three article teasers (AI, programming, career) linking to Medium/Dev.to.
13. **Contact** — form (name, email, message) with validation and success/error states, plus email, location Bhimtal, availability, Calendly slot, social links.
14. **Footer** — quick links, resume, socials, copyright, back-to-top.

## Content and placeholders

All resume content is used verbatim where possible. Items you didn't supply are rendered but flagged in one place so they're easy to swap: phone (`+91-7617XXXXXX`), social/profile URLs, resume Drive link, Calendly URL, profile photo, testimonial quotes, blog post links, coding-profile statistics. These live in a single `src/data/profile.ts` file with `TODO_REPLACE` markers — no lorem ipsum anywhere in the UI.

## Technical notes

- Stack stays as-is: TanStack Start + React 19 + TypeScript + Tailwind v4 + shadcn/ui. Next.js is not used and isn't needed — this deploys on Lovable, and the same code runs on Vercel.
- Motion: `motion` (Framer Motion) for component animation and scroll reveals; a lightweight CSS/canvas gradient-orb field instead of Three.js to keep first paint fast (Three.js adds ~600KB for a subtle effect). GSAP only if a specific timeline needs it.
- Icons: `lucide-react` plus `react-icons` for brand marks (GitHub, LeetCode, Codeforces, etc.).
- Contact form: client-side validation with react-hook-form + zod. Submission wired to Formspree via a single env-configurable endpoint ID; until you provide it, submissions show a clear "endpoint not configured" state rather than silently failing. Say the word if you'd prefer form submissions stored in a backend instead.
- SEO: route `head()` with title, description, og/twitter tags, JSON-LD `Person` + `WebSite`, `public/robots.txt`, and a `/sitemap.xml` server route.
- Performance/a11y: generated project and hero images sized and lazy-loaded, semantic landmarks, one `<main>`, one `<h1>`, keyboard-navigable nav and project dialogs, AA contrast in both themes, focus-visible rings.
- Structure: `src/routes/index.tsx` composes section components from `src/components/portfolio/*`; content in `src/data/profile.ts`; README updated with content-editing and deployment instructions.

## Out of scope for this pass

Live GitHub/LeetCode API stats (they need tokens/rate-limit handling), PWA service worker, Google Analytics, and video demos — all easy follow-ups once the accounts and assets exist.
