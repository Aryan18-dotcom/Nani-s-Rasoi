import { NextResponse } from "next/server";
import { config } from "@/lib/config";
import { rateLimit } from "@/lib/rateLimit";
import { inquirySchema } from "@/lib/validation";
import { buildInquiryMessage, waLink } from "@/lib/whatsapp";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function clientIp(req: Request) {
  const fwd = req.headers.get("x-forwarded-for");
  return (fwd?.split(",")[0] ?? req.headers.get("x-real-ip") ?? "unknown").trim();
}

async function forwardToWhatsApp(text: string) {
  const token = process.env.WHATSAPP_CLOUD_TOKEN;
  const phoneId = process.env.WHATSAPP_CLOUD_PHONE_ID;
  if (!token || !phoneId) return false;
  try {
    const res = await fetch(`https://graph.facebook.com/v20.0/${phoneId}/messages`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to: config.contact.whatsapp,
        type: "text",
        text: { body: text },
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function POST(req: Request) {
  // Same-origin only
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (origin && host) {
    try {
      if (new URL(origin).host !== host) {
        return NextResponse.json({ ok: false, error: "forbidden" }, { status: 403 });
      }
    } catch {
      return NextResponse.json({ ok: false, error: "forbidden" }, { status: 403 });
    }
  }

  // Rate limit
  const rl = await rateLimit(clientIp(req));
  if (!rl.ok) {
    return NextResponse.json(
      { ok: false, error: "rate_limited", retryAfter: rl.retryAfter },
      { status: 429, headers: { "Retry-After": String(rl.retryAfter) } }
    );
  }

  // Parse (with size cap)
  let body: unknown;
  try {
    const text = await req.text();
    if (text.length > 6000) return NextResponse.json({ ok: false, error: "too_large" }, { status: 413 });
    body = JSON.parse(text);
  } catch {
    return NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  const parsed = inquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "invalid", issues: parsed.error.flatten().fieldErrors },
      { status: 422 }
    );
  }

  // Honeypot tripped: pretend success so bots learn nothing.
  if (parsed.data.website) return NextResponse.json({ ok: true, waLink: null, delivered: false });

  const { website: _hp, ...data } = parsed.data;
  const message = buildInquiryMessage(data, config.business.name);
  const delivered = await forwardToWhatsApp(message);

  console.log(`[inquiry] type=${data.type} delivered=${delivered} at=${new Date().toISOString()}`);

  return NextResponse.json({
    ok: true,
    delivered,
    waLink: waLink(config.contact.whatsapp, message),
  });
}
