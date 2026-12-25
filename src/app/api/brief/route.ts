import { NextResponse } from "next/server";
import { parseBriefInput } from "@/lib/brief-input";
import { ownerPartnerBrief } from "@/lib/followup/copy";
import { sendOwnerEmail } from "@/lib/followup/mail";

// Receives the white-label page's "Send a brief" form and emails it to the
// owner. Two ways in: the form's own script sends JSON, and a browser without
// JavaScript posts the form directly and is sent back to the form's page.
//
// Privacy: the answers only go into that one email. They are never stored,
// logged, put in a link or sent to analytics. Error logs name the failure only.

const MAX_BODY_BYTES = 20_000;

// Best effort and per server instance, the same idea as /api/lead.
const WINDOW_MS = 60_000;
const MAX_REQUESTS = 5;
const requestsByIp = new Map<string, number[]>();

function isRateLimited(request: Request): boolean {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || request.headers.get("x-real-ip");
  if (!ip) return false; // Always the case in local development.
  const now = Date.now();
  const recent = (requestsByIp.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  requestsByIp.set(ip, recent);
  return recent.length > MAX_REQUESTS;
}

export async function POST(request: Request) {
  const isJson = (request.headers.get("content-type") ?? "").includes("application/json");

  // JSON for the script, a page for everyone else. The link only ever carries
  // one fixed word, never an answer.
  const reply = (status: "sent" | "check" | "error", code: number, extra: object = {}) =>
    isJson
      ? NextResponse.json(status === "sent" ? { ok: true } : { error: status, ...extra }, { status: code })
      : new NextResponse(null, { status: 303, headers: { Location: `/white-label/brief?status=${status}` } });

  if (isRateLimited(request)) return reply("error", 429);

  let body: unknown;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) return reply("check", 413);
    body = isJson ? JSON.parse(raw) : Object.fromEntries(new URLSearchParams(raw));
  } catch {
    return reply("check", 400);
  }

  const parsed = parseBriefInput(body);
  if ("errors" in parsed) return reply("check", 400, { errors: parsed.errors });

  // "Sent" is only ever said when the email service has taken the email. The log
  // holds its id there, so a missing brief can be looked up in Resend.
  const id = await sendOwnerEmail(ownerPartnerBrief(parsed.value, parsed.suspect), undefined, parsed.value.email);
  if (id) console.info("A partner brief was handed to Resend:", id);
  return id ? reply("sent", 200) : reply("error", 502);
}
