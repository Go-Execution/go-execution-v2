export const TIKTOK_PIXEL_ID =
  process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID || "DCBLS8RC77UFGDHDNT5G";

declare global {
  interface Window {
    ttq?: {
      load?: (pixelId: string, config?: Record<string, unknown>) => void;
      page?: () => void;
      track?: (
        event: string,
        properties?: Record<string, unknown>,
        options?: { event_id?: string }
      ) => void;
      identify?: (properties: {
        email?: string;
        phone_number?: string;
        external_id?: string;
      }) => void;
    };
  }
}

export function createTikTokEventId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `tt_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`;
}

export function getTikTokClickId(): string {
  if (typeof window === "undefined") return "";
  try {
    const fromQuery = new URLSearchParams(window.location.search).get("ttclid");
    if (fromQuery) return fromQuery;
    const match = document.cookie.match(/(?:^|;\s*)ttclid=([^;]+)/);
    return match ? decodeURIComponent(match[1]) : "";
  } catch {
    return "";
  }
}

export function trackTikTokClientEvent(
  eventName: string,
  properties?: Record<string, unknown>,
  eventId?: string
): void {
  if (typeof window === "undefined" || typeof window.ttq?.track !== "function") {
    return;
  }
  try {
    if (eventId) {
      window.ttq.track(eventName, properties ?? {}, { event_id: eventId });
    } else if (properties) {
      window.ttq.track(eventName, properties);
    } else {
      window.ttq.track(eventName);
    }
  } catch {
    // Non-blocking analytics guard
  }
}
