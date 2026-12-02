import { NextResponse } from "next/server";
import { CONTACT_EMAIL } from "@/lib/constants";
import {
  isAllowedPlan,
  quoteEmailText,
  quoteFromFormData,
  validateQuote,
  type QuoteInput,
} from "@/lib/quote";

export const runtime = "nodejs";

const DEFAULT_FROM = "AEROVENTIS <devis@aeroventis.ma>";

function emailConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY?.trim());
}

function sameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).host === new URL(request.url).host;
  } catch {
    return false;
  }
}

function safeFilename(name: string): string {
  const base = name.split(/[/\\]/).pop() ?? "plan";
  const cleaned = base.replace(/[^a-zA-Z0-9._-]+/g, "_").replace(/^\.+/, "").slice(0, 80);
  return cleaned || "plan";
}

type PlanFile = { filename: string; base64: string };

async function readPlan(entry: FormDataEntryValue | null): Promise<{ ok: true; file: PlanFile | null } | { ok: false }> {
  if (!(entry instanceof File) || entry.size === 0) return { ok: true, file: null };
  if (!isAllowedPlan(entry)) return { ok: false };
  const bytes = Buffer.from(await entry.arrayBuffer());
  return {
    ok: true,
    file: { filename: safeFilename(entry.name), base64: bytes.toString("base64") },
  };
}

function quoteRecipient(): string {
  return process.env.QUOTE_TO_EMAIL?.trim() || CONTACT_EMAIL;
}

function quoteSender(): string {
  return process.env.QUOTE_FROM_EMAIL?.trim() || DEFAULT_FROM;
}

async function sendWithResend(apiKey: string, quote: QuoteInput, plan: PlanFile | null): Promise<boolean> {
  const payload: Record<string, unknown> = {
    from: quoteSender(),
    to: [quoteRecipient()],
    subject: `Demande de devis — ${quote.name} — ${quote.city}`,
    text: quoteEmailText(quote, plan?.filename ?? null),
  };
  if (plan) {
    payload.attachments = [{ filename: plan.filename, content: plan.base64 }];
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
    if (!response.ok) {
      const detail = await response.text();
      console.error("[devis] Resend refused the message", response.status, detail.slice(0, 500));
      return false;
    }
    return true;
  } catch (error) {
    console.error("[devis] Resend request failed", error instanceof Error ? error.message : "unknown");
    return false;
  }
}

export function GET() {
  return NextResponse.json(
    { emailConfigured: emailConfigured() },
    { headers: { "Cache-Control": "no-store" } },
  );
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) {
    return NextResponse.json({ ok: false, error: "validation" }, { status: 400 });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ ok: false, error: "validation" }, { status: 400 });
  }

  if (String(form.get("company") ?? "").trim()) {
    return NextResponse.json({ ok: true, delivery: "email" });
  }

  const quote = quoteFromFormData(form);
  const fields = validateQuote(quote);
  if (fields.length > 0) {
    return NextResponse.json({ ok: false, error: "validation", fields }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return NextResponse.json({ ok: true, delivery: "whatsapp" });
  }

  const plan = await readPlan(form.get("plan"));
  if (!plan.ok) {
    return NextResponse.json({ ok: false, error: "validation", fields: ["plan"] }, { status: 400 });
  }

  const sent = await sendWithResend(apiKey, quote, plan.file);
  return NextResponse.json({ ok: true, delivery: sent ? "email" : "whatsapp" });
}
