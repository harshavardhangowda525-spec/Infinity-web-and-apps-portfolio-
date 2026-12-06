import { NextResponse } from "next/server";

type Enquiry = { name: string; email: string; message: string; types: string[] };

function validate(b: unknown): Enquiry | string {
  if (!b || typeof b !== "object") return "Invalid request.";
  const { name, email, message, types } = b as Record<string, unknown>;
  if (typeof name !== "string" || !name.trim() || name.length > 200) return "Enter your name.";
  if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 320) return "Enter a valid email address.";
  if (typeof message !== "string" || message.trim().length < 10 || message.length > 5000) return "Tell us a little more about the project.";
  const t = Array.isArray(types) ? types.filter((x): x is string => typeof x === "string").slice(0, 10) : [];
  return { name: name.trim(), email: email.trim(), message: message.trim(), types: t };
}

/**
 * Receives contact-form enquiries.
 * TODO: forward to the studio inbox (e.g. Resend, Postmark) or save to a database (e.g. Supabase).
 * Until then, enquiries are written to the server log.
 */
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const result = validate(body);
  if (typeof result === "string") return NextResponse.json({ error: result }, { status: 400 });

  console.info("[contact] new enquiry", { ...result, receivedAt: new Date().toISOString() });
  return NextResponse.json({ ok: true });
}
