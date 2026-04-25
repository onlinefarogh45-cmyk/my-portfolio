import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { techStack } from "@/data/portfolio";
import { SectionHeading } from "./About";
import { cn } from "@/lib/utils";

const categories = ["All", "Frontend", "Backend", "Tooling", "AI"] as const;
type Category = (typeof categories)[number];

export function TechStack() {
  const [active, setActive] = useState<Category>("All");
  const filtered = techStack.filter((t) => active === "All" || t.category === active);

  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading eyebrow="Tech stack" title="Tools I reach for" />

        <div className="mt-8 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={cn(
                "rounded-full px-4 py-1.5 text-sm transition-smooth",
                active === c
                  ? "bg-gradient-primary text-primary-foreground shadow-glow"
                  : "glass text-muted-foreground hover:text-foreground"
              )}
            >
              {c}
            </button>
          ))}
        </div>

        <motion.div layout className="mt-10 flex flex-wrap gap-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((t, i) => (
              <motion.div
                key={t.name}
                layout
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.6, opacity: 0 }}
                transition={{
                  duration: 0.45,
                  ease: "backOut",
                  delay: Math.min(i * 0.025, 0.4),
                }}
                whileHover={{ y: -4 }}
                className="glass rounded-2xl px-5 py-3 hover:shadow-glow transition-smooth cursor-default"
              >
                <div className="font-display font-semibold">{t.name}</div>
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground mt-0.5">
                  {t.category}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
