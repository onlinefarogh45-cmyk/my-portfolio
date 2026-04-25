import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";
import { testimonials } from "@/data/portfolio";
import { CTABanner } from "@/components/sections/CTABanner";
import { Quote } from "lucide-react";

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: [
      { title: "Testimonials — Abdul Rafay" },
      { name: "description", content: "Kind words from founders, engineers, and product leads I've shipped with." },
      { property: "og:title", content: "Testimonials — Abdul Rafay" },
      { property: "og:description", content: "What clients say about working together." },
    ],
  }),
  component: TestimonialsPage,
});

function TestimonialsPage() {
  return (
    <SiteShell>
      <div className="pt-32 pb-8">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <p className="text-xs uppercase tracking-[0.25em] text-primary font-medium">Testimonials</p>
          <h1 className="mt-4 font-display text-5xl md:text-7xl font-bold tracking-tight">
            <span className="text-gradient-animated">Kind words.</span>
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground">
            Real quotes from real people I've built things with.
          </p>
        </div>
      </div>

      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4 columns-1 md:columns-2 lg:columns-3 gap-6 [column-fill:_balance]">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="break-inside-avoid mb-6 glass-strong rounded-3xl p-7 shadow-glass hover:shadow-glow transition-smooth relative"
            >
              <Quote className="absolute top-5 right-5 size-8 text-primary/15" />
              <p className="text-foreground/95 leading-relaxed">"{t.quote}"</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="size-10 rounded-full bg-gradient-primary grid place-items-center text-primary-foreground font-display font-bold">
                  {t.name[0]}
                </div>
                <div>
                  <div className="font-semibold text-sm">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role} · {t.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CTABanner />
    </SiteShell>
  );
}