import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";
import { posts } from "@/data/portfolio";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog — Abdul Rafay" },
      {
        name: "description",
        content: "Notes on design, engineering, and shipping software that feels good to use.",
      },
      { property: "og:title", content: "Blog — Abdul Rafay" },
      {
        property: "og:description",
        content: "Notes on design, engineering, and shipping software that feels good to use.",
      },
    ],
  }),
  component: BlogPage,
});

function BlogPage() {
  return (
    <SiteShell>
      <section className="pt-32 pb-16">
        <div className="mx-auto max-w-4xl px-4">
          <p className="text-xs uppercase tracking-[0.2em] text-primary font-medium">Writing</p>
          <h1 className="mt-3 font-display text-5xl md:text-6xl font-bold tracking-tight">
            Notes & <span className="text-gradient">essays</span>
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
            Things I've learned shipping products. Mostly about design, engineering, and the boring habits that
            make teams move fast.
          </p>

          <div className="mt-12 grid gap-4">
            {posts.map((p) => (
              <article
                key={p.id}
                className="glass-strong rounded-3xl p-6 md:p-8 shadow-glass hover:shadow-glow transition-smooth hover:-translate-y-0.5 cursor-pointer group"
              >
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="glass rounded-full px-2.5 py-1 text-primary">{p.tag}</span>
                  <span>{p.date}</span>
                  <span>·</span>
                  <span>{p.readTime} read</span>
                </div>
                <h2 className="mt-4 font-display text-2xl md:text-3xl font-semibold group-hover:text-gradient transition-smooth">
                  {p.title}
                </h2>
                <p className="mt-3 text-muted-foreground leading-relaxed">{p.excerpt}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm text-primary group-hover:gap-2 transition-smooth">
                  Read article
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
