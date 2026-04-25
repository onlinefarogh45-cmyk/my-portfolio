import { Link } from "@tanstack/react-router";
import { about } from "@/data/portfolio";
import avatar from "@/assets/WhatsApp Image 2026-04-16 at 9.37.33 AM.jpeg";

export function About() {
  return (
    <section id="about" className="py-24 scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading eyebrow="About" title="A short intro" viewAllTo="/about" viewAllLabel="Full story" />

        <div className="mt-12 grid md:grid-cols-[1fr_2fr] gap-10 items-start">
          <div className="glass-strong rounded-3xl p-2 shadow-elegant">
            <img
              src={avatar}
              alt={about.name}
              loading="lazy"
              width={768}
              height={768}
              className="w-full aspect-square object-cover rounded-[1.4rem]"
            />
          </div>
          <div>
            <p className="text-sm text-primary font-medium">{about.role}</p>
            <h3 className="mt-2 font-display text-3xl md:text-4xl font-bold">
              I build things people actually want to use.
            </h3>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">{about.short}</p>
            <p className="mt-4 text-muted-foreground leading-relaxed">{about.long[0]}</p>
            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-2 rounded-full glass px-5 py-2.5 text-sm font-medium hover:bg-white/10 transition-smooth"
            >
              View full about
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  viewAllTo,
  viewAllLabel = "View all",
}: {
  eyebrow: string;
  title: string;
  viewAllTo?: string;
  viewAllLabel?: string;
}) {
  return (
    <div className="flex items-end justify-between gap-6 flex-wrap">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-primary font-medium">{eyebrow}</p>
        <h2 className="mt-3 font-display text-4xl md:text-5xl font-bold tracking-tight">{title}</h2>
      </div>
      {viewAllTo && (
        <Link
          to={viewAllTo}
          className="group inline-flex items-center gap-2 rounded-full glass px-5 py-2.5 text-sm font-medium hover:bg-white/10 transition-smooth"
        >
          {viewAllLabel}
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="transition-transform group-hover:translate-x-0.5"
          >
            <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      )}
    </div>
  );
}
