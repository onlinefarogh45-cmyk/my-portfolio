import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export function CTABanner() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="relative overflow-hidden rounded-[2rem] glass-strong p-10 md:p-16 text-center shadow-elegant">
          <div className="absolute -top-32 -left-32 size-96 rounded-full bg-primary/30 blur-3xl animate-glow-pulse" />
          <div className="absolute -bottom-32 -right-32 size-96 rounded-full bg-accent/30 blur-3xl animate-glow-pulse" />
          <p className="relative text-xs uppercase tracking-[0.25em] text-primary font-medium">
            Let's build
          </p>
          <h2 className="relative mt-4 font-display text-4xl md:text-6xl font-bold leading-tight max-w-3xl mx-auto">
            Have a product in mind?{" "}
            <span className="text-gradient-animated">Let's make it real.</span>
          </h2>
          <p className="relative mt-5 text-lg text-muted-foreground max-w-xl mx-auto">
            One founder, one designer, one engineer — all in one inbox. I respond within 24 hours.
          </p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-primary text-primary-foreground px-7 py-3.5 font-medium shadow-glow hover:scale-105 transition-smooth"
            >
              Start a project
              <ArrowRight className="size-4 group-hover:translate-x-1 transition-smooth" />
            </Link>
            <a
              href="mailto:hello@alexmorgan.dev"
              className="inline-flex items-center rounded-full glass px-7 py-3.5 font-medium hover:bg-glass transition-smooth"
            >
              hello@alexmorgan.dev
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}