"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    adsbygoogle: unknown[];
  }
}

interface AdBannerProps {
  /** Real AdSense data-ad-slot ID. If omitted or "auto", nothing is rendered. */
  adSlot?: string;
  adFormat?: string;
  fullWidthResponsive?: boolean;
  className?: string;
}

export default function AdBanner({
  adSlot,
  adFormat = "auto",
  fullWidthResponsive = true,
  className = "",
}: AdBannerProps) {
  const hasRealSlot = Boolean(adSlot && adSlot !== "auto");

  useEffect(() => {
    if (!hasRealSlot) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ignore Strict Mode double-invoke warnings
    }
  }, [hasRealSlot]);

  if (!hasRealSlot) {
    return null;
  }

  return (
    <div className={`ad-banner-wrapper overflow-hidden text-center ${className}`}>
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client="ca-pub-6775774159533443"
        data-ad-slot={adSlot}
        data-ad-format={adFormat}
        data-full-width-responsive={fullWidthResponsive ? "true" : "false"}
      />
    </div>
  );
}
