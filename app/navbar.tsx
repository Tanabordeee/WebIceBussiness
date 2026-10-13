"use client";
import Link from "next/link";
import Image from "next/image";
import { createPortal } from "react-dom";
import { useEffect, useState } from "react";
import { IconClose, IconFacebook, IconChat, IconMenu, IconPhone } from "./icons";
import { SITE, lineUrl } from "@/lib/site";

const links = [
  { href: "/product", label: "สินค้า" },
  { href: "/services", label: "บริการ" },
  { href: "/ice-bucket-rental", label: "เช่าถังน้ำแข็ง" },
  { href: "/blogs", label: "บทความ" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <nav aria-label="เมนูหลัก" className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Link href="/" className="flex items-center gap-2.5 font-bold text-ink">
          <Image src={SITE.logo} alt="" width={36} height={36} className="h-9 w-9 rounded-lg" />
          <span className="text-lg sm:text-xl">{SITE.name}</span>
        </Link>

        <ul className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="text-ink-soft hover:text-brand">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${SITE.phoneIntl}`}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-brand px-4 font-semibold text-white hover:bg-brand-dark"
          >
            <IconPhone size={18} />
            <span className="hidden sm:inline">{SITE.phone}</span>
            <span className="sm:hidden">โทร</span>
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line md:hidden"
            aria-label="เปิดเมนู"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
          >
            <IconMenu size={22} />
          </button>
        </div>
      </nav>

    </header>

      {open &&
        createPortal(
          <div id="mobile-menu" role="dialog" aria-modal="true" aria-label="เมนู" className="fixed inset-0 z-[100] bg-ink/50" onClick={() => setOpen(false)}>
            <div
              className="ml-auto flex h-full w-[86%] max-w-sm flex-col overflow-y-auto bg-white p-5 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-line pb-4">
                <span className="text-lg font-bold text-ink">{SITE.name}</span>
                <button
                  type="button"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white"
                  aria-label="ปิดเมนู"
                  onClick={() => setOpen(false)}
                >
                  <IconClose size={22} />
                </button>
              </div>

              <ul className="mt-3 flex flex-col">
                {[{ href: "/", label: "หน้าแรก" }, ...links].map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3.5 text-lg font-medium text-ink hover:bg-frost">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-col gap-3 border-t border-line pt-5">
                <a href={`tel:${SITE.phoneIntl}`} className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-brand px-6 py-3 text-lg font-semibold text-white">
                  <IconPhone size={22} />
                  โทร {SITE.phone}
                </a>
                <div className="grid grid-cols-2 gap-3">
                  <a href={lineUrl} target="_blank" rel="noopener" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-brand font-semibold text-brand">
                    <IconChat size={20} />
                    LINE
                  </a>
                  <a href={SITE.facebookUrl} target="_blank" rel="noopener" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-brand font-semibold text-brand">
                    <IconFacebook size={20} />
                    Facebook
                  </a>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
