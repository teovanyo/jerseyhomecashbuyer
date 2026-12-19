import { NextResponse } from "next/server";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type LeadPayload = {
  name?: string;
  phone?: string;
  email?: string;
  address?: string;
  city?: string;
  state?: string;
  county?: string;
  propertyType?: string;
  timeline?: string;
  condition?: string;
  askingPrice?: string;
  message?: string;
  consent?: string;
  source?: string;
  variant?: string;
  website?: string;
};

const hits = new Map<string, { count: number; reset: number }>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 8;

function rateLimited(ip: string) {
  const now = Date.now();
  const cur = hits.get(ip);
  if (!cur || cur.reset < now) {
    hits.set(ip, { count: 1, reset: now + WINDOW_MS });
    return false;
  }
  cur.count += 1;
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (v.reset < now) hits.delete(k);
  }
  return cur.count > MAX_PER_WINDOW;
}

function clean(s: unknown, max = 500) {
  return String(s ?? "").replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max);
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c] as string));
}

export async function POST(req: Request) {
  const ip = (req.headers.get("cf-connecting-ip") || req.headers.get("x-forwarded-for") || "local").split(",")[0].trim();
  if (rateLimited(ip)) {
    return NextResponse.json({ error: "Too many requests. Please wait a few minutes and try again." }, { status: 429 });
  }

  let raw: LeadPayload;
  try {
    raw = (await req.json()) as LeadPayload;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: silently accept bot submissions without storing or emailing.
  if (raw.website) return NextResponse.json({ ok: true });

  const lead = {
    id: crypto.randomUUID(),
    receivedAt: new Date().toISOString(),
    name: clean(raw.name, 120),
    phone: clean(raw.phone, 40),
    email: clean(raw.email, 160).toLowerCase(),
    address: clean(raw.address, 200),
    city: clean(raw.city, 100),
    state: "NJ",
    county: clean(raw.county, 80),
    propertyType: clean(raw.propertyType, 80),
    timeline: clean(raw.timeline, 80),
    condition: clean(raw.condition, 120),
    askingPrice: clean(raw.askingPrice, 40),
    message: clean(raw.message, 2500),
    consent: raw.consent === "yes" ? "yes" : "no",
    source: clean(raw.source, 300),
    variant: clean(raw.variant, 20),
  };

  const phoneDigits = lead.phone.replace(/\D/g, "");
  if (lead.name.length < 2) return NextResponse.json({ error: "Please enter your full name." }, { status: 400 });
  if (phoneDigits.length < 10) return NextResponse.json({ error: "Please enter a valid 10-digit phone number." }, { status: 400 });
  if (lead.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(lead.email)) {
    return NextResponse.json({ error: "Please enter a valid email address or leave it blank." }, { status: 400 });
  }
  if (lead.address.length < 4) return NextResponse.json({ error: "Please enter the property address." }, { status: 400 });
  if (lead.city.length < 2) return NextResponse.json({ error: "Please enter the city or township." }, { status: 400 });
  if (lead.consent !== "yes") return NextResponse.json({ error: "Please check the consent box so we can contact you." }, { status: 400 });

  const leadsFile = process.env.LEADS_FILE || path.join(process.cwd(), "data", "leads.jsonl");
  let stored = false;
  try {
    await mkdir(path.dirname(leadsFile), { recursive: true });
    await appendFile(leadsFile, JSON.stringify(lead) + "\n", "utf8");
    stored = true;
  } catch (err) {
    console.error("lead_store_failed", err);
  }

  let emailed = false;
  const resendKey = process.env.RESEND_API_KEY;
  const notify = process.env.LEAD_NOTIFY_EMAIL || "teo@stealthagents.com";
  const from = process.env.LEADS_FROM_EMAIL || "Jersey Home Cash Buyer <support@stealthagents.com>";
  if (resendKey) {
    const subject = `New seller lead: ${lead.name} - ${lead.city || lead.address}${lead.propertyType ? ` (${lead.propertyType})` : ""}`;
    const rows: [string, string][] = [
      ["Name", lead.name],
      ["Phone", lead.phone],
      ["Email", lead.email || "(not provided)"],
      ["Property address", lead.address],
      ["City / township", lead.city],
      ["County", lead.county || "(not provided)"],
      ["Property type", lead.propertyType || "(not provided)"],
      ["Timeline", lead.timeline || "(not provided)"],
      ["Condition", lead.condition || "(not provided)"],
      ["Price in mind", lead.askingPrice || "(not provided)"],
      ["Message", lead.message || "(none)"],
      ["Consent", lead.consent],
      ["Source page", lead.source],
      ["Form variant", lead.variant || "(not provided)"],
      ["Lead ID", lead.id],
      ["Received", lead.receivedAt],
    ];
    const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
    const html = `<h2 style="font-family:Arial,sans-serif;color:#0a1d37">New Jersey seller lead</h2><table cellpadding="6" cellspacing="0" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">${rows
      .map(([k, v]) => `<tr><td style="background:#f7f3ea;font-weight:bold;vertical-align:top;white-space:nowrap">${escapeHtml(k)}</td><td>${escapeHtml(v).replace(/\n/g, "<br>")}</td></tr>`)
      .join("")}</table>`;
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from,
          to: [notify],
          subject,
          text,
          html,
          ...(lead.email ? { reply_to: lead.email } : {}),
        }),
      });
      emailed = res.ok;
      if (!res.ok) console.error("lead_email_failed", res.status, await res.text().catch(() => ""));
    } catch (err) {
      console.error("lead_email_error", err);
    }
  }

  if (!stored && !emailed) {
    return NextResponse.json({ error: "We could not save your request. Please try again in a moment." }, { status: 500 });
  }
  return NextResponse.json({ ok: true, id: lead.id });
}

export async function GET() {
  return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
}
