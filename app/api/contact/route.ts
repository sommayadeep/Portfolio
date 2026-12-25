import { database } from "../../../lib/db";
import { enquiry } from "../../../lib/form";
import { createHash } from "node:crypto";
const hash = (s: string) => createHash("sha256").update(s).digest("hex");
const fail = (error: string, status = 400) =>
  Response.json({ error }, { status });
export async function POST(req: Request) {
  if (
    !req.headers.get("content-type")?.startsWith("application/json") ||
    Number(req.headers.get("content-length")) > 25000
  )
    return fail("Invalid request");
  const raw = await req.text();
  if (raw.length > 20000) return fail("Message too long");
  const input = await Promise.resolve()
    .then(() => JSON.parse(raw))
    .catch(() => null);
  const result = enquiry.safeParse(input);
  if (!result.success || input.website)
    return fail("Please check your details.");
  if (
    typeof input.token !== "string" ||
    !input.token ||
    input.token.length > 2048
  )
    return fail("Complete verification.");
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (
    !secret ||
    (process.env.NODE_ENV === "production" && /^[123]x0{10}/.test(secret))
  )
    return fail("Verification unavailable. Please email directly.", 503);
  try {
    const db = database();
    const ip =
      req.headers.get("x-vercel-forwarded-for") ||
      req.headers.get("x-real-ip") ||
      "local";
    const limit = await db.rpc("admit", { k: hash(ip) });
    if (limit.error) throw Error();
    if (!limit.data) return fail("Try again in 15 minutes.", 429);
    const check = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        body: new URLSearchParams({ secret, response: input.token }),
        signal: AbortSignal.timeout(8000),
      },
    );
    const verification = await check.json();
    if (
      !check.ok ||
      verification.success !== true ||
      verification.action !== "contact" ||
      verification.hostname !== new URL(req.url).hostname
    )
      return fail("Verification expired or failed. Try again.", 403);
    const body = result.data;
    const saved = await db.rpc("receive", {
      body,
      fingerprint_key: hash(JSON.stringify(body).toLowerCase()),
    });
    if (saved.error) throw Error();
    if (!saved.data) return fail("Already received. No need to resend.", 409);
    let provider: string | null = null;
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: "Bearer " + process.env.RESEND_API_KEY,
          "Content-Type": "application/json",
          "Idempotency-Key": saved.data,
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL,
          to: [process.env.CONTACT_EMAIL],
          reply_to: body.email,
          subject: "Portfolio enquiry from " + body.name,
          text: Object.entries(body)
            .map(([k, v]) => k + " — " + v)
            .join("\n"),
        }),
        signal: AbortSignal.timeout(8000),
      });
      if (res.ok) provider = (await res.json()).id || null;
    } catch {}
    await db
      .from("notification_logs")
      .update({
        state: provider ? "accepted" : "failed",
        provider_id: provider,
      })
      .eq("enquiry", saved.data);
    return Response.json({ ok: true }, { status: 201 });
  } catch {
    return fail("Could not confirm receipt. Please email directly.", 503);
  }
}
