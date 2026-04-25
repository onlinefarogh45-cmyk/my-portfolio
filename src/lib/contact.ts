export type ContactSource = "contact-form" | "contact-page" | "talk-widget";

export interface ContactPayload {
  name: string;
  email: string;
  company?: string;
  subject?: string;
  message: string;
  source: ContactSource;
}

export async function sendContactMessage(payload: ContactPayload) {
  const res = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data?.error ?? "Failed to send message");
  }
  return res.json() as Promise<{ ok: true }>;
}