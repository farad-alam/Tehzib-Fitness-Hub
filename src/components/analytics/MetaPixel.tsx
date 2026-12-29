"use client";

import { useEffect, useRef } from "react";
import Script from "next/script";
import { usePathname } from "next/navigation";

interface MetaPixelProps {
  pixelId: string;
}

export function MetaPixel({ pixelId }: MetaPixelProps) {
  const pathname = usePathname();
  const isFirstLoad = useRef(true);

  useEffect(() => {
    if (!pixelId || typeof window === "undefined") return;

    // Initial PageView is fired by the inline init script; fire subsequent soft navigations here
    if (isFirstLoad.current) {
      isFirstLoad.current = false;
    } else if (typeof window.fbq === "function") {
      window.fbq("track", "PageView");
    }

    // Fire ViewContent on key commercial & content pages for Meta retargeting
    if (typeof window.fbq === "function" && pathname) {
      if (pathname.includes("/coaching")) {
        window.fbq("track", "ViewContent", {
          content_name: "Coaching Programs",
          content_type: "service",
          content_ids: ["mentorship", "consultancy"],
        });
      } else if (pathname.includes("/articles/")) {
        window.fbq("track", "ViewContent", {
          content_name: pathname,
          content_type: "article",
        });
      }
    }
  }, [pathname, pixelId]);

  if (!pixelId) return null;

  return (
    <>
      <Script id="meta-pixel" strategy="afterInteractive">
        {`
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '${pixelId}');
          fbq('track', 'PageView');
        `}
      </Script>
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          alt=""
          src={`https://www.facebook.com/tr?id=${pixelId}&ev=PageView&noscript=1`}
        />
      </noscript>
    </>
  );
}
