import { useEffect } from "react";
import { createFileRoute, useRouterState } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Contact } from "@/components/sections/Contact";
import { LogoMarquee } from "@/components/sections/LogoMarquee";
import { Services } from "@/components/sections/Services";
import { TechStack } from "@/components/sections/TechStack";
import { Process } from "@/components/sections/Process";
import { Stats } from "@/components/sections/Stats";
import { Testimonials } from "@/components/sections/Testimonials";
import { BlogPreview } from "@/components/sections/BlogPreview";
import { FAQ } from "@/components/sections/FAQ";
import { CTABanner } from "@/components/sections/CTABanner";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Abdul Rafay — Full-stack engineer & designer" },
      {
        name: "description",
        content:
          "Portfolio of Abdul Rafay. Full-stack engineer and product designer crafting fast, beautiful web experiences for ambitious teams.",
      },
      { property: "og:title", content: "Abdul Rafay — Full-stack engineer & designer" },
      {
        property: "og:description",
        content: "Selected work, writing, and ways to get in touch.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const { location } = useRouterState();

  // Smooth-scroll when navigating with a hash from another route
  useEffect(() => {
    if (location.hash) {
      const el = document.getElementById(location.hash);
      if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 50);
    }
  }, [location.hash]);

  return (
    <SiteShell>
      <Hero />
      <LogoMarquee />
      <About />
      <Services />
      <Projects />
      <Stats />
      <Skills />
      <TechStack />
      <Process />
      <Testimonials />
      <BlogPreview />
      <FAQ />
      <CTABanner />
      <Contact />
    </SiteShell>
  );
}
