// Ye API request validate karti hai, rate limit lagati hai aur Resend se mail bhejti hai.
import { buildOwnerEmail } from "@/lib/ownerEmailTemplate";
import { refundContactToken, reserveContactToken } from "@/lib/rate-limit";

export const runtime = "nodejs";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const disposableDomains = [
  "10minutemail.com", "10minutemail.net", "tempmail.com", "tempmail.net", "temp-mail.org",
  "guerrillamail.com", "guerrillamail.net", "guerrillamail.org", "guerrillamail.biz",
  "guerrillamail.de", "grr.la", "sharklasers.com", "mailinator.com", "yopmail.com",
  "throwawaymail.com", "getnada.com", "maildrop.cc", "tempr.email", "dispostable.com",
];
function json(data, status = 200, headers = {}) {
  return Response.json(data, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

function isDisposable(email) {
  const domain = email.toLowerCase().split("@").pop();
  return disposableDomains.some((blocked) => domain === blocked || domain.endsWith(`.${blocked}`));
}

async function sendResendEmail(email) {
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(email),
      cache: "no-store",
    });
    const result = await response.json().catch(() => ({}));
    return { ok: response.ok, status: response.status, result };
  } catch (error) {
    return {
      ok: false,
      status: 0,
      result: { message: error instanceof Error ? error.message : "Unknown Resend network error." },
    };
  }
}

function logMailFailure(kind, result) {
  console.error(`[contact] ${kind} email was not sent`, {
    status: result.status,
    error: result.result,
  });
}

export async function POST(request) {
  let input;
  try {
    input = await request.json();
  } catch {
    return json({ success: false, error: "Form data was invalid. Please try again." }, 400);
  }

  if (typeof input?.botcheck === "string" && input.botcheck.trim()) {
    return json({ success: true });
  }

  const name = typeof input?.name === "string" ? input.name.trim() : "";
  const email = typeof input?.email === "string" ? input.email.trim() : "";
  const message = typeof input?.message === "string" ? input.message.trim() : "";

  if (name.length < 2) return json({ success: false, error: "Name must be at least 2 characters long." }, 400);
  if (!emailPattern.test(email)) return json({ success: false, error: "Enter a valid email address." }, 400);
  if (isDisposable(email)) return json({ success: false, error: "Temporary or disposable email addresses are not accepted." }, 400);
  if (message.length < 10) return json({ success: false, error: "Message must be at least 10 characters long." }, 400);
  if (message.length > 2000) return json({ success: false, error: "Message cannot be longer than 2000 characters." }, 400);

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !from || !to) {
    return json({ success: false, error: "The email service is not configured yet. Please try again later." }, 503);
  }

  const forwardedFor = request.headers.get("x-forwarded-for") || "";
  const ip = (request.headers.get("x-real-ip") || forwardedFor.split(",").at(-1) || "unknown").trim();
  const bucketKey = `${email.toLowerCase()}|${ip}`;
  const reservation = reserveContactToken(bucketKey);
  if (!reservation.allowed) {
    return json(
      { success: false, error: "Please wait before sending another message.", tokensRemaining: 0, retryAfterSeconds: reservation.retryAfterSeconds },
      429,
      { "Retry-After": String(reservation.retryAfterSeconds) },
    );
  }

  const sentAt = new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short",
  });
  const subjectName = name.replace(/[\r\n]+/g, " ");
  const ownerContent = buildOwnerEmail({ name, email, message, sentAt });
  const ownerResult = await sendResendEmail({
    from,
    to: [to],
    reply_to: [email],
    subject: `Portfolio se message - ${subjectName}`,
    text: ownerContent.text,
    html: ownerContent.html,
  });

  if (!ownerResult.ok) {
    refundContactToken(bucketKey);
    logMailFailure("Owner", ownerResult);
    return json({ success: false, error: "Message could not be sent. Please try again." }, 502);
  }

  return json({
    success: true,
    tokensRemaining: reservation.tokensRemaining,
    retryAfterSeconds: reservation.retryAfterSeconds,
  });
}
