import { about } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-glass-border mt-24">
      <div className="mx-auto max-w-6xl px-4 py-10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        
        {/* LEFT */}
        <p>
          © {new Date().getFullYear()} {about.name}. Crafted with care.
        </p>

        {/* RIGHT */}
        <div className="flex items-center gap-5">

          <a
            href={about.social.github}
            className="hover:text-foreground transition-smooth"
          >
            GitHub
          </a>

          <a
            href={about.social.linkedin}
            className="hover:text-foreground transition-smooth"
          >
            LinkedIn
          </a>

          <a
            href={about.social.twitter}
            className="hover:text-foreground transition-smooth"
          >
            Twitter
          </a>

          {/* 🔥 CV DOWNLOAD BUTTON */}
          <a
            href="/src/assets/abdul_rafay_cv_final.pdf"
            download
            className="ml-3 px-4 py-1.5 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xs font-medium hover:scale-105 transition"
          >
            Download CV
          </a>

        </div>
      </div>
    </footer>
  );
}