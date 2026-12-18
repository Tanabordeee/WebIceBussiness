// Party ice estimator. These rates are STARTING ASSUMPTIONS, not shop data.
// Tune them against real order history before promoting the tool (kg of ice per person per hour).
export const ICE_RATES = {
  low: { label: "ใช้น้ำแข็งน้อย", hint: "เครื่องดื่มบางส่วนไม่ต้องใช้น้ำแข็ง", kgPerPersonHour: 0.25 },
  normal: { label: "เครื่องดื่มทั่วไป", hint: "ส่วนใหญ่เสิร์ฟเย็น", kgPerPersonHour: 0.4 },
  high: { label: "ใช้น้ำแข็งปริมาณมาก", hint: "อากาศร้อน กลางแจ้ง หรือแช่เครื่องดื่มจำนวนมาก", kgPerPersonHour: 0.6 },
} as const;

export type IceUsage = keyof typeof ICE_RATES;

export const ICE_RESERVE = 0.15; // spare for melting and unexpected guests

export function estimateIceKg(guests: number, hours: number, usage: IceUsage): number {
  if (!Number.isFinite(guests) || !Number.isFinite(hours) || guests <= 0 || hours <= 0) return 0;
  const base = guests * hours * ICE_RATES[usage].kgPerPersonHour;
  return Math.ceil(base * (1 + ICE_RESERVE));
}
