import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { createToken } from "@/lib/auth";

// Checks the submitted passcode against APP_PASSCODE (server-side env var) and,
// on match, issues a signed session token the client stores in sessionStorage.
//
// Brute-force defense (the app is stateless, so this is best-effort):
//  - every wrong guess waits FAIL_DELAY_MS before answering;
//  - an IP that misses MAX_FAILS times is locked out for LOCKOUT_MS.
// Counts live in this function instance's memory, so a cold start resets them.
// The delay alone caps guessing at ~1/sec per connection; a long passcode is
// still the real protection.

const MAX_FAILS = 5;
const LOCKOUT_MS = 15 * 60 * 1000;
const FAIL_DELAY_MS = 1000;

const failures = new Map<string, { count: number; lockedUntil: number }>();

function clientIp(req: Request): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown"
  );
}

function matches(given: string, expected: string): boolean {
  // Hash both so the comparison is constant-time regardless of length.
  const a = crypto.createHash("sha256").update(given).digest();
  const b = crypto.createHash("sha256").update(expected).digest();
  return crypto.timingSafeEqual(a, b);
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function POST(req: Request) {
  const ip = clientIp(req);
  const now = Date.now();
  const entry = failures.get(ip);

  if (entry && entry.lockedUntil > now) {
    const minutes = Math.ceil((entry.lockedUntil - now) / 60000);
    return NextResponse.json(
      { error: `Too many wrong tries. Try again in ${minutes} min.` },
      { status: 429 },
    );
  }

  const expected = process.env.APP_PASSCODE ?? "";

  let body: { passcode?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }

  if (!expected || typeof body.passcode !== "string" || !matches(body.passcode, expected)) {
    const count = (entry && entry.lockedUntil <= now && entry.count >= MAX_FAILS ? 0 : entry?.count ?? 0) + 1;
    failures.set(ip, { count, lockedUntil: count >= MAX_FAILS ? now + LOCKOUT_MS : 0 });
    await sleep(FAIL_DELAY_MS);
    return NextResponse.json({ error: "Incorrect passcode" }, { status: 401 });
  }

  failures.delete(ip);
  return NextResponse.json({ token: createToken() });
}
