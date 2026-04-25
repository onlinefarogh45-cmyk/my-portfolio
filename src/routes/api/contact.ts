import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

const ContactSchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(255),
  company: z.string().trim().max(150).optional().or(z.literal("")),
  subject: z.string().trim().max(200).optional().or(z.literal("")),
  message: z.string().trim().min(1).max(2000),
  source: z.enum(["contact-form", "contact-page", "talk-widget"]).default("contact-form"),
});

export const Route = createFileRoute("/api/contact")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let body: unknown;
        try {
          body = await request.json();
        } catch {
          return Response.json({ error: "Invalid JSON" }, { status: 400 });
        }

        const parsed = ContactSchema.safeParse(body);
        if (!parsed.success) {
          return Response.json(
            { error: "Validation failed", details: parsed.error.flatten() },
            { status: 400 },
          );
        }

        const { name, email, company, subject, message, source } = parsed.data;
        const userAgent = request.headers.get("user-agent") ?? null;

        const { error } = await supabaseAdmin.from("contact_messages").insert({
          name,
          email,
          company: company || null,
          subject: subject || null,
          message,
          source,
          user_agent: userAgent,
        });

        if (error) {
          console.error("contact_messages insert failed", error);
          return Response.json({ error: "Could not save message" }, { status: 500 });
        }

        return Response.json({ ok: true });
      },
    },
  },
});