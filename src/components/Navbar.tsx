import { useEffect, useState } from "react";
import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/ThemeToggle";

const sections = [{ id: "about", label: "Intro" }];

const pages = [
  { to: "/services", label: "Services" },
  { to: "/process", label: "Process" },
  { to: "/projects", label: "Projects" },
  { to: "/skills", label: "Skills" },
  { to: "/about", label: "About" },
  { to: "/uses", label: "Uses" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const { location } = useRouterState();
  const onHome = location.pathname === "/";

  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      const delta = y - lastY;
      // Only react after passing the navbar zone, ignore tiny jitters
      if (y > 80 && delta > 6) setHidden(true);
      else if (delta < -6 || y < 80) setHidden(false);
      lastY = y;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goToSection = (id: string) => {
    setOpen(false);
    if (onHome) {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      navigate({ to: "/", hash: id });
    }
  };

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-[transform,padding] duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]",
        scrolled ? "py-3" : "py-5",
        hidden && !open ? "-translate-y-[140%]" : "translate-y-0"
      )}
    >
      <div className="mx-auto max-w-6xl px-4">
        <nav
          className={cn(
            "flex items-center justify-between rounded-full px-5 py-3 transition-smooth",
            scrolled ? "glass-strong shadow-glass" : "glass"
          )}
        >
          <Link to="/" className="flex items-center gap-2 group">
            <span className="size-8 rounded-full bg-gradient-primary shadow-glow grid place-items-center font-display font-bold text-primary-foreground">
              AR
            </span>
            <span className="font-display font-semibold tracking-tight hidden sm:inline">
              Abdul<span className="text-primary"></span>Rafay
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {sections.map((s) => (
              <button
                key={s.id}
                onClick={() => goToSection(s.id)}
                className="px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground transition-smooth rounded-full hover:bg-white/5"
              >
                {s.label}
              </button>
            ))}
            {pages.map((p) => (
              <Link
                key={p.to}
                to={p.to}
                className="px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground transition-smooth rounded-full hover:bg-white/5"
                activeProps={{ className: "text-foreground" }}
              >
                {p.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <ThemeToggle />
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-primary text-primary-foreground px-4 py-2 text-sm font-medium shadow-glow hover:scale-105 transition-smooth"
            >
              Let's talk
            </Link>
          </div>

          <button
            className="md:hidden p-2 text-foreground"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? (
                <path d="M6 6l12 12M6 18L18 6" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </nav>

        {open && (
          <div className="md:hidden mt-2 glass-strong rounded-3xl p-3 shadow-glass animate-fade-up">
            <div className="flex flex-col">
              {sections.map((s) => (
                <button
                  key={s.id}
                  onClick={() => goToSection(s.id)}
                  className="text-left px-4 py-3 rounded-2xl text-sm text-muted-foreground hover:text-foreground hover:bg-white/5 transition-smooth"
                >
                  {s.label}
                </button>
              ))}
              {pages.map((p) => (
                <Link
                  key={p.to}
                  to={p.to}
                  onClick={() => setOpen(false)}
                  className="px-4 py-3 rounded-2xl text-sm text-muted-foreground hover:text-foreground hover:bg-white/5 transition-smooth"
                >
                  {p.label}
                </Link>
              ))}
            </div>
            <div className="px-2 pt-3 pb-1 flex items-center justify-between border-t border-glass-border mt-2">
              <span className="text-xs text-muted-foreground">Theme</span>
              <ThemeToggle />
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
