import { NextResponse } from "next/server";
import { reportToEnterpriseIntake } from "@/lib/enterpriseIntake";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";
import {
  CLIENT_JS_TOKEN,
  MIN_FORM_FILL_MS,
  containsGibberish,
  isSuspiciousEmail,
} from "@/lib/spamFilter";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ALLOWED_FORMSPREE_ENDPOINTS: Record<string, string> = {
  "https://formspree.io/f/mqabwyre": "contact",
  "https://formspree.io/f/mvgrloby": "canopy-imaging-solutions",
  "https://formspree.io/f/mpwrbzjk": "environmental-compliance-solutions",
  "https://formspree.io/f/xkgbynqy": "gas-station-construction",
  "https://formspree.io/f/xwpbdndg": "gas-station-electrical",
  "https://formspree.io/f/mkgbynvy": "gas-station-financing",
};

const DEFAULT_FORMSPREE_URL = "https://formspree.io/f/mqabwyre";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const userAgent = request.headers.get("user-agent") || null;
  const { allowed, retryAfterSeconds } = checkRateLimit(`apec-contact:${ip}`, 3, 60_000);

  if (!allowed) {
    return NextResponse.json(
      { error: `Too many requests. Please wait ${retryAfterSeconds}s and try again.` },
      { status: 429, headers: { "Retry-After": String(retryAfterSeconds) } },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const requestedUrl =
    typeof body.formspreeUrl === "string" && body.formspreeUrl.trim()
      ? body.formspreeUrl.trim()
      : DEFAULT_FORMSPREE_URL;

  const formName = ALLOWED_FORMSPREE_ENDPOINTS[requestedUrl];
  if (!formName) {
    return NextResponse.json({ error: "Invalid form endpoint." }, { status: 400 });
  }

  const cleanStr = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  const name = cleanStr(body.name);
  const email = cleanStr(body.email);
  const phone = cleanStr(body.phone);
  const message = cleanStr(body.message);

  // 1. Honeypot trap
  const gotcha = cleanStr(body._gotcha);
  const website = cleanStr(body.website);
  if (gotcha.length > 0 || website.length > 0) {
    await reportToEnterpriseIntake({
      site: "theapecgroup.com",
      formName,
      formspreeUrl: requestedUrl,
      status: "spam",
      spamReason: "honeypot",
      forwardedToFormspree: false,
      senderName: name || null,
      senderEmail: email || null,
      senderPhone: phone || null,
      message: message || null,
      payload: { name, email, phone, message },
      ipAddress: ip,
      userAgent,
    });
    return NextResponse.json({ ok: true });
  }

  // 2. Client JS token + minimum fill-time trap
  const jsToken = typeof body._jsToken === "string" ? body._jsToken : "";
  const elapsedMs =
    typeof body._elapsedMs === "number" ? body._elapsedMs : Number(body._elapsedMs);
  if (
    jsToken !== CLIENT_JS_TOKEN ||
    !Number.isFinite(elapsedMs) ||
    elapsedMs < MIN_FORM_FILL_MS
  ) {
    await reportToEnterpriseIntake({
      site: "theapecgroup.com",
      formName,
      formspreeUrl: requestedUrl,
      status: "spam",
      spamReason: "fast_submit_or_missing_js_token",
      forwardedToFormspree: false,
      senderName: name || null,
      senderEmail: email || null,
      senderPhone: phone || null,
      message: message || null,
      payload: { name, email, phone, message },
      ipAddress: ip,
      userAgent,
    });
    return NextResponse.json({ ok: true });
  }

  if (!name || name.length < 2 || name.length > 100) {
    return NextResponse.json(
      { error: "Please provide your name (2–100 characters)." },
      { status: 400 },
    );
  }
  if (!email || email.length > 150 || !EMAIL_REGEX.test(email)) {
    return NextResponse.json(
      { error: "Please provide a valid email address." },
      { status: 400 },
    );
  }
  if (phone.length > 30) {
    return NextResponse.json(
      { error: "Phone number must be 30 characters or fewer." },
      { status: 400 },
    );
  }
  if (!message || message.length > 2000) {
    return NextResponse.json(
      { error: "Please include a message (max 2,000 characters)." },
      { status: 400 },
    );
  }

  // 3. Anti-spam payload heuristics
  const suspiciousEmail = isSuspiciousEmail(email);
  const gibberishPayload = containsGibberish(name) || containsGibberish(message);
  if (suspiciousEmail || gibberishPayload) {
    await reportToEnterpriseIntake({
      site: "theapecgroup.com",
      formName,
      formspreeUrl: requestedUrl,
      status: "spam",
      spamReason: suspiciousEmail ? "suspicious_email" : "gibberish_payload",
      forwardedToFormspree: false,
      senderName: name,
      senderEmail: email,
      senderPhone: phone || null,
      message,
      payload: { name, email, phone, message },
      ipAddress: ip,
      userAgent,
    });
    return NextResponse.json({ ok: true });
  }

  const outboundPayload = { name, email, phone, message };

  try {
    const upstream = await fetch(requestedUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(outboundPayload),
    });

    if (!upstream.ok) {
      return NextResponse.json(
        { error: "Something went wrong. Please try again or call us directly." },
        { status: 502 },
      );
    }

    await reportToEnterpriseIntake({
      site: "theapecgroup.com",
      formName,
      formspreeUrl: requestedUrl,
      status: "clean",
      forwardedToFormspree: true,
      senderName: name,
      senderEmail: email,
      senderPhone: phone || null,
      message,
      payload: outboundPayload,
      ipAddress: ip,
      userAgent,
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Something went wrong. Please try again or call us directly." },
      { status: 502 },
    );
  }
}
