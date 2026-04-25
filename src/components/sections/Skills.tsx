import { motion } from "framer-motion";
import { skills } from "@/data/portfolio";
import { SectionHeading } from "./About";

export function Skills() {
  return (
    <section id="skills" className="py-24 scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          eyebrow="Capabilities"
          title="Tools of the trade"
          viewAllTo="/skills"
          viewAllLabel="All skills & services"
        />

        <div className="mt-12 grid md:grid-cols-2 gap-x-10 gap-y-6">
          {skills.slice(0, 6).map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as const, delay: i * 0.05 }}
              className="glass rounded-2xl p-5"
            >
              <div className="flex items-baseline justify-between">
                <div>
                  <h4 className="font-medium">{s.name}</h4>
                  <p className="text-xs text-muted-foreground mt-0.5">{s.category}</p>
                </div>
                <span className="font-display text-sm text-primary">{s.level}%</span>
              </div>
              <div className="mt-4 h-2 rounded-full bg-white/5 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${s.level}%` }}
                  viewport={{ once: true, margin: "-10% 0px" }}
                  transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] as const, delay: 0.2 + i * 0.05 }}
                  className="h-full rounded-full bg-gradient-primary shadow-glow"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
