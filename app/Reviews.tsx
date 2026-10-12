import { IconArrowRight, IconStar } from "./icons";

// Visible social proof only. Do NOT add aggregateRating JSON-LD for the shop's own
// LocalBusiness: Google ignores self-serving review markup for stars.
const GOOGLE_MAPS_URL = "https://www.google.com/maps/search/?api=1&query=%E0%B8%A3%E0%B9%89%E0%B8%B2%E0%B8%99%E0%B9%82%E0%B8%81%E0%B9%8B%E0%B8%99%E0%B9%89%E0%B8%B3%E0%B9%81%E0%B8%82%E0%B9%87%E0%B8%87+%E0%B8%9A%E0%B8%B2%E0%B8%87%E0%B8%84%E0%B8%B9%E0%B8%A7%E0%B8%B1%E0%B8%94";

const quotes = [
  "พ่อค้าบริการดี ส่งเร็ว พูดจาสุภาพ น้ำแข็งสะอาด ราคาตามมาตรฐาน",
  "น้ำแข็งสะอาด ส่งไวดีค่ะ เป็นกันเองกับลูกค้า",
  "บริการดี น้ำแข็งราคามาตรฐาน",
];

export default function Reviews() {
  return (
    <section className="mx-auto mt-20 max-w-6xl px-4" aria-labelledby="reviews-h">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 id="reviews-h" className="text-2xl font-bold md:text-3xl">ลูกค้าพูดถึงเรา</h2>
          <p className="mt-2 flex items-center gap-2 text-ink-soft">
            <span className="flex text-amber-500" role="img" aria-label="5 ดาว">
              {Array.from({ length: 5 }).map((_, i) => (
                <IconStar key={i} size={20} />
              ))}
            </span>
            <strong className="text-ink">5.0</strong> จาก 13 รีวิวบน Google Maps (ข้อมูลเดือนตุลาคม 2569)
          </p>
        </div>
        <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-brand hover:underline">
          ดูรีวิวทั้งหมดบน Google <IconArrowRight size={18} />
        </a>
      </div>
      <ul className="grid gap-3 md:grid-cols-3 md:gap-4">
        {quotes.map((q) => (
          <li key={q}>
            <figure className="h-full rounded-xl2 border border-line bg-white p-5">
              <blockquote className="text-ink">&ldquo;{q}&rdquo;</blockquote>
              <figcaption className="mt-3 text-sm text-ink-soft">รีวิวจากลูกค้าบน Google Maps</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
