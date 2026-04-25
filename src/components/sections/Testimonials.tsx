import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { testimonials } from "@/data/portfolio";
import { SectionHeading } from "./About";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

export function Testimonials() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % testimonials.length), 6000);
    return () => clearInterval(id);
  }, []);

  const t = testimonials[idx];

  return (
    <section id="testimonials" className="py-24 scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          eyebrow="Kind words"
          title="From people I've built with"
          viewAllTo="/testimonials"
          viewAllLabel="All testimonials"
        />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] as const }}
          className="mt-12 relative glass-strong rounded-3xl p-8 md:p-12 shadow-elegant overflow-hidden"
        >
          <Quote className="absolute top-8 right-8 size-20 text-primary/10" />
          <div className="relative min-h-[180px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -20, filter: "blur(8px)" }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] as const }}
              >
                <p className="font-display text-2xl md:text-3xl leading-relaxed text-foreground/95 max-w-4xl">
                  "{t.quote}"
                </p>
                <div className="mt-8 flex items-center gap-4">
                  <div className="size-12 rounded-full bg-gradient-primary grid place-items-center text-primary-foreground font-display font-bold shadow-glow">
                    {t.name[0]}
                  </div>
                  <div>
                    <div className="font-semibold">{t.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {t.role} · {t.company}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="mt-6 flex items-center justify-end gap-2">
            <button
              onClick={() => setIdx((i) => (i - 1 + testimonials.length) % testimonials.length)}
              className="size-10 grid place-items-center rounded-full glass hover:shadow-glow transition-smooth"
              aria-label="Previous"
            >
              <ChevronLeft className="size-4" />
            </button>
            <div className="text-sm text-muted-foreground tabular-nums px-2">
              {idx + 1} / {testimonials.length}
            </div>
            <button
              onClick={() => setIdx((i) => (i + 1) % testimonials.length)}
              className="size-10 grid place-items-center rounded-full glass hover:shadow-glow transition-smooth"
              aria-label="Next"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
