import { useState, type FormEvent } from "react";
import { about } from "@/data/portfolio";
import { SectionHeading } from "./About";
import { toast } from "sonner";
import { sendContactMessage } from "@/lib/contact";

export function Contact() {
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
        subject: String(fd.get("subject") ?? ""),
        message: String(fd.get("message") ?? ""),
        source: "contact-form",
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
    <section id="contact" className="py-24 scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something good."
          viewAllTo="/contact"
          viewAllLabel="Open contact page"
        />

        <div className="mt-12 grid md:grid-cols-[1fr_1.2fr] gap-8 items-start">
          <div className="glass-strong rounded-3xl p-8 shadow-glass">
            <p className="text-muted-foreground leading-relaxed">
              I'm currently taking on a small number of new projects. Tell me a bit about what you're working on
              and I'll get back to you within a day.
            </p>
            <a
              href={`mailto:${about.email}`}
              className="mt-6 inline-flex items-center gap-2 text-lg font-medium text-gradient"
            >
              {about.email}
            </a>
            <div className="mt-8 flex gap-3">
              <a href={about.social.github} className="glass rounded-full px-4 py-2 text-sm hover:bg-white/10 transition-smooth">GitHub</a>
              <a href={about.social.linkedin} className="glass rounded-full px-4 py-2 text-sm hover:bg-white/10 transition-smooth">LinkedIn</a>
              <a href={about.social.twitter} className="glass rounded-full px-4 py-2 text-sm hover:bg-white/10 transition-smooth">Twitter</a>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="glass-strong rounded-3xl p-8 shadow-glass space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Your name" name="name" required />
              <Field label="Email" name="email" type="email" required />
            </div>
            <Field label="Subject" name="subject" />
            <div>
              <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-2">Message</label>
              <textarea
                name="message"
                required
                rows={5}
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
