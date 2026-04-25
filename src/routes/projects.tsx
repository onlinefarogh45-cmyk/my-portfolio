import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";
import { projects } from "@/data/portfolio";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Abdul Rafay" },
      {
        name: "description",
        content:
          "A complete archive of selected work — SaaS dashboards, e-commerce, AI tools, and design systems shipped between 2022 and 2025.",
      },
      { property: "og:title", content: "Projects — Abdul Rafay" },
      {
        property: "og:description",
        content: "Every shipped project, with the stack, the year, and the story behind it.",
      },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  return (
    <SiteShell>
      <section className="pt-32 pb-16">
        <div className="mx-auto max-w-6xl px-4">
          <p className="text-xs uppercase tracking-[0.2em] text-primary font-medium">Archive</p>
          <h1 className="mt-3 font-display text-5xl md:text-7xl font-bold tracking-tight">
            All <span className="text-gradient">projects</span>
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
            A complete index of work shipped over the last few years — across SaaS, commerce,
            AI, and internal tooling.
          </p>

          <div className="mt-14 grid md:grid-cols-2 gap-6">
            {projects.map((p) => (
              <Link
                key={p.id}
                to="/projects/$id"
                params={{ id: p.id }}
                className="group glass-strong rounded-3xl overflow-hidden shadow-glass hover:shadow-glow transition-smooth hover:-translate-y-1"
              >
                <div className="relative overflow-hidden aspect-[16/10]">
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    width={1280}
                    height={832}
                    className="w-full h-full object-cover group-hover:scale-105 transition-smooth duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />
                  <span className="absolute top-4 left-4 glass rounded-full px-3 py-1 text-xs">
                    {p.year}
                  </span>
                </div>
                <div className="p-6">
                  <h2 className="font-display text-2xl font-semibold">{p.title}</h2>
                  <p className="mt-2 text-muted-foreground">{p.tagline}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="text-xs glass rounded-full px-2.5 py-1 text-muted-foreground"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
