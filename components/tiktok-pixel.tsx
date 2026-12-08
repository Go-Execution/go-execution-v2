"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { trackTikTokClientEvent } from "@/lib/tiktok-client";

export function TikTokPixel() {
  const pathname = usePathname();
  const isFirstRender = useRef(true);

  // Capture TikTok click ID (ttclid) into a 30-day first-party cookie for server-side matching
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const ttclid = params.get("ttclid");
      if (ttclid) {
        const secure = window.location.protocol === "https:" ? "; Secure" : "";
        document.cookie = `ttclid=${encodeURIComponent(ttclid)}; Path=/; Max-Age=${60 * 60 * 24 * 30}; SameSite=Lax${secure}`;
      }
    } catch {
      // Ignore storage/URL parsing errors
    }
  }, [pathname]);

  // Track SPA client-side route transitions without duplicating the initial pageview
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (typeof window !== "undefined" && typeof window.ttq?.page === "function") {
      window.ttq.page();
    }
  }, [pathname]);

  // Track high-intent phone and WhatsApp clicks as TikTok Contact events
  useEffect(() => {
    const onDocumentClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const link = target?.closest("a[href]") as HTMLAnchorElement | null;
      if (!link) return;
      const href = link.getAttribute("href") || "";
      if (href.startsWith("tel:")) {
        trackTikTokClientEvent("Contact", { content_name: `Phone Call (${href.replace("tel:", "")})` });
      } else if (href.includes("wa.me")) {
        trackTikTokClientEvent("Contact", { content_name: "WhatsApp Chat" });
      }
    };

    document.addEventListener("click", onDocumentClick, { passive: true });
    return () => document.removeEventListener("click", onDocumentClick);
  }, []);

  return null;
}
