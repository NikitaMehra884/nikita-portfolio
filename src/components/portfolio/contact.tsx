import { useState } from "react";
import { z } from "zod";
import { Check, Loader2, Mail, MapPin, Send } from "lucide-react";
import { toast } from "sonner";
import { formspreeFormId, heroSocialKeys, profile, socials } from "@/data/profile";
import { BrandIcon } from "./brand-icon";
import { Reveal } from "./reveal";
import { Section, SectionHeading } from "./section";

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { message: "Please enter your name" })
    .max(100, { message: "Name must be under 100 characters" }),
  email: z
    .string()
    .trim()
    .email({ message: "Please enter a valid email address" })
    .max(255, { message: "Email must be under 255 characters" }),
  company: z.string().trim().max(120, { message: "Company must be under 120 characters" }),
  message: z
    .string()
    .trim()
    .min(10, { message: "Tell me a little more — at least 10 characters" })
    .max(1500, { message: "Message must be under 1500 characters" }),
});

type Fields = z.infer<typeof contactSchema>;
type FieldErrors = Partial<Record<keyof Fields, string>>;

const emptyForm: Fields = { name: "", email: "", company: "", message: "" };

const inputClass =
  "w-full rounded-2xl border border-glass-border bg-background/50 px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/60 focus:ring-2 focus:ring-ring/40";

export function Contact() {
  const [values, setValues] = useState<Fields>(emptyForm);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");

  const update = (key: keyof Fields, value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = contactSchema.safeParse(values);

    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof Fields;
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      }
      setErrors(nextErrors);
      toast.error("Please fix the highlighted fields.");
      return;
    }

    if (!formspreeFormId) {
      toast.info("Email delivery is not connected yet.", {
        description: `Reach me directly at ${profile.email}.`,
      });
      return;
    }

    setState("sending");
    try {
      const response = await fetch(`https://formspree.io/f/${formspreeFormId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(parsed.data),
      });
      if (!response.ok) throw new Error("Request failed");
      setState("sent");
      setValues(emptyForm);
      toast.success("Message sent — I'll reply within 24 hours.");
    } catch {
      setState("idle");
      toast.error("Something went wrong.", {
        description: `Please email ${profile.email} instead.`,
      });
    }
  };

  return (
    <Section id="contact" labelledBy="contact-heading">
      <SectionHeading
        eyebrow="Contact"
        title={<span id="contact-heading">Let's build something worth shipping</span>}
        lead={profile.status}
      />

      <div className="mt-11 grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal className="flex flex-col gap-4">
          <a
            href={`mailto:${profile.email}`}
            className="group rounded-3xl border border-glass-border glass p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-elegant"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-linear-to-br from-primary/25 to-primary-glow/15 text-primary">
              <Mail className="h-5 w-5" />
            </span>
            <p className="mt-5 text-xs uppercase tracking-[0.16em] text-muted-foreground">Email</p>
            <p className="mt-1.5 font-display text-base font-semibold text-foreground transition-colors group-hover:text-primary">
              {profile.email}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">Replies within 24 hours.</p>
          </a>

          <div className="rounded-3xl border border-glass-border glass p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-linear-to-br from-primary/25 to-primary-glow/15 text-primary">
              <MapPin className="h-5 w-5" />
            </span>
            <p className="mt-5 text-xs uppercase tracking-[0.16em] text-muted-foreground">Based in</p>
            <p className="mt-1.5 font-display text-base font-semibold text-foreground">
              {profile.location}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Open to remote, hybrid and relocation.
            </p>
          </div>

          <div className="rounded-3xl border border-glass-border glass p-6">
            <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">Elsewhere</p>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {socials
                .filter((social) => heroSocialKeys.includes(social.key))
                .map((social) => (
                  <li key={social.key}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={social.label}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-glass-border text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary"
                    >
                      <BrandIcon name={social.key} className="h-4 w-4" />
                    </a>
                  </li>
                ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <form
            onSubmit={onSubmit}
            noValidate
            className="rounded-3xl border border-glass-border glass grain p-7 md:p-9"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="text-sm font-medium text-foreground">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  autoComplete="name"
                  maxLength={100}
                  value={values.name}
                  onChange={(event) => update("name", event.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  placeholder="Your full name"
                  className={`mt-2 ${inputClass}`}
                />
                {errors.name ? (
                  <p id="name-error" className="mt-1.5 text-xs text-destructive">
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="email" className="text-sm font-medium text-foreground">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={255}
                  value={values.email}
                  onChange={(event) => update("email", event.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  placeholder="you@company.com"
                  className={`mt-2 ${inputClass}`}
                />
                {errors.email ? (
                  <p id="email-error" className="mt-1.5 text-xs text-destructive">
                    {errors.email}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="company" className="text-sm font-medium text-foreground">
                Company <span className="text-muted-foreground">(optional)</span>
              </label>
              <input
                id="company"
                name="company"
                autoComplete="organization"
                maxLength={120}
                value={values.company}
                onChange={(event) => update("company", event.target.value)}
                placeholder="Where you're hiring for"
                className={`mt-2 ${inputClass}`}
              />
            </div>

            <div className="mt-5">
              <label htmlFor="message" className="text-sm font-medium text-foreground">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                maxLength={1500}
                value={values.message}
                onChange={(event) => update("message", event.target.value)}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "message-error" : undefined}
                placeholder="Tell me about the role or the problem you're solving."
                className={`mt-2 resize-y ${inputClass}`}
              />
              <div className="mt-1.5 flex items-center justify-between gap-3">
                {errors.message ? (
                  <p id="message-error" className="text-xs text-destructive">
                    {errors.message}
                  </p>
                ) : (
                  <span />
                )}
                <span className="font-display text-xs tabular-nums text-muted-foreground">
                  {values.message.length}/1500
                </span>
              </div>
            </div>

            <button
              type="submit"
              disabled={state === "sending"}
              className="mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-linear-to-r from-primary to-primary-glow px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition-transform duration-300 hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
            >
              {state === "sending" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Sending
                </>
              ) : state === "sent" ? (
                <>
                  <Check className="h-4 w-4" />
                  Message sent
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  Send message
                </>
              )}
            </button>

            {!formspreeFormId ? (
              <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                Email delivery is not wired yet. Set <code>VITE_FORMSPREE_FORM_ID</code> to activate
                this form, or write to {profile.email} directly.
              </p>
            ) : null}
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
