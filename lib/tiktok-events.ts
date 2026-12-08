import { createHash, randomUUID } from "crypto";

const TIKTOK_EVENTS_ENDPOINT =
  "https://business-api.tiktok.com/open_api/v1.3/event/track/";

const readEnv = (value: string | undefined) =>
  value?.trim().replace(/^["']|["']$/g, "") ?? "";

function sha256(value: string): string {
  return createHash("sha256").update(value).digest("hex");
}

function normalizeAndHashEmail(email?: string): string | undefined {
  if (!email) return undefined;
  const cleaned = email.trim().toLowerCase().replace(/\s+/g, "");
  if (!cleaned) return undefined;
  return sha256(cleaned);
}

function normalizeAndHashPhone(phone?: string): string | undefined {
  if (!phone) return undefined;
  const trimmed = phone.trim();
  const digits = trimmed.replace(/\D/g, "");
  if (digits.length < 7) return undefined;
  // Normalize to E.164 format (+countrycode + number) before SHA-256 hashing
  const e164 = trimmed.startsWith("+")
    ? `+${digits}`
    : digits.length === 10
      ? `+1${digits}`
      : `+${digits}`;
  return sha256(e164);
}

function parseCookieHeader(cookieHeader: string | null): Record<string, string> {
  const cookies: Record<string, string> = {};
  if (!cookieHeader) return cookies;
  for (const part of cookieHeader.split(";")) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key) {
      try {
        cookies[key] = decodeURIComponent(val);
      } catch {
        cookies[key] = val;
      }
    }
  }
  return cookies;
}

export type TikTokServerEventInput = {
  request: Request;
  event: "SubmitForm" | "Subscribe" | "Contact" | "ViewContent";
  eventId?: string;
  email?: string;
  phone?: string;
  ttclid?: string;
  pageUrl?: string;
  contentName?: string;
};

export async function sendTikTokServerEvent(input: TikTokServerEventInput): Promise<void> {
  const accessToken = readEnv(process.env.TIKTOK_ACCESS_TOKEN);
  const pixelId =
    readEnv(process.env.TIKTOK_PIXEL_ID) ||
    readEnv(process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID) ||
    "DCBLS8RC77UFGDHDNT5G";

  if (!accessToken || !pixelId) {
    return;
  }

  const cookies = parseCookieHeader(input.request.headers.get("cookie"));
  const forwardedFor = input.request.headers.get("x-forwarded-for");
  const clientIp =
    forwardedFor?.split(",")[0]?.trim() ||
    input.request.headers.get("x-real-ip")?.trim() ||
    undefined;
  const userAgent = input.request.headers.get("user-agent") || undefined;
  const referer = input.request.headers.get("referer") || undefined;
  const pageUrl = input.pageUrl || referer || "https://goexecution.com/";

  const user: Record<string, string> = {};
  const hashedEmail = normalizeAndHashEmail(input.email);
  const hashedPhone = normalizeAndHashPhone(input.phone);
  const ttp = cookies._ttp;
  const ttclid = input.ttclid?.trim() || cookies.ttclid;

  if (hashedEmail) user.email = hashedEmail;
  if (hashedPhone) user.phone = hashedPhone;
  if (ttp) user.ttp = ttp;
  if (ttclid) user.ttclid = ttclid;
  if (clientIp) user.ip = clientIp;
  if (userAgent) user.user_agent = userAgent;

  const eventPayload: Record<string, unknown> = {
    event: input.event,
    event_id: input.eventId || randomUUID(),
    event_time: Math.floor(Date.now() / 1000),
    user,
    page: {
      url: pageUrl,
      ...(referer ? { referrer: referer } : {}),
    },
  };

  if (input.contentName) {
    eventPayload.properties = {
      content_type: "product",
      contents: [
        {
          content_type: "product",
          content_name: input.contentName,
        },
      ],
    };
  }

  const testEventCode = readEnv(process.env.TIKTOK_TEST_EVENT_CODE);
  const body: Record<string, unknown> = {
    event_source: "web",
    event_source_id: pixelId,
    data: [eventPayload],
    ...(testEventCode ? { test_event_code: testEventCode } : {}),
  };

  try {
    const response = await fetch(TIKTOK_EVENTS_ENDPOINT, {
      method: "POST",
      headers: {
        "Access-Token": accessToken,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(4000),
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => "");
      console.warn("TikTok Events API non-OK response:", response.status, errorText.slice(0, 300));
    }
  } catch (err) {
    console.warn("TikTok Events API request failed:", err instanceof Error ? err.message : String(err));
  }
}
