import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { processSteps } from "@/data/portfolio";
import { SectionHeading } from "./About";

export function Process() {
  const root = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: root,
    offset: ["start 70%", "end 70%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="process" ref={root} className="py-24 scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          eyebrow="How we work"
          title="A process built to ship"
          viewAllTo="/process"
          viewAllLabel="Deep dive"
        />

        <div className="mt-14 relative max-w-3xl mx-auto pl-12 md:pl-20">
          <div className="absolute left-4 md:left-8 top-2 bottom-2 w-px bg-glass-border" />
          <motion.div
            style={{ scaleY: lineScale, transformOrigin: "top" }}
            className="absolute left-4 md:left-8 top-2 bottom-2 w-px bg-gradient-primary shadow-glow"
          />
          <div className="space-y-10">
            {processSteps.map((s, i) => (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-15% 0px" }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as const, delay: i * 0.12 }}
                className="relative"
              >
                <div className="absolute -left-12 md:-left-20 top-0 size-9 rounded-full bg-gradient-primary text-primary-foreground grid place-items-center font-display font-bold text-sm shadow-glow">
                  {s.step}
                </div>
                <div className="glass-strong rounded-2xl p-6 hover:shadow-glow transition-smooth">
                  <h3 className="font-display text-xl font-semibold">{s.title}</h3>
                  <p className="mt-2 text-muted-foreground leading-relaxed">{s.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
