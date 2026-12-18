import Link from "next/link";
import Image from "next/image";
import Nav from "../navbar";
import Footer from "../Footer";
import StickyCallBar from "../StickyCallBar";
import CallButton from "../CallButton";
import { IconArrowRight, IconCheck } from "../icons";
import { PRODUCTS } from "@/lib/products";
import { SITE } from "@/lib/site";

export const metadata = {
  // Root layout template appends " | ร้านโก๋น้ำแข็ง"; do not repeat the shop name here.
  title: "สินค้าน้ำแข็ง หลอดเล็ก หลอดใหญ่ ซอง ป่น แพ็ค บางคูวัด ปทุมธานี",
  description:
    "น้ำแข็งหลอดเล็ก หลอดใหญ่ ซอง ป่น และน้ำแข็งแพ็ค จากร้านโก๋น้ำแข็ง บางคูวัด ปทุมธานี ส่งถึงที่ในบางคูวัด โทรสอบถามราคา 089-444-8455",
  keywords: ["น้ำแข็งหลอดเล็ก", "น้ำแข็งหลอดใหญ่", "น้ำแข็งซอง", "น้ำแข็งป่น", "น้ำแข็งแพ็ค", "ร้านน้ำแข็งปทุมธานี", "สั่งน้ำแข็ง", "น้ำแข็งกระสอบ", "โรงน้ำแข็งปทุมธานี"],
  openGraph: {
    title: "สินค้าน้ำแข็ง - ร้านโก๋น้ำแข็ง บางคูวัด ปทุมธานี",
    description: "น้ำแข็งหลอดเล็ก หลอดใหญ่ ซอง ป่น และแพ็ค ส่งถึงที่ในบางคูวัด",
    images: [{ url: PRODUCTS[0].image, width: 600, height: 600, alt: PRODUCTS[0].imageAlt }],
  },
  alternates: { canonical: "https://www.tpices.com/product" },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "สินค้าน้ำแข็ง ร้านโก๋น้ำแข็ง",
    itemListElement: PRODUCTS.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: p.name,
      url: `${SITE.url}/product/${p.slug}`,
      image: p.image,
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "หน้าแรก", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "สินค้า", item: `${SITE.url}/product` },
    ],
  },
];

export default function Product() {
  return (
    <>
      {jsonLd.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />
      ))}
      <Nav />
      <main id="main" className="pb-24 sm:pb-0">
        <header className="mx-auto max-w-6xl px-4 pb-8 pt-12">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">สินค้าน้ำแข็ง</h1>
          <p className="mt-3 max-w-xl text-lg text-ink-soft">น้ำแข็ง 5 ชนิดจากบางคูวัด สอบถามราคาและสั่งได้ทุกวัน {SITE.opens}–{SITE.closes} น.</p>
          <CallButton size="lg" className="mt-6">โทรสอบถามราคา {SITE.phone}</CallButton>
        </header>

        <div className="mx-auto grid max-w-6xl gap-4 px-4 md:grid-cols-2">
          {PRODUCTS.map((p, i) => (
            // Old anchors (/product#small-tube-ice ...) keep working for the ids that did not change.
            <article id={p.slug} key={p.slug} className={`scroll-mt-24 overflow-hidden rounded-xl2 border border-line bg-white ${i === 0 ? "md:col-span-2 md:grid md:grid-cols-2" : ""}`}>
              <Link href={`/product/${p.slug}`} className={`relative block bg-frost ${i === 0 ? "aspect-[4/3] md:aspect-auto md:min-h-72" : "aspect-[16/10]"}`} tabIndex={-1} aria-hidden="true">
                <Image
                  src={p.image}
                  alt=""
                  fill
                  quality={65}
                  sizes="(max-width: 768px) 92vw, 46vw"
                  className="object-cover"
                  priority={i === 0}
                />
              </Link>
              <div className="p-6">
                <h2 className="text-2xl font-bold">
                  <Link href={`/product/${p.slug}`} className="hover:text-brand">{p.name}</Link>
                </h2>
                <p className="mt-2 text-ink-soft">{p.summary}</p>
                <h3 className="mt-5 text-sm font-semibold">เหมาะกับ</h3>
                <ul className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1.5">
                  {p.audiences.slice(0, 6).map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm">
                      <IconCheck size={16} className="shrink-0 text-brand" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <CallButton variant="outline">สอบถามราคา{p.name}</CallButton>
                  <Link href={`/product/${p.slug}`} className="inline-flex min-h-12 items-center gap-2 rounded-full px-4 font-semibold text-brand hover:underline">
                    ดูรายละเอียด <IconArrowRight size={18} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <section className="mx-auto mt-14 max-w-6xl px-4">
          <div className="rounded-[2rem] bg-frost px-6 py-10 text-center">
            <h2 className="text-2xl font-bold">ยังไม่แน่ใจว่าควรสั่งชนิดไหน</h2>
            <p className="mt-2 text-ink-soft">โทรบอกลักษณะงาน ทีมงานช่วยเลือกให้ ไม่มีค่าใช้จ่าย</p>
            <CallButton size="lg" className="mt-5">โทร {SITE.phone}</CallButton>
          </div>
        </section>
      </main>
      <Footer />
      <StickyCallBar />
    </>
  );
}
