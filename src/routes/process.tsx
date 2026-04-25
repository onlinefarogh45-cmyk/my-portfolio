import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";
import { Process } from "@/components/sections/Process";
import { CTABanner } from "@/components/sections/CTABanner";

export const Route = createFileRoute("/process")({
  head: () => ({
    meta: [
      { title: "Process — Abdul Rafay" },
      { name: "description", content: "Discovery, design, build, ship — a transparent five-step process built for ambitious teams." },
      { property: "og:title", content: "Process — Abdul Rafay" },
      { property: "og:description", content: "How I work, week by week, milestone by milestone." },
    ],
  }),
  component: ProcessPage,
});

function ProcessPage() {
  return (
    <SiteShell>
      <div className="pt-32 pb-8">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <p className="text-xs uppercase tracking-[0.25em] text-primary font-medium">Process</p>
          <h1 className="mt-4 font-display text-5xl md:text-7xl font-bold tracking-tight">
            From <span className="text-gradient-animated">idea to launch</span>
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground">
            A five-step rhythm that keeps projects moving without surprises. Weekly demos, fixed milestones, no waterfall handoff.
          </p>
        </div>
      </div>
      <Process />
      <CTABanner />
    </SiteShell>
  );
}