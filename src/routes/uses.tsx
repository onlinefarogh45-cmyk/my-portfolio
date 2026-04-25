import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";
import { CTABanner } from "@/components/sections/CTABanner";

export const Route = createFileRoute("/uses")({
  head: () => ({
    meta: [
      { title: "Uses — Abdul Rafay" },
      { name: "description", content: "The hardware, software, and gear I use every day to design and build web products." },
      { property: "og:title", content: "Uses — Abdul Rafay" },
      { property: "og:description", content: "My setup, tools, and daily drivers." },
    ],
  }),
  component: UsesPage,
});

const groups = [
  {
    title: "Hardware",
    items: [
      { name: "MacBook Pro 16\" M3 Max", desc: "Daily driver. 64GB / 2TB." },
      { name: "Studio Display", desc: "5K, color-accurate. Worth every cent." },
      { name: "Keychron Q1 Pro", desc: "Brown switches, custom keycaps." },
      { name: "Logitech MX Master 3S", desc: "Boring, perfect, never glitches." },
      { name: "Sony WH-1000XM5", desc: "Noise cancellation that actually works." },
    ],
  },
  {
    title: "Editor & terminal",
    items: [
      { name: "Cursor", desc: "VS Code + AI. The new default." },
      { name: "Ghostty", desc: "Fast, simple, beautiful terminal." },
      { name: "Zsh + Starship", desc: "Prompt that doesn't get in the way." },
      { name: "Raycast", desc: "Spotlight on steroids — clipboard, snippets, scripts." },
    ],
  },
  {
    title: "Design",
    items: [
      { name: "Figma", desc: "Where every project starts." },
      { name: "Rive", desc: "Vector animation that ships to web & native." },
      { name: "Linear", desc: "Issue tracking that doesn't suck." },
      { name: "Arc Browser", desc: "Spaces and split-view changed how I work." },
    ],
  },
  {
    title: "Stack",
    items: [
      { name: "TypeScript", desc: "Everywhere. No exceptions." },
      { name: "TanStack Start", desc: "Type-safe SSR with vibes." },
      { name: "Tailwind", desc: "v4 is genuinely a leap forward." },
      { name: "GSAP", desc: "Motion library of choice for serious work." },
      { name: "Postgres + Drizzle", desc: "Type-safe SQL. The good kind of boring." },
      { name: "Cloudflare Workers", desc: "Edge by default. Wild fast." },
    ],
  },
];

function UsesPage() {
  return (
    <SiteShell>
      <div className="pt-32 pb-8">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <p className="text-xs uppercase tracking-[0.25em] text-primary font-medium">/uses</p>
          <h1 className="mt-4 font-display text-5xl md:text-7xl font-bold tracking-tight">
            My <span className="text-gradient-animated">daily drivers.</span>
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground">
            The hardware, software, and tools I reach for every day. Updated whenever something changes.
          </p>
        </div>
      </div>

      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4 grid md:grid-cols-2 gap-6">
          {groups.map((g) => (
            <div key={g.title} className="glass-strong rounded-3xl p-7 shadow-glass">
              <h2 className="font-display text-2xl font-bold text-gradient">{g.title}</h2>
              <ul className="mt-6 space-y-4">
                {g.items.map((it) => (
                  <li key={it.name} className="border-b border-glass-border/50 pb-4 last:border-0 last:pb-0">
                    <div className="font-medium">{it.name}</div>
                    <div className="text-sm text-muted-foreground mt-0.5">{it.desc}</div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <CTABanner />
    </SiteShell>
  );
}