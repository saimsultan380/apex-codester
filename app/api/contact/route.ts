import { contactSchema } from "@/lib/contact";
import { Resend } from "resend";

const hits = new Map<string, number[]>();

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < 10 * 60 * 1000);
  if (recent.length >= 5) {
    return Response.json(
      { error: "Too many notes from this network. Try again shortly." },
      { status: 429 },
    );
  }
  recent.push(now);
  hits.set(ip, recent);

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return Response.json({ error: "The brief could not be read." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(json);
  if (!parsed.success) {
    return Response.json({ error: "Check the fields and try again." }, { status: 400 });
  }

  if (parsed.data.companyWebsite) {
    return Response.json({ ok: true });
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO;
  const from = process.env.RESEND_FROM;
  if (!key || !to || !from) {
    return Response.json(
      { error: "Email is not configured yet. The brief was not sent." },
      { status: 503 },
    );
  }

  const { name, email, message, interests, budget, timeline, smsConsent } = parsed.data;
  const resend = new Resend(key);
  const sent = await resend.emails.send({
    from,
    to,
    replyTo: email,
    subject: `Enquiry from ${name}`,
    text: [
      `Name: ${name}`,
      `Email: ${email}`,
      `Interests: ${interests.join(", ")}`,
      `Budget: ${budget}`,
      `Timeline: ${timeline}`,
      `SMS consent: ${smsConsent ? "yes" : "no"}`,
      "",
      message,
    ].join("\n"),
  });

  if (sent.error) {
    return Response.json({ error: "The brief could not be sent." }, { status: 502 });
  }

  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (webhook) {
    await fetch(webhook, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name, email, message, interests, budget, timeline, smsConsent }),
    }).catch(() => undefined);
  }

  return Response.json({ ok: true });
}
