import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";
import { about } from "@/data/portfolio";
import avatar from "@/assets/avatar.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Abdul Rafay" },
      {
        name: "description",
        content:
          "Full-stack engineer & product designer based in Berlin. Six years building polished, performant web products for startups and established brands.",
      },
      { property: "og:title", content: "About — Abdul Rafay" },
      {
        property: "og:description",
        content: "The story, the experience, and what I'm working on now.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SiteShell>
      <article className="pt-32 pb-16">
        <div className="mx-auto max-w-3xl px-4">
          <p className="text-xs uppercase tracking-[0.2em] text-primary font-medium">About</p>
          <h1 className="mt-3 font-display text-5xl md:text-6xl font-bold tracking-tight">
            Hi, I'm <span className="text-gradient">{about.name}</span>.
          </h1>
          <p className="mt-6 text-xl text-muted-foreground leading-relaxed">{about.short}</p>

          <div className="mt-12 glass-strong rounded-3xl p-2 shadow-elegant">
            <img
              src={avatar}
              alt={about.name}
              loading="lazy"
              width={768}
              height={768}
              className="w-full aspect-[4/3] object-cover rounded-[1.4rem]"
            />
          </div>

          <div className="mt-12 space-y-6 text-lg text-muted-foreground leading-relaxed">
            {about.long.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="mt-16">
            <h2 className="font-display text-3xl font-bold mb-6">Experience</h2>
            <div className="space-y-3">
              {about.experience.map((e) => (
                <div
                  key={e.Suffahtech}
                  className="glass rounded-2xl p-5 flex items-center justify-between gap-4"
                >
                  <div>
                    <h3 className="font-medium">{e.role}</h3>
                    <p className="text-sm text-muted-foreground">{e.Suffahtech}</p>
                  </div>
                  <span className="text-sm text-muted-foreground">{e.period}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 flex flex-wrap gap-3">
            <Link
              to="/"
              hash="contact"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-primary text-primary-foreground px-6 py-3 font-medium shadow-glow hover:scale-105 transition-smooth"
            >
              Work with me
            </Link>
            <Link
              to="/"
              hash="projects"
              className="inline-flex items-center rounded-full glass px-6 py-3 font-medium hover:bg-white/10 transition-smooth"
            >
              See projects
            </Link>
          </div>
        </div>
      </article>
    </SiteShell>
  );
}
