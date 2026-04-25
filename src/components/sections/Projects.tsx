import { Link } from "@tanstack/react-router";
import { projects } from "@/data/portfolio";
import { SectionHeading } from "./About";

export function Projects() {
  return (
    <section id="projects" className="py-24 scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          eyebrow="Selected work"
          title="Projects worth talking about"
          viewAllTo="/projects"
          viewAllLabel="View all projects"
        />

        <div className="mt-12 grid md:grid-cols-2 gap-6">
          {projects.slice(0, 3).map((p, i) => (
            <Link
              key={p.id}
              to="/projects/$id"
              params={{ id: p.id }}
              className={
                "group glass-strong rounded-3xl overflow-hidden shadow-glass hover:shadow-glow transition-smooth hover:-translate-y-1 " +
                (i === 0 ? "md:col-span-2" : "")
              }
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
                <span className="absolute top-4 left-4 glass rounded-full px-3 py-1 text-xs">{p.year}</span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-2xl font-semibold">{p.title}</h3>
                <p className="mt-2 text-muted-foreground">{p.tagline}</p>
                <div className="mt-4 flex items-center justify-between">
                  <div className="flex flex-wrap gap-2">
                    {p.tags.slice(0, 3).map((t) => (
                      <span key={t} className="text-xs glass rounded-full px-2.5 py-1 text-muted-foreground">
                        {t}
                      </span>
                    ))}
                  </div>
                  <span className="text-sm text-primary inline-flex items-center gap-1 group-hover:gap-2 transition-smooth">
                    View details
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
