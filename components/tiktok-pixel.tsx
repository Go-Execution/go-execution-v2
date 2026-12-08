"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { TIKTOK_PIXEL_ID, trackTikTokClientEvent } from "@/lib/tiktok-client";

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

  return (
    <Script id="tiktok-pixel" strategy="afterInteractive">
      {`
        !function (w, d, t) {
          w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie","holdConsent","revokeConsent","grantConsent"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(
          var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e},ttq.load=function(e,n){var r="https://analytics.tiktok.com/i18n/pixel/events.js",o=n&&n.partner;ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=r,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};n=document.createElement("script")
          ;n.type="text/javascript",n.async=!0,n.src=r+"?sdkid="+e+"&lib="+t;e=document.getElementsByTagName("script")[0];e.parentNode.insertBefore(n,e)};
          ttq.load('${TIKTOK_PIXEL_ID}');
          ttq.page();
        }(window, document, 'ttq');
      `}
    </Script>
  );
}
