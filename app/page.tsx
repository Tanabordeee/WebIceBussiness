import Link from "next/link";
import Image from "next/image";
import Nav from "./navbar";
import Footer from "./Footer";
import MapEmbed from "./MapEmbed";
import StickyCallBar from "./StickyCallBar";
import CustomerList from "./CustomerList";
import CallButton from "./CallButton";
import OpenNow from "./OpenNow";
import OrderHelper from "./OrderHelper";
import Reviews from "./Reviews";
import { getBlogs } from "@/lib/blogs";
import { IconArrowRight, IconBucket, IconClock, IconParty, IconPin, IconPlus, IconTruck } from "./icons";
import { DELIVERY_AREA, FULL_ADDRESS, HOURS_TEXT, SITE } from "@/lib/site";

export const metadata = {
  title: {
    absolute: "ร้านน้ำแข็งใกล้ฉัน บางคูวัด ปทุมธานี ส่งถึงที่ เปิดทุกวัน 05:00–20:00 | ร้านโก๋น้ำแข็ง",
  },
  description:
    "ร้านโก๋น้ำแข็ง ร้านน้ำแข็งใกล้ฉันที่ตำบลบางคูวัด ปทุมธานี น้ำแข็งหลอดเล็ก หลอดใหญ่ ซอง ป่น ส่งถึงที่ในบางคูวัด พร้อมเช่าถังน้ำแข็ง เปิดทุกวัน 05:00–20:00 โทร 089-444-8455",
  keywords: [
    "ร้านน้ำแข็งใกล้ฉัน",
    "ร้านน้ำแข็ง ปทุมธานี",
    "โรงน้ำแข็งใกล้ฉัน",
    "ส่งน้ำแข็งถึงที่ บางคูวัด",
    "น้ำแข็งหลอดเล็ก ปทุมธานี",
    "เช่าถังน้ำแข็ง",
    "โรงน้ำแข็ง บางคูวัด",
    "สั่งน้ำแข็งกระสอบ",
  ],
  alternates: { canonical: "https://www.tpices.com/" },
};

const products = [
  { src: "https://res.cloudinary.com/dlwgvzoyg/image/upload/v1775056312/2024-12-28_u7vtkb.jpg", name: "น้ำแข็งหลอดเล็ก", use: "ใส่แก้วเครื่องดื่ม", href: "/product#small-tube-ice" },
  { src: "https://img2.pic.in.th/pic/7hagRM4.webp", name: "น้ำแข็งหลอดใหญ่", use: "ละลายช้า คงความเย็นนาน", href: "/product#large-tube-ice" },
  { src: "https://res.cloudinary.com/dlwgvzoyg/image/upload/v1775056490/pon_n4emwj.jpg", name: "น้ำแข็งป่น", use: "เย็นเร็ว แช่อาหารสด", href: "/product#crushed-ice" },
  { src: "https://res.cloudinary.com/dlwgvzoyg/image/upload/v1775056654/songice_w1dc5w.jpg", name: "น้ำแข็งซอง", use: "สะดวกขนส่ง งานปาร์ตี้", href: "/product#bag-ice" },
  { src: "https://res.cloudinary.com/dlwgvzoyg/image/upload/v1775056750/dophin_i75auw.jpg", name: "น้ำแข็งแพ็ค", use: "พร้อมใช้ ร้านอาหาร บาร์", href: "/product#pack-ice" },
];

const services = [
  { Icon: IconTruck, name: "ส่งน้ำแข็งถึงที่", desc: "ร้านค้า ร้านอาหาร คาเฟ่ ตลาด ในตำบลบางคูวัด", href: "/ice-delivery-bang-khu-wat" },
  { Icon: IconBucket, name: "เช่าถังน้ำแข็ง", desc: "เช่าพร้อมซื้อน้ำแข็งจากร้าน สำหรับงานเลี้ยงและธุรกิจ", href: "/ice-bucket-rental" },
  { Icon: IconParty, name: "น้ำแข็งงานอีเวนต์", desc: "งานแต่ง งานบุญ งานเลี้ยง ปริมาณมาก", href: "/ice-for-events" },
];

const steps = [
  { t: "โทรหาร้าน", d: `โทร ${SITE.phone} หรือแชท LINE / Facebook` },
  { t: "แจ้งชนิดและจำนวน", d: "บอกชนิดน้ำแข็ง จำนวน และลักษณะงาน" },
  { t: "รับน้ำแข็งถึงที่", d: "ส่งถึงหน้าบ้านหรือหน้าร้านในบางคูวัด" },
];

