import { motion } from "framer-motion";
import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";
import { skills, services } from "@/data/portfolio";

export const Route = createFileRoute("/skills")({
  head: () => ({
    meta: [
      { title: "Skills & Services — Abdul Rafay" },
      {
        name: "description",
        content:
          "What I build, what I'm great at, and how I work with teams. Full-stack engineering, interface design, motion, and technical direction.",
      },
      { property: "og:title", content: "Skills & Services — Abdul Rafay" },
      {
        property: "og:description",
        content: "Capabilities across engineering, design, motion, and technical direction.",
      },
    ],
  }),
  component: SkillsPage,
});

function SkillsPage() {
  const grouped = skills.reduce<Record<string, typeof skills>>((acc, s) => {
    (acc[s.category] ||= []).push(s);
    return acc;
  }, {});

  return (
    <SiteShell>
      <section className="pt-32 pb-16">
        <div className="mx-auto max-w-6xl px-4">
          <p className="text-xs uppercase tracking-[0.2em] text-primary font-medium">
            Capabilities
          </p>
          <h1 className="mt-3 font-display text-5xl md:text-7xl font-bold tracking-tight">
            Skills & <span className="text-gradient">services</span>
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
            The full stack of what I do — from product engineering and interface design to motion
            choreography and technical direction.
          </p>

          {/* Services */}
          <div className="mt-16 grid md:grid-cols-2 gap-5">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as const, delay: i * 0.08 }}
                className="glass-strong rounded-3xl p-7 shadow-glass hover:shadow-glow transition-smooth"
              >
                <div className="text-3xl text-gradient">{s.icon}</div>
                <h2 className="mt-4 font-display text-2xl font-semibold">{s.title}</h2>
                <p className="mt-2 text-muted-foreground leading-relaxed">{s.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {s.bullets.map((b) => (
                    <span
                      key={b}
                      className="text-xs glass rounded-full px-2.5 py-1 text-muted-foreground"
                    >
                      {b}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Skills by category */}
          <div className="mt-20 space-y-12">
            {Object.entries(grouped).map(([category, list]) => (
              <div key={category}>
                <h3 className="font-display text-2xl font-semibold mb-6">
                  <span className="text-primary">/</span> {category}
                </h3>
                <div className="grid md:grid-cols-2 gap-x-10 gap-y-4">
                  {list.map((s, i) => (
                    <motion.div
                      key={s.name}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-10% 0px" }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] as const, delay: i * 0.04 }}
                      className="glass rounded-2xl p-5"
                    >
                      <div className="flex items-baseline justify-between">
                        <h4 className="font-medium">{s.name}</h4>
                        <span className="font-display text-sm text-primary">{s.level}%</span>
                      </div>
                      <div className="mt-3 h-1.5 rounded-full bg-white/5 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${s.level}%` }}
                          viewport={{ once: true, margin: "-10% 0px" }}
                          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] as const, delay: 0.2 }}
                          className="h-full rounded-full bg-gradient-primary shadow-glow"
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-20 glass-strong rounded-3xl p-8 md:p-12 shadow-glass flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl md:text-3xl font-bold">
                Have a project in mind?
              </h3>
              <p className="mt-2 text-muted-foreground">
                I'm taking on a small number of projects right now.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-primary text-primary-foreground px-6 py-3 font-medium shadow-glow hover:scale-105 transition-smooth"
            >
              Start a conversation
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
