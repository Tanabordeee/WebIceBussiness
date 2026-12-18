"use client";
import { useState } from "react";
import { ICE_RATES, ICE_RESERVE, estimateIceKg, type IceUsage } from "@/lib/ice-calc";
import { SITE } from "@/lib/site";
import { IconPhone } from "./icons";

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

// Estimator for event ice. Shows its assumptions openly; the shop confirms the real quantity by phone.
export default function IceCalculator() {
  const [guests, setGuests] = useState(50);
  const [hours, setHours] = useState(4);
  const [usage, setUsage] = useState<IceUsage>("normal");

  const kg = estimateIceKg(guests, hours, usage);

  return (
    <section aria-labelledby="calc-h" className="rounded-xl2 border border-line bg-white p-5 sm:p-8">
      <h2 id="calc-h" className="text-2xl font-bold">เครื่องคำนวณปริมาณน้ำแข็งสำหรับงานเลี้ยง</h2>
      <p className="mt-1 text-ink-soft">วางแผนสั่งน้ำแข็งให้พอดีกับจำนวนแขกและระยะเวลางาน</p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-semibold">จำนวนผู้ร่วมงาน (คน)</span>
          <input
            type="number"
            inputMode="numeric"
            min={1}
            max={5000}
            value={guests}
            onChange={(e) => setGuests(clamp(Math.floor(Number(e.target.value)) || 0, 0, 5000))}
            className="mt-1.5 min-h-12 w-full rounded-xl border border-line px-4 text-lg"
          />
        </label>
        <label className="block">
          <span className="text-sm font-semibold">ระยะเวลาจัดงาน: {hours} ชั่วโมง</span>
          <input
            type="range"
            min={1}
            max={12}
            value={hours}
            onChange={(e) => setHours(Number(e.target.value))}
            className="mt-4 w-full accent-brand"
          />
          <span className="flex justify-between text-xs text-ink-soft"><span>1 ชม.</span><span>12 ชม.</span></span>
        </label>
      </div>

      <fieldset className="mt-5">
        <legend className="mb-2 text-sm font-semibold">ลักษณะการใช้น้ำแข็ง</legend>
        <div className="grid gap-2 sm:grid-cols-3">
          {(Object.keys(ICE_RATES) as IceUsage[]).map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={usage === k}
              onClick={() => setUsage(k)}
              className={`min-h-12 rounded-xl border px-3 py-2 text-left transition-colors ${
                usage === k ? "border-brand bg-brand text-white" : "border-line bg-white hover:border-brand"
              }`}
            >
              <span className="block font-semibold">{ICE_RATES[k].label}</span>
              <span className={`block text-xs ${usage === k ? "text-white/85" : "text-ink-soft"}`}>{ICE_RATES[k].hint}</span>
            </button>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 rounded-xl2 bg-frost p-5 text-center" aria-live="polite">
        <p className="text-sm text-ink-soft">ปริมาณน้ำแข็งโดยประมาณ (รวมสำรอง {Math.round(ICE_RESERVE * 100)}%)</p>
        <p className="mt-1 text-4xl font-bold text-brand-dark">{kg > 0 ? `${kg} กก.` : "-"}</p>
        <a
          href={`tel:${SITE.phoneIntl}`}
          className="mt-4 inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-brand px-6 py-3 text-lg font-semibold text-white hover:bg-brand-dark"
        >
          <IconPhone size={22} />
          โทรสั่งน้ำแข็งงานเลี้ยง {SITE.phone}
        </a>
      </div>

      <p className="mt-4 text-sm text-ink-soft">
        เป็นค่าประมาณเบื้องต้นจากสมมติฐานอัตราการใช้น้ำแข็งต่อคนต่อชั่วโมง ปริมาณจริงขึ้นกับอากาศ สถานที่ และชนิดเครื่องดื่ม
        โทรแจ้งรายละเอียดงานเพื่อให้ทางร้านช่วยประเมินอีกครั้ง
      </p>
    </section>
  );
}
