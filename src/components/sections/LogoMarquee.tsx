import { trustedBy } from "@/data/portfolio";

export function LogoMarquee() {
  const items = [...trustedBy, ...trustedBy];
  return (
    <section className="py-12 border-y border-glass-border/50">
      <div className="mx-auto max-w-6xl px-4">
        <p className="text-center text-xs uppercase tracking-[0.25em] text-muted-foreground mb-6">
          Trusted by teams at
        </p>
        <div
          className="overflow-hidden"
          style={{ maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)" }}
        >
          <div className="flex animate-marquee whitespace-nowrap will-change-transform">
            {[0, 1].map((k) => (
              <div key={k} className="flex shrink-0 items-center gap-12 pr-12">
                {items.map((logo, i) => (
                  <span
                    key={`${k}-${i}`}
                    className="font-display text-2xl md:text-3xl font-bold text-muted-foreground/60 hover:text-foreground transition-smooth shrink-0"
                  >
                    {logo.name}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}