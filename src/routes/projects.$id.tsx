import { createFileRoute, Link, notFound, useRouter } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";
import { projects } from "@/data/portfolio";

export const Route = createFileRoute("/projects/$id")({
  loader: ({ params }) => {
    const project = projects.find((p) => p.id === params.id);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.project;
    return {
      meta: p
        ? [
            { title: `${p.title} — Abdul Rafay` },
            { name: "description", content: p.tagline },
            { property: "og:title", content: `${p.title} — Abdul Rafay` },
            { property: "og:description", content: p.tagline },
            { property: "og:image", content: p.image },
            { name: "twitter:image", content: p.image },
          ]
        : [{ title: "Project — Abdul Rafay" }],
    };
  },
  errorComponent: ({ error, reset }) => {
    const router = useRouter();
    return (
      <SiteShell>
        <div className="pt-32 pb-16 mx-auto max-w-3xl px-4 text-center">
          <h1 className="font-display text-3xl font-bold">Something went wrong</h1>
          <p className="mt-3 text-muted-foreground">{error.message}</p>
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="mt-6 inline-flex rounded-full bg-gradient-primary text-primary-foreground px-5 py-2.5 font-medium"
          >
            Try again
          </button>
        </div>
      </SiteShell>
    );
  },
  notFoundComponent: () => (
    <SiteShell>
      <div className="pt-32 pb-16 mx-auto max-w-3xl px-4 text-center">
        <h1 className="font-display text-5xl font-bold">Project not found</h1>
        <p className="mt-3 text-muted-foreground">It may have been renamed or moved.</p>
        <Link
          to="/"
          hash="projects"
          className="mt-8 inline-flex rounded-full glass px-5 py-2.5 font-medium hover:bg-white/10 transition-smooth"
        >
          Back to projects
        </Link>
      </div>
    </SiteShell>
  ),
  component: ProjectDetail,
});

function ProjectDetail() {
  const { project } = Route.useLoaderData();

  return (
    <SiteShell>
      <article className="pt-28 pb-16">
        <div className="mx-auto max-w-5xl px-4">
          <Link
            to="/"
            hash="projects"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-smooth"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            All projects
          </Link>

          <p className="mt-8 text-xs uppercase tracking-[0.2em] text-primary font-medium">{project.year}</p>
          <h1 className="mt-3 font-display text-5xl md:text-6xl font-bold tracking-tight">{project.title}</h1>
          <p className="mt-4 text-xl text-muted-foreground max-w-2xl">{project.tagline}</p>

          <div className="mt-10 glass-strong rounded-3xl p-2 shadow-elegant">
            <img
              src={project.image}
              alt={project.title}
              width={1280}
              height={832}
              className="w-full aspect-[16/10] object-cover rounded-[1.4rem]"
            />
          </div>

          <div className="mt-10 grid md:grid-cols-[2fr_1fr] gap-10">
            <div>
              <h2 className="font-display text-2xl font-bold">Overview</h2>
              <p className="mt-4 text-lg text-muted-foreground leading-relaxed">{project.description}</p>
            </div>
            <aside className="space-y-6">
              <div className="glass rounded-2xl p-5">
                <h3 className="text-xs uppercase tracking-wider text-muted-foreground">Stack</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.tags.map((t: string) => (
                    <span key={t} className="text-xs glass rounded-full px-2.5 py-1">{t}</span>
                  ))}
                </div>
              </div>
              {project.link && (
                <a
                  href={project.link}
                  className="block text-center rounded-2xl bg-gradient-primary text-primary-foreground px-5 py-3 font-medium shadow-glow hover:scale-[1.02] transition-smooth"
                >
                  Visit live →
                </a>
              )}
            </aside>
          </div>
        </div>
      </article>
    </SiteShell>
  );
}