const faqs = [
  { q: "ร้านน้ำแข็งใกล้ฉัน ปทุมธานี อยู่ที่ไหน เปิดกี่โมง?", a: `ร้านโก๋น้ำแข็งอยู่ที่ ${FULL_ADDRESS} เปิดทุกวัน ${HOURS_TEXT}` },
  { q: "ส่งน้ำแข็งถึงที่ได้ไหม?", a: `ส่งถึงที่ได้เฉพาะในตำบลบางคูวัด โทรสั่งที่ ${SITE.phone} หากอยู่นอกพื้นที่ โทรสอบถามก่อน` },
  { q: "มีน้ำแข็งประเภทไหนบ้าง?", a: "น้ำแข็งหลอดเล็ก หลอดใหญ่ น้ำแข็งซอง น้ำแข็งป่น และน้ำแข็งแพ็ค" },
  { q: "เช่าถังน้ำแข็งได้ไหม?", a: "ได้ โดยต้องซื้อน้ำแข็งจากทางร้านด้วย เหมาะสำหรับงานอีเวนต์และธุรกิจ" },
  { q: "น้ำแข็งสะอาดพอกินได้เลยไหม?", a: "น้ำแข็งหลอดเล็กของเราผลิตจากน้ำสะอาด เหมาะสำหรับใส่เครื่องดื่ม" },
  { q: "สั่งขั้นต่ำเท่าไหร่?", a: `โทรสอบถามเงื่อนไขการสั่งได้ที่ ${SITE.phone} ทุกวัน` },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export const revalidate = 3600;

export default async function Home() {
  const articles = (await getBlogs()).slice(0, 3);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Nav />
      <main id="main" className="pb-24 sm:pb-0">
        {/* HERO */}
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-14 pt-10 md:grid-cols-[1.2fr_1fr] md:pt-16">
          <div>
            <OpenNow />
            <h1 className="mt-7 text-4xl font-bold leading-[1.15] tracking-tight md:text-6xl">
              ร้านน้ำแข็งใกล้ฉัน
              <br />
              <span className="text-brand">บางคูวัด ปทุมธานี</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-ink-soft">
              น้ำแข็งหลอด ซอง ป่น สะอาด ส่งถึงที่ในตำบลบางคูวัด และมีถังน้ำแข็งให้เช่าสำหรับงานเลี้ยง
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CallButton size="lg">โทรสั่ง {SITE.phone}</CallButton>
              <Link
                href="#order"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-line px-8 py-3.5 text-lg font-semibold text-ink hover:border-brand hover:text-brand"
              >
                เลือกชนิดน้ำแข็ง
              </Link>
            </div>
            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-line pt-6 text-sm">
              <div>
                <dt className="text-ink-soft">เวลาเปิด</dt>
                <dd className="mt-1 font-semibold">{HOURS_TEXT}</dd>
              </div>
              <div>
                <dt className="text-ink-soft">ส่งถึงที่</dt>
                <dd className="mt-1 font-semibold">ต.บางคูวัด</dd>
              </div>
              <div>
                <dt className="text-ink-soft">วันหยุด</dt>
                <dd className="mt-1 font-semibold">ไม่มี</dd>
              </div>
            </dl>
          </div>
          <div className="mx-auto w-full max-w-sm">
            <div className="flex aspect-square items-center justify-center rounded-[2rem] bg-frost">
              <Image
                src={SITE.logo}
                alt="โลโก้ร้านโก๋น้ำแข็ง"
                width={320}
                height={320}
                priority
                fetchPriority="high"
                quality={60}
                sizes="(max-width: 768px) 70vw, 320px"
                className="h-auto w-3/4 rounded-2xl"
              />
            </div>
          </div>
        </section>

        {/* ORDER */}
        <div className="mx-auto max-w-3xl px-4">
          <OrderHelper />
        </div>

        {/* PRODUCTS */}
        <section className="mx-auto mt-20 max-w-6xl px-4" aria-labelledby="products-h">
          <div className="mb-6 flex items-end justify-between gap-4">
            <h2 id="products-h" className="text-2xl font-bold md:text-3xl">สินค้าน้ำแข็ง</h2>
            <Link href="/product" className="inline-flex items-center gap-1.5 font-semibold text-brand hover:underline">
              ดูทั้งหมด <IconArrowRight size={18} />
            </Link>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
            {products.map((p) => (
              <li key={p.name}>
                <Link href={p.href} className="group block h-full overflow-hidden rounded-xl2 border border-line bg-white">
                  <div className="relative aspect-[4/3] overflow-hidden bg-frost">
                    <Image
                      src={p.src}
                      alt={p.name}
                      fill
                      quality={60}
                      sizes="(max-width: 640px) 46vw, (max-width: 1024px) 31vw, 19vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-3 sm:p-4">
                    <h3 className="font-semibold">{p.name}</h3>
                    <p className="mt-0.5 text-sm text-ink-soft">{p.use}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* SERVICES */}
        <section className="mx-auto mt-20 max-w-6xl px-4" aria-labelledby="services-h">
          <h2 id="services-h" className="mb-6 text-2xl font-bold md:text-3xl">บริการ</h2>
          <ul className="grid gap-3 md:grid-cols-3 md:gap-4">
            {services.map(({ Icon, name, desc, href }) => (
              <li key={name}>
                <Link href={href} className="flex h-full gap-4 rounded-xl2 border border-line bg-white p-5 hover:border-brand">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-light text-brand">
                    <Icon size={24} />
                  </span>
                  <span>
                    <span className="block font-semibold">{name}</span>
                    <span className="mt-1 block text-sm text-ink-soft">{desc}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <Reviews />

        {/* HOW */}
        <section className="mx-auto mt-20 max-w-6xl px-4" aria-labelledby="how-h">
          <h2 id="how-h" className="mb-6 text-2xl font-bold md:text-3xl">สั่งง่ายใน 3 ขั้นตอน</h2>
          <ol className="grid gap-3 md:grid-cols-3 md:gap-4">
            {steps.map((s, i) => (
              <li key={s.t} className="flex gap-4 rounded-xl2 bg-frost p-5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand font-bold text-white">{i + 1}</span>
                <span>
                  <span className="block font-semibold">{s.t}</span>
                  <span className="mt-0.5 block text-sm text-ink-soft">{s.d}</span>
                </span>
              </li>
            ))}
          </ol>
        </section>

        {/* AREA + HOURS + MAP */}
        <section className="mx-auto mt-20 grid max-w-6xl gap-4 px-4 md:grid-cols-2" aria-labelledby="area-h">
          <div className="rounded-xl2 border border-line p-6">
            <h2 id="area-h" className="text-2xl font-bold">พื้นที่ส่งและเวลาเปิด</h2>
            <ul className="mt-5 space-y-4">
              <li className="flex gap-3">
                <IconTruck size={22} className="mt-0.5 shrink-0 text-brand" />
                <span>
                  <strong>ส่งถึงที่เฉพาะ {DELIVERY_AREA}</strong>
                  <span className="mt-0.5 block text-sm text-ink-soft">อยู่นอกพื้นที่ โทรสอบถามก่อนสั่ง</span>
                </span>
              </li>
              <li className="flex gap-3">
                <IconClock size={22} className="mt-0.5 shrink-0 text-brand" />
                <span>
                  <strong>เปิดทุกวัน {HOURS_TEXT}</strong>
                  <span className="mt-0.5 block text-sm text-ink-soft">จันทร์–อาทิตย์ ไม่มีวันหยุด</span>
                </span>
              </li>
              <li className="flex gap-3">
                <IconPin size={22} className="mt-0.5 shrink-0 text-brand" />
                <span>
                  <strong>ที่ตั้งร้าน</strong>
                  <span className="mt-0.5 block text-sm text-ink-soft">{FULL_ADDRESS}</span>
                </span>
              </li>
            </ul>
          </div>
          <div className="h-72 overflow-hidden rounded-xl2 border border-line md:h-auto md:min-h-72">
            <MapEmbed />
          </div>
        </section>

        <CustomerList />

        {articles.length > 0 && (
          <section className="mx-auto mt-20 max-w-6xl px-4" aria-labelledby="articles-h">
            <div className="mb-6 flex items-end justify-between gap-4">
              <h2 id="articles-h" className="text-2xl font-bold md:text-3xl">ความรู้เรื่องน้ำแข็ง</h2>
              <Link href="/blogs" className="inline-flex items-center gap-1.5 font-semibold text-brand hover:underline">
                บทความทั้งหมด <IconArrowRight size={18} />
              </Link>
            </div>
            <ul className="grid gap-3 md:grid-cols-3 md:gap-4">
              {articles.map((a) => (
                <li key={a.slug}>
                  <Link href={`/blog/${encodeURIComponent(a.slug)}`} className="block h-full rounded-xl2 border border-line bg-white p-5 hover:border-brand">
                    <h3 className="font-semibold">{a.title}</h3>
                    <p className="mt-2 line-clamp-3 text-sm text-ink-soft">{a.metaDescription}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* FAQ */}
        <section className="mx-auto mt-20 max-w-3xl px-4" aria-labelledby="faq-h">
          <h2 id="faq-h" className="mb-6 text-2xl font-bold md:text-3xl">คำถามที่พบบ่อย</h2>
          <div className="divide-y divide-line rounded-xl2 border border-line">
            {faqs.map((f) => (
              <details key={f.q} className="group px-5 py-4">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                  {f.q}
                  <IconPlus size={20} className="shrink-0 text-brand transition-transform group-open:rotate-45" />
                </summary>
                <p className="pb-2 pt-2 text-ink-soft">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="mx-auto mt-20 max-w-6xl px-4">
          <div className="rounded-[2rem] bg-brand-dark px-6 py-12 text-center text-white">
            <h2 className="text-2xl font-bold md:text-3xl">พร้อมสั่งน้ำแข็งแล้วใช่ไหม</h2>
            <p className="mx-auto mt-2 max-w-md text-white/80">โทร แชท LINE หรือ Facebook ได้ทุกวัน {HOURS_TEXT}</p>
            <a
              href={`tel:${SITE.phoneIntl}`}
              className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-white px-8 py-3.5 text-lg font-semibold text-brand-dark hover:bg-frost"
            >
              โทร {SITE.phone}
            </a>
            <div className="mt-4 flex flex-wrap justify-center gap-3 text-sm">
              <a href={SITE.lineUrl} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center rounded-full border border-white/40 px-5 hover:bg-white/10">แชท LINE</a>
              <a href={SITE.facebookUrl} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center rounded-full border border-white/40 px-5 hover:bg-white/10">Facebook</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <StickyCallBar />
    </>
  );
}
