"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

const cards = [
  {
    id: "branding-design",
    source: "/assets/images/stock/service-design-branding.jpg",
    alt: "Brand identity and graphic design systems by Go Execution",
    style: { top: "4%", left: "2%", width: "360px", height: "240px" },
  },
  {
    id: "web-dev",
    source: "/assets/images/stock/service-web-development.jpg",
    alt: "Custom Next.js web development architecture by Go Execution",
    style: { top: "3%", left: "36%", width: "375px", height: "250px" },
  },
  {
    id: "video-motion",
    source: "/assets/images/stock/service-video-animation.jpg",
    alt: "Video animation and motion graphics studio work by Go Execution",
    style: { top: "5%", left: "69%", width: "360px", height: "240px" },
  },
  {
    id: "seo-analytics",
    source: "/assets/images/stock/service-seo.jpg",
    alt: "Technical SEO and search analytics optimization by Go Execution",
    style: { top: "36%", left: "18%", width: "360px", height: "240px" },
  },
  {
    id: "tech-saas",
    source: "/assets/images/stock/industry-technology.jpg",
    alt: "B2B SaaS and technology platform growth by Go Execution",
    style: { top: "34%", left: "51%", width: "390px", height: "260px" },
  },
  {
    id: "mobile-apps",
    source: "/assets/images/stock/service-mobile-app-development.jpg",
    alt: "Custom iOS and Android mobile app design by Go Execution",
    style: { top: "37%", right: "2%", width: "360px", height: "240px" },
  },
  {
    id: "real-estate",
    source: "/assets/images/stock/industry-real-estate.jpg",
    alt: "Real estate digital marketing and IDX platforms by Go Execution",
    style: { top: "68%", left: "3%", width: "375px", height: "250px" },
  },
  {
    id: "digital-mktg",
    source: "/assets/images/stock/service-digital-marketing.jpg",
    alt: "Performance paid advertising and conversion campaigns by Go Execution",
    style: { top: "66%", left: "37%", width: "360px", height: "240px" },
  },
  {
    id: "retail-ecommerce",
    source: "/assets/images/stock/industry-retail.jpg",
    alt: "E-commerce and omnichannel retail growth by Go Execution",
    style: { top: "69%", left: "70%", width: "390px", height: "260px" },
  },
] as const;

export function DesktopHeroBackground({ interactive = true }: { interactive?: boolean }) {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) return;

    const desktop = window.matchMedia("(min-width: 1025px) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const render = () => {
      // Smooth responsive spring interpolation
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      layer.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;
      const stillMoving = Math.abs(targetX - currentX) > 0.1 || Math.abs(targetY - currentY) > 0.1;
      frame = stillMoving ? window.requestAnimationFrame(render) : 0;
    };

    const move = (event: PointerEvent) => {
      // High-sensitivity dynamic parallax response across 200vw x 200vh canvas
      const normX = (event.clientX / window.innerWidth - 0.5) * 2;
      const normY = (event.clientY / window.innerHeight - 0.5) * 2;
      targetX = normX * -1800;
      targetY = normY * -1300;
      if (!frame) frame = window.requestAnimationFrame(render);
    };

    const reset = () => {
      targetX = 0;
      targetY = 0;
      if (!frame) frame = window.requestAnimationFrame(render);
    };

    const stop = () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("mouseleave", reset);
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      layer.style.transform = "translate3d(0, 0, 0)";
    };

    const sync = () => {
      stop();
      if (!interactive || !desktop.matches || reduced.matches) return;
      window.addEventListener("pointermove", move, { passive: true });
      document.documentElement.addEventListener("mouseleave", reset);
    };

    sync();
    desktop.addEventListener("change", sync);
    reduced.addEventListener("change", sync);
    return () => {
      stop();
      desktop.removeEventListener("change", sync);
      reduced.removeEventListener("change", sync);
    };
  }, [interactive]);

  return (
    <div ref={layerRef} className="ge-hero__image-layer" aria-hidden="true">
      {cards.map((card) => (
        <div
          key={card.id}
          className="ge-hero__image-card"
          style={card.style as React.CSSProperties}
        >
          <Image src={card.source} alt={card.alt} fill sizes="(max-width: 1400px) 300px, 360px" quality={75} />
        </div>
      ))}
    </div>
  );
}
