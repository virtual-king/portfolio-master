import { identity } from "../../portfolio";

// Limit bursts per server instance. Never take recipients or routing fields from a visitor.
const recent = new Map<string, number>();
const error = (status: number) => Response.json({ sent: false }, { status });

export async function POST(request: Request) {
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json")
    return error(415);
  if (request.headers.get("sec-fetch-site") === "cross-site") return error(403);
  if (Number(request.headers.get("content-length")) > 8192) return error(413);
  const data = await request.json().catch(() => null);
  if (!data || data.website) return error(400);
  const read = (key: string) =>
    typeof data[key] === "string" ? data[key].trim() : "";
  const name = read("name"),
    email = read("email"),
    subject = read("subject"),
    message = read("message");
  if (
    !name ||
    !subject ||
    !message ||
    name.length > 80 ||
    email.length > 120 ||
    subject.length > 120 ||
    message.length > 500 ||
    /[\r\n]/.test(name + subject) ||
    !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email)
  )
    return error(400);

  const now = Date.now();
  for (const [key, expiry] of recent) if (expiry <= now) recent.delete(key);
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0] || "local";
  if (recent.has(ip) || recent.size >= 1000) return error(429);
  recent.set(ip, now + 15000);
  const origin = "https://www.dipendrabhatta.com";
  try {
    const response = await fetch(
      "https://formsubmit.co/ajax/" + identity.email,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Origin: origin,
          Referer: origin + "/contact",
        },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          _subject: "Portfolio inquiry: " + subject,
        }),
        signal: AbortSignal.timeout(12000),
        redirect: "error",
      },
    );
    if (!response.ok) return error(502);
    const result = await response.json();
    if (result.success !== true && result.success !== "true") return error(502);
    return Response.json({ sent: true });
  } catch {
    return error(502);
  }
}
