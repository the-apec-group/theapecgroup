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
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024;
const ALLOWED_MIME_TYPES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);
const ALLOWED_EXTENSIONS = /\.(pdf|doc|docx)$/i;
const CAREERS_FORMSPREE_URL = "https://formspree.io/f/movljlyj";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const userAgent = request.headers.get("user-agent") || null;
  const { allowed, retryAfterSeconds } = checkRateLimit(`apec-careers:${ip}`, 3, 60_000);

  if (!allowed) {
    return NextResponse.json(
      { error: `Too many requests. Please wait ${retryAfterSeconds}s and try again.` },
      { status: 429, headers: { "Retry-After": String(retryAfterSeconds) } },
    );
  }

  let incoming: FormData;
  try {
    incoming = await request.formData();
  } catch {
    return NextResponse.json({ error: "Invalid multipart form payload." }, { status: 400 });
  }

  const name = String(incoming.get("name") ?? "").trim();
  const email = String(incoming.get("email") ?? "").trim();
  const phone = String(incoming.get("phone") ?? "").trim();
  const department = String(incoming.get("department") ?? "").trim();
  const message = String(incoming.get("message") ?? "").trim();
  const resumeEntry = incoming.get("resume");

  // 1. Honeypot trap
  const gotcha = String(incoming.get("_gotcha") ?? "").trim();
  const website = String(incoming.get("website") ?? "").trim();
  if (gotcha.length > 0 || website.length > 0) {
    await reportToEnterpriseIntake({
      site: "theapecgroup.com",
      formName: "careers",
      formspreeUrl: CAREERS_FORMSPREE_URL,
      status: "spam",
      spamReason: "honeypot",
      forwardedToFormspree: false,
      senderName: name || null,
      senderEmail: email || null,
      senderPhone: phone || null,
      subject: department || null,
      message: message || null,
      payload: { name, email, phone, department, message },
      ipAddress: ip,
      userAgent,
    });
    return NextResponse.json({ ok: true });
  }

  // 2. Client JS token + minimum fill-time trap
  const jsToken = String(incoming.get("_jsToken") ?? "");
  const elapsedMs = Number(incoming.get("_elapsedMs"));
  if (
    jsToken !== CLIENT_JS_TOKEN ||
    !Number.isFinite(elapsedMs) ||
    elapsedMs < MIN_FORM_FILL_MS
  ) {
    await reportToEnterpriseIntake({
      site: "theapecgroup.com",
      formName: "careers",
      formspreeUrl: CAREERS_FORMSPREE_URL,
      status: "spam",
      spamReason: "fast_submit_or_missing_js_token",
      forwardedToFormspree: false,
      senderName: name || null,
      senderEmail: email || null,
      senderPhone: phone || null,
      subject: department || null,
      message: message || null,
      payload: { name, email, phone, department, message },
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
  if (!message || message.length > 2000) {
    return NextResponse.json(
      { error: "Please tell us why you would like to join (max 2,000 characters)." },
      { status: 400 },
    );
  }

  // 3. Anti-spam heuristics
  const suspiciousEmail = isSuspiciousEmail(email);
  const gibberishPayload =
    containsGibberish(name) ||
    containsGibberish(department) ||
    containsGibberish(message);
  if (suspiciousEmail || gibberishPayload) {
    await reportToEnterpriseIntake({
      site: "theapecgroup.com",
      formName: "careers",
      formspreeUrl: CAREERS_FORMSPREE_URL,
      status: "spam",
      spamReason: suspiciousEmail ? "suspicious_email" : "gibberish_payload",
      forwardedToFormspree: false,
      senderName: name,
      senderEmail: email,
      senderPhone: phone || null,
      subject: department || null,
      message,
      payload: { name, email, phone, department, message },
      ipAddress: ip,
      userAgent,
    });
    return NextResponse.json({ ok: true });
  }

  const outbound = new FormData();
  outbound.append("name", name);
  outbound.append("email", email);
  if (phone) outbound.append("phone", phone);
  if (department) outbound.append("department", department);
  outbound.append("message", message);

  let resumeMeta: Record<string, unknown> = {};
  if (resumeEntry instanceof File && resumeEntry.size > 0) {
    if (resumeEntry.size > MAX_FILE_SIZE_BYTES) {
      return NextResponse.json(
        { error: "File size exceeds 5MB limit. Please upload a smaller file." },
        { status: 400 },
      );
    }
    const validExt = ALLOWED_EXTENSIONS.test(resumeEntry.name);
    const validMime =
      !resumeEntry.type ||
      resumeEntry.type === "application/octet-stream" ||
      ALLOWED_MIME_TYPES.has(resumeEntry.type);
    if (!validExt || !validMime) {
      return NextResponse.json(
        { error: "Invalid file format. Please upload a PDF, DOC, or DOCX file." },
        { status: 400 },
      );
    }
    outbound.append("resume", resumeEntry, resumeEntry.name);
    resumeMeta = {
      resumeFileName: resumeEntry.name,
      resumeSizeBytes: resumeEntry.size,
    };
  }

  try {
    const upstream = await fetch(CAREERS_FORMSPREE_URL, {
      method: "POST",
      body: outbound,
      headers: { Accept: "application/json" },
    });

    if (!upstream.ok) {
      return NextResponse.json(
        { error: "Failed to submit application. Please try again later." },
        { status: 502 },
      );
    }

    await reportToEnterpriseIntake({
      site: "theapecgroup.com",
      formName: "careers",
      formspreeUrl: CAREERS_FORMSPREE_URL,
      status: "clean",
      forwardedToFormspree: true,
      senderName: name,
      senderEmail: email,
      senderPhone: phone || null,
      subject: department || null,
      message,
      payload: { name, email, phone, department, message, ...resumeMeta },
      ipAddress: ip,
      userAgent,
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Network error occurred. Please check your connection and try again." },
      { status: 502 },
    );
  }
}
