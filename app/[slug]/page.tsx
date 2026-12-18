import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "../navbar";
import Footer from "../Footer";
import StickyCallBar from "../StickyCallBar";
import CallButton from "../CallButton";
import IceCalculator from "../IceCalculator";
import {
  IconArrowRight,
  IconBox,
  IconBucket,
  IconCheck,
  IconClock,
  IconCup,
  IconFactory,
  IconParty,
  IconPlus,
  IconShield,
  IconStore,
  IconTag,
  IconTruck,
} from "../icons";
import { LANDINGS, getLanding, type LandingIcon } from "@/lib/landing";
import { PRODUCTS } from "@/lib/products";
import { DELIVERY_AREA, SITE } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return LANDINGS.map((l) => ({ slug: l.slug }));
}

const ICONS: Record<LandingIcon, typeof IconTruck> = {
  truck: IconTruck,
  clock: IconClock,
  shield: IconShield,
  bucket: IconBucket,
  party: IconParty,
  store: IconStore,
  factory: IconFactory,
  cup: IconCup,
  box: IconBox,
  tag: IconTag,
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getLanding(slug);
  if (!page) return {};
  const url = `${SITE.url}/${page.slug}`;
  return {
    title: { absolute: page.title },
    description: page.description,
    keywords: page.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: page.title,
      description: page.description,
      url,
      type: "website",
      locale: "th_TH",
      siteName: SITE.name,
      images: [{ url: SITE.logo, width: 512, height: 512, alt: SITE.name }],
    },
  };
}

export default async function LandingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getLanding(slug);
  if (!page) notFound();

  const url = `${SITE.url}/${page.slug}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "หน้าแรก", item: SITE.url },
        { "@type": "ListItem", position: 2, name: page.h1, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: page.h1,
      description: page.description,
      url,
      provider: { "@id": `${SITE.url}/#business` },
      areaServed: { "@type": "AdministrativeArea", name: "ตำบลบางคูวัด อำเภอเมืองปทุมธานี" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  const related = page.related
    .map((s) => getLanding(s))
    .filter((l): l is NonNullable<typeof l> => Boolean(l));

  return (
    <>
      {jsonLd.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />
      ))}
      <Nav />
      <main id="main" className="mx-auto max-w-4xl px-4 pb-24 sm:pb-0">
        <nav aria-label="breadcrumb" className="pt-6 text-sm text-ink-soft">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link href="/" className="hover:text-brand">หน้าแรก</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-ink">{page.h1}</li>
          </ol>
        </nav>

        <header className="pb-10 pt-8">
          <h1 className="text-3xl font-bold leading-tight tracking-tight md:text-5xl">{page.h1}</h1>
          <p className="mt-4 max-w-2xl text-lg text-ink-soft">{page.lead}</p>
          <CallButton size="lg" className="mt-7">{page.cta} {SITE.phone}</CallButton>
        </header>

        <section aria-label="จุดเด่น" className="grid gap-3 sm:grid-cols-2">
          {page.benefits.map((b) => {
            const Icon = ICONS[b.icon];
            return (
              <div key={b.title} className="flex gap-4 rounded-xl2 border border-line p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-light text-brand">
                  <Icon size={22} />
                </span>
                <div>
                  <h2 className="font-semibold">{b.title}</h2>
                  <p className="mt-0.5 text-sm text-ink-soft">{b.desc}</p>
                </div>
              </div>
            );
          })}
        </section>

        {page.sections.map((s) => (
          <section key={s.heading} className="mt-12">
            <h2 className="text-2xl font-bold">{s.heading}</h2>
            {s.body.map((p, i) => (
              <p key={i} className="mt-3 max-w-2xl text-lg leading-relaxed text-ink-soft">{p}</p>
            ))}
          </section>
        ))}

        {page.calculator && (
          <div className="mt-12">
            <IceCalculator />
          </div>
        )}

        <section className="mt-12">
          <h2 className="text-2xl font-bold">เหมาะสำหรับ</h2>
          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {page.audiences.map((a) => (
              <li key={a} className="flex items-center gap-3">
                <IconCheck size={20} className="shrink-0 text-brand" />
                {a}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12 rounded-xl2 bg-frost p-6">
          <h2 className="flex items-center gap-2 text-xl font-bold">
            <IconTruck size={22} className="text-brand" />
            พื้นที่ส่งถึงที่
          </h2>
          <p className="mt-2 text-ink-soft">
            ส่งถึงที่เฉพาะ <strong className="text-ink">{DELIVERY_AREA}</strong> หากอยู่นอกพื้นที่ โทรสอบถามก่อนสั่ง
          </p>
        </section>

        <section className="mt-12" aria-labelledby="faq-h">
          <h2 id="faq-h" className="mb-4 text-2xl font-bold">คำถามที่พบบ่อย</h2>
          <div className="divide-y divide-line rounded-xl2 border border-line">
            {page.faqs.map((f) => (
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

        <section className="mt-12" aria-labelledby="types-h">
          <h2 id="types-h" className="mb-4 text-xl font-bold">ชนิดน้ำแข็งที่สั่งได้</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {PRODUCTS.map((p) => (
              <li key={p.slug}>
                <Link href={`/product/${p.slug}`} className="flex min-h-14 items-center justify-between gap-3 rounded-xl border border-line px-4 font-semibold hover:border-brand hover:text-brand">
                  {p.name}
                  <IconArrowRight size={18} className="shrink-0" />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="mb-4 text-xl font-bold">บริการอื่นๆ</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={`/${r.slug}`} className="flex min-h-14 items-center justify-between gap-3 rounded-xl border border-line px-4 font-semibold hover:border-brand hover:text-brand">
                  {r.h1}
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
