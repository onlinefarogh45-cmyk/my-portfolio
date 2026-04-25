import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { MouseEvent } from "react";
import { services } from "@/data/portfolio";
import { SectionHeading } from "./About";

function ServiceCard({ s, i }: { s: (typeof services)[number]; i: number }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotY = useSpring(useTransform(mx, (v) => v * 8), { stiffness: 150, damping: 15 });
  const rotX = useSpring(useTransform(my, (v) => -v * 8), { stiffness: 150, damping: 15 });

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-15% 0px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as const, delay: i * 0.08 }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }}
      className="tilt-card group relative gradient-border p-6 hover:shadow-glow transition-smooth"
    >
      <div className="text-3xl mb-4 inline-flex size-12 items-center justify-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-glow">
        {s.icon}
      </div>
      <h3 className="font-display text-xl font-semibold">{s.title}</h3>
      <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{s.description}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {s.bullets.map((b) => (
          <span key={b} className="text-xs glass rounded-full px-2.5 py-1 text-muted-foreground">
            {b}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export function Services() {
  return (
    <section id="services" className="py-24 scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          eyebrow="Services"
          title="What I help with"
          viewAllTo="/services"
          viewAllLabel="All services"
        />

        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6" style={{ perspective: "1000px" }}>
          {services.map((s, i) => (
            <ServiceCard key={s.title} s={s} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
