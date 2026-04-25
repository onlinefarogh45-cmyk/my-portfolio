import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";

const marqueeWords = ["Design", "Engineering", "Motion", "Product", "Craft", "Systems"];

export function Hero() {
  const cubeWrap = useRef<HTMLDivElement>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const rotY = useSpring(useTransform(mx, (v) => v * 30), {
    stiffness: 80,
    damping: 18,
  });

  const rotX = useSpring(useTransform(my, (v) => -v * 25), {
    stiffness: 80,
    damping: 18,
  });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!cubeWrap.current) return;

      const rect = cubeWrap.current.getBoundingClientRect();

      mx.set((e.clientX - rect.left - rect.width / 2) / rect.width);
      my.set((e.clientY - rect.top - rect.height / 2) / rect.height);
    };

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col overflow-hidden pt-24 pb-16"
    >
      <img
        src={heroBg}
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-40"
      />
      <div className="absolute inset-0 bg-background/60" />

      <motion.div
        className="absolute top-20 -left-20 size-72 rounded-full bg-primary/30 blur-3xl"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-10 right-0 size-96 rounded-full bg-secondary/30 blur-3xl"
        animate={{ y: [0, -25, 0] }}
        transition={{ duration: 9, repeat: Infinity, delay: 0.6 }}
      />

      <div className="relative z-10 mt-4 overflow-hidden border-y border-glass-border/60 py-3">
        <div className="flex animate-marquee whitespace-nowrap">
          <MarqueeTrack />
          <MarqueeTrack />
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 w-full grid lg:grid-cols-[1.4fr_1fr] gap-10 items-center mt-10">
        <div>
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold leading-[0.95]">
            Designing products that feel unmistakably alive.
          </h1>

          <p className="mt-6 text-lg text-muted-foreground max-w-xl">
            I'm Abdul Rafay — a full-stack developer building fast and modern web apps.
          </p>

          <div className="mt-8 flex gap-4 flex-wrap">
            <button
              onClick={() => scrollTo("projects")}
              className="px-6 py-3 rounded-full bg-gradient-primary text-white shadow-glow hover:scale-105 transition"
            >
              View Work
            </button>

            <button
              onClick={() => scrollTo("contact")}
              className="px-6 py-3 rounded-full glass hover:bg-white/10 transition"
            >
              Get In Touch
            </button>

            <a
              href="/src/assets/abdul_rafay_cv_final.pdf"
              download
              className="px-6 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-glow hover:scale-105 transition"
            >
              Download CV
            </a>
          </div>

          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { k: "6+", v: "Years" },
              { k: "40+", v: "Projects" },
              { k: "12", v: "Countries" },
              { k: "100%", v: "Passion" },
            ].map((s) => (
              <div key={s.v} className="glass rounded-2xl p-4">
                <div className="text-2xl font-bold text-gradient">{s.k}</div>
                <div className="text-xs text-muted-foreground">{s.v}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="hidden lg:flex justify-center">
          <Cube3D ref={cubeWrap} rotX={rotX} rotY={rotY} />
        </div>
      </div>

      <div className="relative z-10 mt-12 overflow-hidden border-y border-glass-border/60 py-3">
        <div className="flex animate-marquee-reverse whitespace-nowrap">
          <MarqueeTrack outline />
          <MarqueeTrack outline />
        </div>
      </div>
    </section>
  );
}

function MarqueeTrack({ outline = false }: { outline?: boolean }) {
  return (
    <div className="flex gap-10 pr-10">
      {marqueeWords.concat(marqueeWords).map((w, i) => (
        <span key={i} className="text-5xl font-bold">
          {w}
        </span>
      ))}
    </div>
  );
}

const Cube3D = ({ ref, rotX, rotY }: any) => {
  const faces = [
    "ABDUL",
    "RAFAY",
  ];

  return (
    <div className="relative" style={{ perspective: "1200px" }}>
      <motion.div
        ref={ref}
        className="relative size-[290px]"
        style={{
          transformStyle: "preserve-3d",
          rotateX: rotX,
          rotateY: rotY,
        }}
      >
        {faces.map((f, i) => (
          <div
            key={i}
            className="absolute inset-0 flex items-center justify-center rounded-2xl bg-gradient-to-br from-primary/40 to-secondary/30 border border-white/10 text-4xl font-bold"
            style={{
              transform: [`translateZ(120px)`, `rotateY(${i * 60}deg)`].join(" "),
            }}
          >
            {f}
          </div>
        ))}
      </motion.div>
    </div>
  );
};