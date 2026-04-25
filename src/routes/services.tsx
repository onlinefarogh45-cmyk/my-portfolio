import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";
import { Services } from "@/components/sections/Services";
import { CTABanner } from "@/components/sections/CTABanner";
import { FAQ } from "@/components/sections/FAQ";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Abdul Rafay" },
      { name: "description", content: "Product engineering, interface design, motion, AI integration, and technical direction services." },
      { property: "og:title", content: "Services — Abdul Rafay" },
      { property: "og:description", content: "Six service offerings for ambitious teams shipping web products." },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <SiteShell>
      <div className="pt-32 pb-8">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <p className="text-xs uppercase tracking-[0.25em] text-primary font-medium">Services</p>
          <h1 className="mt-4 font-display text-5xl md:text-7xl font-bold tracking-tight">
            <span className="text-gradient-animated">Build with intent.</span>
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground">
            From discovery to launch, every engagement is scoped, transparent, and obsessively crafted. Pick what fits — or combine.
          </p>
        </div>
      </div>
      <Services />
      <FAQ />
      <CTABanner />
    </SiteShell>
  );
}