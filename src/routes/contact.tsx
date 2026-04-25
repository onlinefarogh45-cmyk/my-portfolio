import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";
import { about } from "@/data/portfolio";
import { toast } from "sonner";
import { sendContactMessage } from "@/lib/contact";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Abdul Rafay" },
      {
        name: "description",
        content:
          "Get in touch about a project, partnership, or just to say hi. I reply within 24 hours.",
      },
      { property: "og:title", content: "Contact — Abdul Rafay" },
      {
        property: "og:description",
        content: "Tell me about your project — I reply within 24 hours.",
      },
    ],
  }),
  component: ContactPage,
});

const reasons = [
  { k: "Product build", v: "Greenfield apps, MVPs, redesigns" },
  { k: "Design system", v: "Tokens, components, governance" },
  { k: "Audit / advisory", v: "Code review, architecture, hiring" },
  { k: "Just a hello", v: "Always happy to chat" },
];

function ContactPage() {
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    setSending(true);
    try {
      await sendContactMessage({
        name: String(fd.get("name") ?? ""),
        email: String(fd.get("email") ?? ""),
        company: String(fd.get("company") ?? ""),
        subject: String(fd.get("subject") ?? ""),
        message: String(fd.get("message") ?? ""),
        source: "contact-page",
      });
      form.reset();
      toast.success("Message sent — I'll reply within 24h.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not send");
    } finally {
      setSending(false);
    }
  };

  return (
    <SiteShell>
      <section className="pt-32 pb-16">
        <div className="mx-auto max-w-6xl px-4">
          <p className="text-xs uppercase tracking-[0.2em] text-primary font-medium">Contact</p>
          <h1 className="mt-3 font-display text-5xl md:text-7xl font-bold tracking-tight">
            Let's make <span className="text-gradient">something</span>.
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
            Tell me a bit about what you're working on. I read every message and reply within a
            day, usually less.
          </p>

          <div className="mt-14 grid lg:grid-cols-[1fr_1.2fr] gap-8 items-start">
            <div className="space-y-6">
              <div className="glass-strong rounded-3xl p-8 shadow-glass">
                <h2 className="font-display text-xl font-semibold">Email</h2>
                <a
                  href={`mailto:${about.email}`}
                  className="mt-3 inline-flex text-lg font-medium text-gradient"
                >
                  {about.email}
                </a>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href={about.social.github} className="glass rounded-full px-4 py-2 text-sm hover:bg-white/10 transition-smooth">GitHub</a>
                  <a href={about.social.linkedin} className="glass rounded-full px-4 py-2 text-sm hover:bg-white/10 transition-smooth">LinkedIn</a>
                  <a href={about.social.twitter} className="glass rounded-full px-4 py-2 text-sm hover:bg-white/10 transition-smooth">Twitter</a>
                </div>
              </div>

              <div className="glass-strong rounded-3xl p-8 shadow-glass">
                <h2 className="font-display text-xl font-semibold">What I'm available for</h2>
                <ul className="mt-5 space-y-4">
                  {reasons.map((r) => (
                    <li key={r.k} className="flex items-start gap-3">
                      <span className="mt-1 size-2 rounded-full bg-gradient-primary shadow-glow shrink-0" />
                      <div>
                        <p className="font-medium">{r.k}</p>
                        <p className="text-sm text-muted-foreground">{r.v}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="glass-strong rounded-3xl p-8 shadow-glass space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Your name" name="name" required />
                <Field label="Email" name="email" type="email" required />
              </div>
              <Field label="Company (optional)" name="company" />
              <Field label="Subject" name="subject" />
              <div>
                <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  required
                  rows={7}
                  maxLength={2000}
                  className="w-full glass rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                />
              </div>
              <button
                type="submit"
                disabled={sending}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-primary text-primary-foreground px-6 py-3 font-medium shadow-glow hover:scale-105 transition-smooth disabled:opacity-60 disabled:hover:scale-100"
              >
                {sending ? "Sending…" : "Send message"}
              </button>
            </form>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

function Field({
  label,
  ...props
}: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-2">
        {label}
      </label>
      <input
        {...props}
        maxLength={props.maxLength ?? 200}
        className="w-full glass rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
      />
    </div>
  );
}
