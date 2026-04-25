import { useEffect, useRef, useState, type FormEvent } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { toast } from "sonner";
import { sendContactMessage } from "@/lib/contact";
import { about } from "@/data/portfolio";

export function TalkToMe() {
  const [open, setOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const name = String(fd.get("name") ?? "").trim();
    const email = String(fd.get("email") ?? "").trim();
    const message = String(fd.get("message") ?? "").trim();
    if (!name || !email || !message) return;

    setSending(true);
    try {
      await sendContactMessage({
        name,
        email,
        message,
        source: "talk-widget",
      });
      form.reset();
      toast.success("Message sent — I'll reply soon.");
      setOpen(false);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not send");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 print:hidden">
      {open && (
        <div
          ref={panelRef}
          className="mb-3 w-[min(92vw,360px)] glass-strong rounded-3xl shadow-glass border border-white/10 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300"
        >
          <div className="px-5 py-4 bg-gradient-primary text-primary-foreground flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold">Talk to me</p>
              <p className="text-[11px] opacity-80">Usually replies within a day</p>
            </div>
            <button
              type="button"
              aria-label="Close"
              onClick={() => setOpen(false)}
              className="rounded-full p-1.5 hover:bg-white/15 transition-smooth"
            >
              <X size={16} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-5 space-y-3">
            <input
              name="name"
              required
              maxLength={100}
              placeholder="Your name"
              className="w-full glass rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
            <input
              name="email"
              type="email"
              required
              maxLength={255}
              placeholder="Email"
              className="w-full glass rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
            <textarea
              name="message"
              required
              rows={4}
              maxLength={2000}
              placeholder="What's up?"
              className="w-full glass rounded-xl px-3 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
            <button
              type="submit"
              disabled={sending}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-primary text-primary-foreground px-4 py-2.5 text-sm font-medium shadow-glow hover:scale-[1.02] transition-smooth disabled:opacity-60 disabled:hover:scale-100"
            >
              {sending ? "Sending…" : (<><Send size={14} /> Send</>)}
            </button>
            <p className="text-[11px] text-muted-foreground text-center">
              or email{" "}
              <a href={`mailto:${about.email}`} className="text-gradient font-medium">
                {about.email}
              </a>
            </p>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close chat" : "Open chat"}
        className="group relative inline-flex h-14 w-14 items-center justify-center rounded-full bg-gradient-primary text-primary-foreground shadow-glow hover:scale-110 transition-smooth"
      >
        <span className="absolute inset-0 rounded-full bg-gradient-primary blur-xl opacity-60 group-hover:opacity-90 transition-opacity" />
        <span className="relative">
          {open ? <X size={22} /> : <MessageCircle size={22} />}
        </span>
        {!open && (
          <span className="absolute -top-0.5 -right-0.5 h-3 w-3 rounded-full bg-emerald-400 ring-2 ring-background animate-pulse" />
        )}
      </button>
    </div>
  );
}