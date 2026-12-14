import { createHash } from "node:crypto";
import { email as recipient } from "../../projects";

const limit = 4;
const windowSeconds = 900;
const incrementWithExpiry = "local n=redis.call('INCR',KEYS[1]); if n==1 then redis.call('EXPIRE',KEYS[1],ARGV[1]); end; return n";
const unavailable = "Online enquiries are currently unavailable. Please use the email link.";

function response(message: string, status: number) {
  return Response.json({ message }, { status });
}

export async function POST(request: Request) {
  if (request.headers.get("sec-fetch-site") === "cross-site") return response("Use the contact form on this site.", 403);
  if (!request.headers.get("content-type")?.startsWith("application/json")) return response("Use the contact form.", 415);
  const reader = request.body?.getReader();
  if (!reader) return response("Enter your project details.", 400);
  const decoder = new TextDecoder();
  let raw = "";
  let size = 0;

  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 24_000) {
        await reader.cancel();
        return response("The enquiry is too long.", 413);
      }
      raw += decoder.decode(value, { stream: true });
    }
    raw += decoder.decode();
  } catch {
    return response("Enter your project details.", 400);
  }

  let data: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("Invalid payload");
    data = parsed as Record<string, unknown>;
  } catch {
    return response("Enter your project details.", 400);
  }

  const get = (field: string) => typeof data[field] === "string" ? data[field].trim() : "";
  const name = get("name");
  const email = get("email");
  const phone = get("phone");
  const description = get("description");
  const id = get("id");
  if (get("company")) return response("The enquiry could not be sent.", 422);
  if (name.length < 2 || name.length > 100 || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    (phone && !/^[+0-9 ().-]{6,35}$/.test(phone)) || description.length < 20 || description.length > 2500 ||
    !/^[0-9a-f-]{36}$/i.test(id)) return response("Check your name, email address, phone number, and project description.", 422);

  const { RESEND_API_KEY, ENQUIRY_FROM, UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN } = process.env;
  if (!RESEND_API_KEY || !ENQUIRY_FROM || !UPSTASH_REDIS_REST_URL || !UPSTASH_REDIS_REST_TOKEN) return response(unavailable, 503);

  const ip = request.headers.get("x-vercel-forwarded-for") || request.headers.get("x-real-ip") || "unknown";
  const bucket = createHash("sha256").update(ip).digest("hex");
  try {
    const rate = await fetch(UPSTASH_REDIS_REST_URL, {
      method: "POST",
      headers: { Authorization: `Bearer ${UPSTASH_REDIS_REST_TOKEN}`, "Content-Type": "application/json" },
      body: JSON.stringify(["EVAL", incrementWithExpiry, 1, `jerrycodes:enquiry:${bucket}`, windowSeconds]),
      signal: AbortSignal.timeout(5000),
    });
    const parsed = await rate.json();
    if (!rate.ok || typeof parsed.result !== "number") return response(unavailable, 503);
    if (parsed.result > limit) return response("Too many enquiries. Try again in 15 minutes or email the studio directly.", 429);

    const delivery = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `jerrycodes-enquiry/${id}`,
      },
      body: JSON.stringify({
        from: ENQUIRY_FROM,
        to: [recipient],
        reply_to: email,
        subject: "New JerryCodes enquiry",
        text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "Not supplied"}\n\n${description}`,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!delivery.ok) return response("Your message could not be sent. Try again or use the email link.", 502);
    return response("Your enquiry was sent.", 200);
  } catch {
    return response(unavailable, 503);
  }
}
