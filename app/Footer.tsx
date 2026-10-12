import Link from "next/link";
import { IconChat, IconClock, IconFacebook, IconPhone, IconPin } from "./icons";
import { FULL_ADDRESS, HOURS_TEXT, ICE_TYPES, SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-20 w-full border-t border-line bg-frost pb-28 sm:pb-10">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-3">
        <div>
          <h2 className="text-xl font-bold">{SITE.name}</h2>
          <ul className="mt-4 space-y-3 text-ink-soft">
            <li className="flex gap-2.5">
              <IconPin size={20} className="mt-1 shrink-0 text-brand" />
              <span>{FULL_ADDRESS}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <IconClock size={20} className="shrink-0 text-brand" />
              เปิดทุกวัน {HOURS_TEXT}
            </li>
            <li>
              <a href={`tel:${SITE.phoneIntl}`} className="inline-flex items-center gap-2.5 font-semibold text-brand hover:underline">
                <IconPhone size={20} />
                {SITE.phone}
              </a>
            </li>
            <li>
              <a href={SITE.lineUrl} target="_blank" rel="noopener" className="inline-flex items-center gap-2.5 hover:text-brand">
                <IconChat size={20} className="text-brand" />
                LINE (เพิ่มเพื่อนด้วยเบอร์ {SITE.phone})
              </a>
            </li>
            <li>
              <a href={SITE.facebookUrl} target="_blank" rel="noopener" className="inline-flex items-center gap-2.5 hover:text-brand">
                <IconFacebook size={20} className="text-brand" />
                Facebook: Koicesupplier
              </a>
            </li>
          </ul>
        </div>

        <nav aria-label="สินค้า">
          <h2 className="font-semibold">สินค้า</h2>
          <ul className="mt-4 space-y-2.5 text-ink-soft">
            {ICE_TYPES.map((t) => (
              <li key={t.anchor}>
                <Link href={`/product#${t.anchor}`} className="hover:text-brand">{t.name}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="บริการ">
          <h2 className="font-semibold">บริการ</h2>
          <ul className="mt-4 space-y-2.5 text-ink-soft">
            <li><Link href="/ice-delivery-bang-khu-wat" className="hover:text-brand">ส่งน้ำแข็งถึงที่ บางคูวัด</Link></li>
            <li><Link href="/ice-bucket-rental" className="hover:text-brand">เช่าถังน้ำแข็ง</Link></li>
            <li><Link href="/ice-factory-pathum-thani" className="hover:text-brand">โรงน้ำแข็ง ปทุมธานี</Link></li>
            <li><Link href="/ice-for-events" className="hover:text-brand">น้ำแข็งงานอีเวนต์</Link></li>
            <li><Link href="/blogs" className="hover:text-brand">บทความ</Link></li>
          </ul>
        </nav>
      </div>
      <p className="border-t border-line py-5 text-center text-sm text-ink-soft">
        © {new Date().getFullYear()} {SITE.name} · Web Design by CodeKub
      </p>
    </footer>
  );
}
