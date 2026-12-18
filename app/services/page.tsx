import Link from "next/link";
import Image from "next/image";
import Nav from "../navbar";
import Footer from "../Footer";
import StickyCallBar from "../StickyCallBar";
import CallButton from "../CallButton";
import { IconArrowRight } from "../icons";
import { SITE } from "@/lib/site";

export const metadata = {
  // Root layout template appends " | ร้านโก๋น้ำแข็ง"; do not repeat the shop name here.
  title: "บริการส่งน้ำแข็งและเช่าถังน้ำแข็ง บางคูวัด ปทุมธานี",
  description:
    "บริการส่งน้ำแข็งถึงที่ในตำบลบางคูวัด ปทุมธานี สำหรับร้านค้า ร้านอาหาร คาเฟ่ ตลาด และงานอีเวนต์ พร้อมเช่าถังน้ำแข็ง โทร 089-444-8455",
  keywords: ["บริการส่งน้ำแข็ง", "เช่าถังน้ำแข็ง", "ส่งน้ำแข็งบางคูวัด", "บริการน้ำแข็งงานอีเวนต์", "ร้านน้ำแข็งใกล้ฉัน", "ส่งน้ำแข็งงานแต่งงาน", "น้ำแข็งพร้อมถัง"],
  openGraph: {
    title: "บริการส่งน้ำแข็งและเช่าถังน้ำแข็ง - ร้านโก๋น้ำแข็ง",
    description: "ส่งน้ำแข็งถึงที่ในตำบลบางคูวัด พร้อมบริการเช่าถังน้ำแข็ง",
    images: [{ url: "https://img5.pic.in.th/file/secure-sv1/5fa30236-81b6-4195-9638-edf65d2874cf.jpg", width: 500, height: 300, alt: "บริการส่งน้ำแข็ง บางคูวัด" }],
  },
  alternates: { canonical: "https://www.tpices.com/services" },
};

const services = [
  {
    id: "delivery",
    image: "https://res.cloudinary.com/dlwgvzoyg/image/upload/v1775057234/rice_fq7ftw.jpg",
    title: "ส่งน้ำแข็งถึงที่",
    desc: "จัดส่งน้ำแข็งถึงร้านค้า ร้านอาหาร คาเฟ่ และตลาดในตำบลบางคูวัด น้ำแข็งคงความเย็นได้นาน",
    tags: ["ร้านอาหาร", "คาเฟ่", "ตลาดสด", "ร้านค้า"],
    href: "/ice-delivery-bang-khu-wat",
  },
  {
    id: "tank-rental",
    image: "https://res.cloudinary.com/dlwgvzoyg/image/upload/v1775057088/box_esmi9h.jpg",
    title: "เช่าถังน้ำแข็ง",
    desc: "ถังน้ำแข็งให้เช่าสำหรับงานเลี้ยง งานอีเวนต์ หรือธุรกิจที่ใช้น้ำแข็งจำนวนมาก (ต้องซื้อน้ำแข็งจากร้านด้วย)",
    tags: ["งานเลี้ยง", "งานอีเวนต์", "ธุรกิจ"],
    href: "/ice-bucket-rental",
  },
  {
    id: "event",
    image: "https://img2.pic.in.th/pic/9sBoSdh.webp",
    title: "ส่งน้ำแข็งงานอีเวนต์",
    desc: "งานแต่งงาน งานสังสรรค์ งานเลี้ยง จัดส่งน้ำแข็งปริมาณมากทันเวลา เลือกชนิดที่เหมาะกับงานได้",
    tags: ["งานแต่งงาน", "งานสังสรรค์", "กิจกรรมกลางแจ้ง"],
    href: "/ice-for-events",
  },
  {
    id: "nearby",
    image: "https://res.cloudinary.com/dlwgvzoyg/image/upload/v1775056312/2024-12-28_u7vtkb.jpg",
    title: "ซื้อน้ำแข็งที่ร้าน",
    desc: "ร้านอยู่ที่ตำบลบางคูวัด อำเภอเมืองปทุมธานี แวะซื้อได้ทุกวัน หลอดเล็ก หลอดใหญ่ ซอง และป่น",
    tags: ["บางคูวัด", "เมืองปทุมธานี"],
    href: "/ice-factory-pathum-thani",
  },
];

export default function Services() {
  return (
    <>
      <Nav />
      <main id="main" className="pb-24 sm:pb-0">
        <header className="mx-auto max-w-6xl px-4 pb-8 pt-12">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">บริการของเรา</h1>
          <p className="mt-3 max-w-xl text-lg text-ink-soft">ส่งถึงที่ในตำบลบางคูวัด ตรงเวลา น้ำแข็งสะอาด</p>
          <CallButton size="lg" className="mt-6">สอบถามบริการ {SITE.phone}</CallButton>
        </header>

        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4">
          {services.map((s) => (
            <article id={s.id} key={s.id} className="scroll-mt-24 overflow-hidden rounded-xl2 border border-line bg-white md:grid md:grid-cols-[18rem_1fr]">
              <div className="relative aspect-[16/10] bg-frost md:aspect-auto">
                <Image src={s.image} alt={s.title} fill quality={60} sizes="(max-width: 768px) 92vw, 288px" className="object-cover" />
              </div>
              <div className="flex flex-col p-6">
                <h2 className="text-2xl font-bold">{s.title}</h2>
                <p className="mt-2 text-ink-soft">{s.desc}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <li key={t} className="rounded-full bg-brand-light px-3 py-1 text-sm text-brand-dark">{t}</li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-3">
                  <CallButton>สอบถามบริการนี้</CallButton>
                  <Link href={s.href} className="inline-flex min-h-12 items-center gap-2 rounded-full px-4 font-semibold text-brand hover:underline">
                    ดูรายละเอียด <IconArrowRight size={18} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>
      <Footer />
      <StickyCallBar />
    </>
  );
}
