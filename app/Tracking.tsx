"use client";
import Script from "next/script";
import { useEffect } from "react";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

type Gtag = (...args: unknown[]) => void;

// GA4 + contact-click events. Renders nothing unless NEXT_PUBLIC_GA_ID (e.g. G-XXXXXXX) is set.
// One delegated listener covers every call / LINE / Facebook link, so no component needs wiring.
export default function Tracking() {
  useEffect(() => {
    if (!GA_ID) return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      const href = a?.getAttribute("href");
      if (!href) return;
      let event: string | null = null;
      if (href.startsWith("tel:")) event = "click_call";
      else if (href.includes("line.me")) event = "click_line";
      else if (href.includes("facebook.com")) event = "click_facebook";
      if (!event) return;
      const gtag = (window as unknown as { gtag?: Gtag }).gtag;
      gtag?.("event", event, { link_url: href, page_path: window.location.pathname });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!GA_ID) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
    </>
  );
}
