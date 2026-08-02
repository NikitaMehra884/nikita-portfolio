import { createFileRoute } from "@tanstack/react-router";
import { About } from "@/components/portfolio/about";
import { BackgroundField } from "@/components/portfolio/background";
import { CodingProfiles } from "@/components/portfolio/coding-profiles";
import { Contact } from "@/components/portfolio/contact";
import { Credentials } from "@/components/portfolio/credentials";
import { CustomCursor } from "@/components/portfolio/custom-cursor";
import { Experience } from "@/components/portfolio/experience";
import { Footer } from "@/components/portfolio/footer";
import { Hero } from "@/components/portfolio/hero";
import { LoadingScreen } from "@/components/portfolio/loading-screen";
import { Navbar } from "@/components/portfolio/navbar";
import { Projects } from "@/components/portfolio/projects";
import { Skills } from "@/components/portfolio/skills";
import { Stats } from "@/components/portfolio/stats";
import { Testimonials } from "@/components/portfolio/testimonials";
import { Writing } from "@/components/portfolio/writing";
import { profile } from "@/data/profile";

const title = `${profile.name} — Full Stack & AI/ML Engineer`;
const description =
  "Portfolio of Nikita Mehra, B.Tech CSE engineer building explainable AI systems and production full stack products. Projects, experience, skills and contact.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "author", content: profile.name },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: profile.name,
          jobTitle: "Software Engineer",
          description: profile.pitch,
          email: `mailto:${profile.email}`,
          address: { "@type": "PostalAddress", addressLocality: profile.location },
          alumniOf: {
            "@type": "CollegeOrUniversity",
            name: "Graphic Era Hill University",
          },
          knowsAbout: [
            "Full Stack Development",
            "Machine Learning",
            "React",
            "Python",
            "Data Structures and Algorithms",
          ],
        }),
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <div id="top" className="relative min-h-screen overflow-x-hidden bg-background">
      <LoadingScreen />
      <CustomCursor />
      <BackgroundField />

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main" className="relative z-10">
        <Hero />
        <Stats />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Credentials />
        <CodingProfiles />
        <Testimonials />
        <Writing />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
