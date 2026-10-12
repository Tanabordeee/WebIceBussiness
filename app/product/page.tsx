import Image from "next/image";
import Nav from "../navbar";
import Footer from "../Footer";
import StickyCallBar from "../StickyCallBar";
import CallButton from "../CallButton";
import { IconCheck } from "../icons";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "น้ำแข็งหลอดเล็ก หลอดใหญ่ ซอง ป่น แพ็ค บางคูวัด ปทุมธานี | ร้านโก๋น้ำแข็ง",
  description:
    "น้ำแข็งหลอดเล็ก หลอดใหญ่ ซอง ป่น และน้ำแข็งแพ็ค จากร้านโก๋น้ำแข็ง บางคูวัด ปทุมธานี ส่งถึงที่ในบางคูวัด โทรสอบถามราคา 089-444-8455",
  keywords: ["น้ำแข็งหลอดเล็ก", "น้ำแข็งหลอดใหญ่", "น้ำแข็งซอง", "น้ำแข็งป่น", "น้ำแข็งแพ็ค", "ร้านน้ำแข็งปทุมธานี", "สั่งน้ำแข็ง", "น้ำแข็งกระสอบ", "โรงน้ำแข็งปทุมธานี"],
  openGraph: {
    title: "สินค้าน้ำแข็ง - ร้านโก๋น้ำแข็ง บางคูวัด ปทุมธานี",
    description: "น้ำแข็งหลอดเล็ก หลอดใหญ่ ซอง ป่น และแพ็ค ส่งถึงที่ในบางคูวัด",
    images: [{ url: "https://res.cloudinary.com/dlwgvzoyg/image/upload/v1775056312/2024-12-28_u7vtkb.jpg", width: 600, height: 600, alt: "น้ำแข็งหลอดเล็ก" }],
  },
  alternates: { canonical: "https://www.tpices.com/product" },
};

const products = [
  {
    id: "small-tube-ice",
    image: "https://res.cloudinary.com/dlwgvzoyg/image/upload/v1775056312/2024-12-28_u7vtkb.jpg",
    name: "น้ำแข็งหลอดเล็ก",
    desc: "เหมาะกับการบริโภคโดยตรงและใส่เครื่องดื่มเย็น ช่วยให้เครื่องดื่มเย็นนานโดยไม่เปลี่ยนรสชาติ",
    list: ["ร้านอาหาร", "ร้านกาแฟและคาเฟ่", "ผับและบาร์", "ตลาดนัด ตลาดสด", "ร้านขายของชำ", "โรงเรียนและโรงแรม"],
  },
  {
    id: "large-tube-ice",
    image: "https://img2.pic.in.th/pic/7hagRM4.webp",
    name: "น้ำแข็งหลอดใหญ่",
    desc: "คงความเย็นได้นานและละลายช้า เหมาะกับเครื่องดื่มหลายประเภทและการใช้งานต่อเนื่อง",
    list: ["ร้านอาหาร", "คาเฟ่และร้านกาแฟ", "ผับ บาร์", "โรงแรม"],
  },
  {
    id: "bag-ice",
    image: "https://res.cloudinary.com/dlwgvzoyg/image/upload/v1775056654/songice_w1dc5w.jpg",
    name: "น้ำแข็งซอง",
    desc: "ใช้ง่ายและสะดวกต่อการขนส่ง เหมาะกับงานที่ต้องการปริมาณมาก เช่น งานปาร์ตี้",
    list: ["งานปาร์ตี้", "กิจกรรมกลางแจ้ง", "โรงแรมและรีสอร์ท"],
  },
  {
    id: "crushed-ice",
    image: "https://res.cloudinary.com/dlwgvzoyg/image/upload/v1775056490/pon_n4emwj.jpg",
    name: "น้ำแข็งป่น",
    desc: "ทำให้เครื่องดื่มเย็นเร็วและเย็นจัด ใช้แช่อาหารที่ต้องการความเย็นทันที",
    list: ["ร้านเครื่องดื่ม", "งานจัดเลี้ยง", "แช่เย็นอาหารสด"],
  },
  {
    id: "pack-ice",
    image: "https://res.cloudinary.com/dlwgvzoyg/image/upload/v1775056750/dophin_i75auw.jpg",
    name: "น้ำแข็งแพ็ค",
    desc: "แพ็คสำเร็จรูป ใช้งานสะดวก คุ้มค่า เหมาะกับธุรกิจที่ต้องการความเย็นยาวนาน",
    list: ["ร้านอาหาร", "คาเฟ่และร้านกาแฟ", "ผับ บาร์", "โรงแรม"],
  },
];

const productSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "สินค้าน้ำแข็ง ร้านโก๋น้ำแข็ง",
  itemListElement: products.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: p.name,
    url: `https://www.tpices.com/product#${p.id}`,
    image: p.image,
  })),
};

export default function Product() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />
      <Nav />
      <main id="main" className="pb-24 sm:pb-0">
        <header className="mx-auto max-w-6xl px-4 pb-8 pt-12">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">สินค้าน้ำแข็ง</h1>
          <p className="mt-3 max-w-xl text-lg text-ink-soft">น้ำแข็ง 5 ชนิดจากบางคูวัด สอบถามราคาและสั่งได้ทุกวัน {SITE.opens}–{SITE.closes} น.</p>
          <CallButton size="lg" className="mt-6">โทรสอบถามราคา {SITE.phone}</CallButton>
        </header>

        <div className="mx-auto grid max-w-6xl gap-4 px-4 md:grid-cols-2">
          {products.map((p, i) => (
            <article id={p.id} key={p.id} className={`scroll-mt-24 overflow-hidden rounded-xl2 border border-line bg-white ${i === 0 ? "md:col-span-2 md:grid md:grid-cols-2" : ""}`}>
              <div className={`relative bg-frost ${i === 0 ? "aspect-[4/3] md:aspect-auto md:min-h-72" : "aspect-[16/10]"}`}>
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  quality={65}
                  sizes="(max-width: 768px) 92vw, 46vw"
                  className="object-cover"
                  priority={i === 0}
                />
              </div>
              <div className="p-6">
                <h2 className="text-2xl font-bold">{p.name}</h2>
                <p className="mt-2 text-ink-soft">{p.desc}</p>
                <h3 className="mt-5 text-sm font-semibold">เหมาะกับ</h3>
                <ul className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1.5">
                  {p.list.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm">
                      <IconCheck size={16} className="shrink-0 text-brand" />
                      {item}
                    </li>
                  ))}
                </ul>
                <CallButton variant="outline" className="mt-6">สอบถามราคา{p.name}</CallButton>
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
