"use client";
import { useState } from "react";
import Image from "next/image";
import { IconChat, IconFacebook, IconPhone } from "./icons";
import { ICE_TYPES, SITE } from "@/lib/site";

// Pick ice types for reference, then order by phone, LINE or Facebook.
export default function OrderHelper() {
  const [picked, setPicked] = useState<string[]>([]);

  const toggle = (name: string) =>
    setPicked((p) => (p.includes(name) ? p.filter((x) => x !== name) : [...p, name]));

  return (
    <section id="order" aria-labelledby="order-h" className="rounded-xl2 border border-line bg-white p-5 sm:p-8">
      <div className="grid gap-8 sm:grid-cols-[1fr_auto]">
        <div>
          <h2 id="order-h" className="text-2xl font-bold">สั่งน้ำแข็ง</h2>
          <p className="mt-1 text-ink-soft">เลือกชนิดที่สนใจ แล้วติดต่อร้านได้ทางโทรศัพท์ LINE หรือ Facebook</p>

          <fieldset className="mt-5">
            <legend className="mb-2 text-sm font-semibold">ชนิดน้ำแข็ง</legend>
            <div className="flex flex-wrap gap-2">
              {ICE_TYPES.map((t) => {
                const on = picked.includes(t.name);
                return (
                  <button
                    key={t.name}
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggle(t.name)}
                    className={`min-h-11 rounded-full border px-4 text-base transition-colors ${
                      on ? "border-brand bg-brand text-white" : "border-line bg-white text-ink hover:border-brand"
                    }`}
                  >
                    {t.name}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {picked.length > 0 && (
            <p className="mt-4 rounded-xl bg-frost px-4 py-3 text-sm">
              แจ้งร้านว่าต้องการ: <strong>{picked.join(", ")}</strong> พร้อมจำนวนและที่อยู่ส่งในตำบลบางคูวัด
            </p>
          )}

          <div className="mt-6 flex flex-col gap-3">
            <a
              href={`tel:${SITE.phoneIntl}`}
              className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-brand px-6 py-3 text-lg font-semibold text-white hover:bg-brand-dark"
            >
              <IconPhone size={22} />
              โทร {SITE.phone}
            </a>
            <div className="grid grid-cols-2 gap-3">
              <a
                href={SITE.lineUrl}
                target="_blank"
                rel="noopener"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-brand px-4 py-3 font-semibold text-brand hover:bg-brand hover:text-white"
              >
                <IconChat size={20} />
                แชท LINE
              </a>
              <a
                href={SITE.facebookUrl}
                target="_blank"
                rel="noopener"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-brand px-4 py-3 font-semibold text-brand hover:bg-brand hover:text-white"
              >
                <IconFacebook size={20} />
                Facebook
              </a>
            </div>
          </div>
          <p className="mt-3 text-sm text-ink-soft">
            เปิดทุกวัน {SITE.opens}–{SITE.closes} น. ส่งถึงที่เฉพาะตำบลบางคูวัด · เพิ่มเพื่อน LINE ด้วยเบอร์ {SITE.phone} ได้
          </p>
        </div>

        <figure className="hidden w-44 text-center sm:block">
          <Image src="/line-qr.jpg" alt={`QR code เพิ่มเพื่อน LINE ร้านโก๋น้ำแข็ง`} width={176} height={176} className="rounded-xl border border-line" />
          <figcaption className="mt-2 text-sm text-ink-soft">สแกนเพิ่มเพื่อน LINE</figcaption>
        </figure>
      </div>
    </section>
  );
}
