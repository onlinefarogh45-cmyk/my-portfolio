import { Link } from "@tanstack/react-router";
import { posts } from "@/data/portfolio";
import { SectionHeading } from "./About";
import { ArrowUpRight } from "lucide-react";

export function BlogPreview() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          eyebrow="Writing"
          title="Notes & essays"
          viewAllTo="/blog"
          viewAllLabel="All posts"
        />

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {posts.slice(0, 3).map((p) => (
            <Link
              key={p.id}
              to="/blog"
              className="group glass rounded-3xl p-6 hover:shadow-glow hover:-translate-y-1 transition-smooth"
            >
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span className="rounded-full bg-primary/10 text-primary px-2.5 py-1 font-medium">
                  {p.tag}
                </span>
                <span>{p.readTime}</span>
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold leading-snug group-hover:text-gradient transition-smooth">
                {p.title}
              </h3>
              <p className="mt-3 text-sm text-muted-foreground line-clamp-3">{p.excerpt}</p>
              <div className="mt-6 flex items-center justify-between">
                <span className="text-xs text-muted-foreground">{p.date}</span>
                <ArrowUpRight className="size-4 text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-smooth" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}