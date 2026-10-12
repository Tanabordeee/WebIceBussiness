"use client";
import { useEffect, useState } from "react";
import { SITE } from "@/lib/site";

// Shows live open/closed state in Thailand time. Renders a neutral label first
// so server and client HTML match.
export default function OpenNow({ className = "" }: { className?: string }) {
  const [open, setOpen] = useState<boolean | null>(null);

  useEffect(() => {
    const calc = () => {
      const parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Bangkok",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).formatToParts(new Date());
      const h = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
      const m = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
      const now = h * 60 + m;
      const [oh, om] = SITE.opens.split(":").map(Number);
      const [ch, cm] = SITE.closes.split(":").map(Number);
      setOpen(now >= oh * 60 + om && now < ch * 60 + cm);
    };
    calc();
    const id = setInterval(calc, 60_000);
    return () => clearInterval(id);
  }, []);

  const dot = open === null ? "bg-gray-400" : open ? "bg-emerald-600" : "bg-rose-600";
  const text =
    open === null
      ? `เปิดทุกวัน ${SITE.opens}–${SITE.closes} น.`
      : open
        ? `เปิดอยู่ตอนนี้ · ปิด ${SITE.closes} น.`
        : `ปิดแล้ว · เปิดพรุ่งนี้ ${SITE.opens} น.`;

  return (
    <span className={`inline-flex items-center gap-2 text-sm font-medium text-ink ${className}`} aria-live="polite">
      <span className={`h-2.5 w-2.5 rounded-full ${dot}`} aria-hidden="true" />
      {text}
    </span>
  );
}
