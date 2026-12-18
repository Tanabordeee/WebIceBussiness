import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import Nav from "../../navbar";
import Footer from "../../Footer";
import StickyCallBar from "../../StickyCallBar";
import CallButton from "../../CallButton";
import { IconArrowRight, IconCheck, IconPlus, IconTruck } from "../../icons";
import { PRODUCTS, getProduct } from "@/lib/products";
import { getLanding } from "@/lib/landing";
import { DELIVERY_AREA, HOURS_TEXT, SITE } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  const url = `${SITE.url}/product/${p.slug}`;
  return {
    title: p.title, // root layout template appends the shop name
    description: p.description,
    keywords: p.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: p.title,
      description: p.description,
      url,
      type: "website",
      locale: "th_TH",
      siteName: SITE.name,
      images: [{ url: p.image, alt: p.imageAlt }],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();

  const url = `${SITE.url}/product/${p.slug}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "หน้าแรก", item: SITE.url },
        { "@type": "ListItem", position: 2, name: "สินค้า", item: `${SITE.url}/product` },
        { "@type": "ListItem", position: 3, name: p.name, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: p.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  const related = p.related.map((s) => getProduct(s)).filter((x): x is NonNullable<typeof x> => Boolean(x));
  const landings = p.landings.map((s) => getLanding(s)).filter((x): x is NonNullable<typeof x> => Boolean(x));
  const facts = [
    { k: "ราคา", v: p.price ?? "โทรสอบถามราคา" },
    ...(p.weight ? [{ k: "ขนาดบรรจุ", v: p.weight }] : []),
    { k: "การจัดส่ง", v: `ส่งถึงที่เฉพาะ${DELIVERY_AREA}` },
    { k: "เวลาเปิด", v: `ทุกวัน ${HOURS_TEXT}` },
  ];

  return (
    <>
      {jsonLd.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />
      ))}
      <Nav />
      <main id="main" className="mx-auto max-w-5xl px-4 pb-24 sm:pb-0">
        <nav aria-label="breadcrumb" className="pt-6 text-sm text-ink-soft">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link href="/" className="hover:text-brand">หน้าแรก</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link href="/product" className="hover:text-brand">สินค้า</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-ink">{p.name}</li>
          </ol>
        </nav>

        <header className="grid items-center gap-8 pb-10 pt-8 md:grid-cols-2">
          <div>
            <h1 className="text-3xl font-bold leading-tight tracking-tight md:text-5xl">{p.h1}</h1>
            <p className="mt-4 text-lg text-ink-soft">{p.lead}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <CallButton size="lg">สอบถามราคา{p.name}</CallButton>
              <a
                href={SITE.lineUrl}
                target="_blank"
                rel="noopener"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-brand px-6 py-3 text-lg font-semibold text-brand hover:bg-brand hover:text-white"
              >
                แชท LINE
              </a>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl2 bg-frost">
            <Image
              src={p.image}
              alt={p.imageAlt}
              fill
              priority
              quality={70}
              sizes="(max-width: 768px) 92vw, 46vw"
              className="object-cover"
            />
          </div>
        </header>

        <section aria-label="ข้อมูลสินค้า" className="rounded-xl2 bg-frost p-6">
          <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {facts.map((f) => (
              <div key={f.k}>
                <dt className="text-sm text-ink-soft">{f.k}</dt>
                <dd className="mt-1 font-semibold">{f.v}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-12" aria-labelledby="why-h">
          <h2 id="why-h" className="text-2xl font-bold">จุดเด่นของ{p.name}</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {p.highlights.map((h) => (
              <li key={h.title} className="flex gap-3 rounded-xl2 border border-line p-5">
                <IconCheck size={22} className="mt-0.5 shrink-0 text-brand" />
                <div>
                  <h3 className="font-semibold">{h.title}</h3>
                  <p className="mt-0.5 text-sm text-ink-soft">{h.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12" aria-labelledby="who-h">
          <h2 id="who-h" className="text-2xl font-bold">{p.name}เหมาะกับใคร</h2>
          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {p.audiences.map((a) => (
              <li key={a} className="flex items-center gap-3">
                <IconCheck size={20} className="shrink-0 text-brand" />
                {a}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12" aria-labelledby="choose-h">
          <h2 id="choose-h" className="text-2xl font-bold">{p.howToChoose.heading}</h2>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink-soft">{p.howToChoose.body}</p>
        </section>

        <section className="mt-12 rounded-xl2 bg-frost p-6">
          <h2 className="flex items-center gap-2 text-xl font-bold">
            <IconTruck size={22} className="text-brand" />
            เงื่อนไขการจัดส่ง
          </h2>
          <p className="mt-2 text-ink-soft">
            ส่งถึงที่เฉพาะ <strong className="text-ink">{DELIVERY_AREA}</strong> หากอยู่นอกพื้นที่ โทรสอบถามก่อนสั่ง ·
            ซื้อที่ร้านได้ทุกวัน {HOURS_TEXT}
          </p>
        </section>

        <section className="mt-12" aria-labelledby="faq-h">
          <h2 id="faq-h" className="mb-4 text-2xl font-bold">คำถามที่พบบ่อยเกี่ยวกับ{p.name}</h2>
          <div className="divide-y divide-line rounded-xl2 border border-line">
            {p.faqs.map((f) => (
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

        <section className="mt-12" aria-labelledby="more-h">
          <h2 id="more-h" className="mb-4 text-xl font-bold">สินค้าและบริการที่เกี่ยวข้อง</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={`/product/${r.slug}`} className="flex min-h-14 items-center justify-between gap-3 rounded-xl border border-line px-4 font-semibold hover:border-brand hover:text-brand">
                  {r.name}
                  <IconArrowRight size={18} className="shrink-0" />
                </Link>
              </li>
            ))}
            {landings.map((l) => (
              <li key={l.slug}>
                <Link href={`/${l.slug}`} className="flex min-h-14 items-center justify-between gap-3 rounded-xl border border-line px-4 font-semibold hover:border-brand hover:text-brand">
                  {l.h1}
                  <IconArrowRight size={18} className="shrink-0" />
                </Link>
              </li>
            ))}
            <li>
              <Link href="/product" className="flex min-h-14 items-center justify-between gap-3 rounded-xl border border-line px-4 font-semibold hover:border-brand hover:text-brand">
                ดูสินค้าน้ำแข็งทั้งหมด
                <IconArrowRight size={18} className="shrink-0" />
              </Link>
            </li>
          </ul>
        </section>
      </main>
      <Footer />
      <StickyCallBar />
    </>
  );
}
