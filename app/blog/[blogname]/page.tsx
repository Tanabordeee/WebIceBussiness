import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import DOMPurify from "isomorphic-dompurify";
import Nav from "@/app/navbar";
import Footer from "@/app/Footer";
import StickyCallBar from "@/app/StickyCallBar";
import { IconPhone } from "@/app/icons";
import { getBlog, getBlogs } from "@/lib/blogs";
import { SITE } from "@/lib/site";

export const revalidate = 3600;

type Params = Promise<{ blogname: string }>;

// Every article links to the pages that convert readers into orders.
const ORDER_LINKS = [
  { href: "/product", label: "ดูสินค้าน้ำแข็งทั้งหมด" },
  { href: "/ice-delivery-bang-khu-wat", label: "ส่งน้ำแข็งถึงที่ บางคูวัด" },
  { href: "/ice-bucket-rental", label: "เช่าถังน้ำแข็ง" },
  { href: "/ice-for-events", label: "น้ำแข็งงานเลี้ยง พร้อมเครื่องคำนวณปริมาณ" },
];

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { blogname } = await params;
  const slug = decodeURIComponent(blogname);
  const blog = await getBlog(slug);
  if (!blog) return { title: "ไม่พบบทความ", robots: { index: false } };
  const url = `${SITE.url}/blog/${encodeURIComponent(blog.slug)}`;
  return {
    title: { absolute: blog.metaTitle || blog.title },
    description: blog.metaDescription,
    keywords: blog.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: blog.metaTitle || blog.title,
      description: blog.metaDescription,
      url,
      type: "article",
      locale: "th_TH",
      siteName: SITE.name,
      publishedTime: blog.publishedAt ? new Date(blog.publishedAt).toISOString() : undefined,
      images: blog.coverImage ? [{ url: blog.coverImage, alt: blog.title }] : undefined,
    },
    twitter: { card: "summary_large_image", title: blog.metaTitle || blog.title, description: blog.metaDescription },
  };
}

export default async function BlogPage({ params }: { params: Params }) {
  const { blogname } = await params;
  const slug = decodeURIComponent(blogname);
  const blog = await getBlog(slug);
  if (!blog) notFound();

  const url = `${SITE.url}/blog/${encodeURIComponent(blog.slug)}`;
  const related = (await getBlogs()).filter((b) => b.slug !== blog.slug).slice(0, 3);
  const published = blog.publishedAt ?? blog.createdAt ?? undefined;
  const modified = blog.updatedAt ?? published;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: blog.title,
      description: blog.metaDescription,
      image: blog.coverImage || undefined,
      datePublished: published ? new Date(published).toISOString() : undefined,
      dateModified: modified ? new Date(modified).toISOString() : undefined,
      mainEntityOfPage: url,
      inLanguage: "th-TH",
      keywords: (blog.keywords ?? []).join(", "),
      author: { "@id": `${SITE.url}/#business` },
      publisher: { "@id": `${SITE.url}/#business` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "หน้าแรก", item: SITE.url },
        { "@type": "ListItem", position: 2, name: "บทความ", item: `${SITE.url}/blogs` },
        { "@type": "ListItem", position: 3, name: blog.title, item: url },
      ],
    },
  ];
  if (blog.faqs?.length) {
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: blog.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    } as never);
  }

  return (
    <>
      {jsonLd.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />
      ))}
      <Nav />
      <main id="main" className="mx-auto max-w-3xl px-4 pb-24 sm:pb-8">
        <nav aria-label="breadcrumb" className="py-4 text-sm text-ink-soft">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link href="/" className="hover:underline">หน้าแรก</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link href="/blogs" className="hover:underline">บทความ</Link></li>
          </ol>
        </nav>
        <article>
          <h1 className="text-3xl font-bold leading-tight md:text-5xl">{blog.title}</h1>
          {blog.coverImage && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={blog.coverImage}
              alt={blog.title}
              width={1200}
              height={630}
              fetchPriority="high"
              className="my-6 h-auto w-full rounded-xl object-cover"
            />
          )}
          <div
            className="prose-content break-words text-lg leading-relaxed"
            // The page already has one H1 (the title); demote any H1 inside article HTML.
            dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(blog.content).replace(/<(\/?)h1(\s|>)/gi, "<$1h2$2") }}
          />
        </article>
        {blog.faqs && blog.faqs.length > 0 && (
          <section className="mt-10" aria-labelledby="faq-h">
            <h2 id="faq-h" className="mb-3 text-2xl font-bold">คำถามที่พบบ่อย</h2>
            <div className="divide-y divide-line rounded-xl2 border border-line">
              {blog.faqs.map((f) => (
                <div key={f.q} className="px-5 py-4">
                  <h3 className="font-semibold">{f.q}</h3>
                  <p className="mt-1 text-ink-soft">{f.a}</p>
                </div>
              ))}
            </div>
          </section>
        )}
        <aside className="mt-10 rounded-xl2 bg-frost p-6 text-center">
          <h2 className="text-xl font-bold">ต้องการสั่งน้ำแข็ง?</h2>
          <p className="mt-1 text-ink">ร้านโก๋น้ำแข็ง ส่งถึงที่ในปทุมธานี เปิดทุกวัน {SITE.opens}–{SITE.closes} น.</p>
          <a
            href={`tel:${SITE.phoneIntl}`}
            className="mt-4 inline-flex min-h-12 items-center gap-2 rounded-full bg-brand px-8 py-3 text-lg font-semibold text-white hover:bg-brand-dark"
          >
            <IconPhone size={22} />
            โทร {SITE.phone}
          </a>
        </aside>
        <nav className="mt-8" aria-labelledby="order-links-h">
          <h2 id="order-links-h" className="mb-3 text-xl font-bold">สั่งน้ำแข็งกับร้านโก๋น้ำแข็ง</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {ORDER_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="block rounded-xl border border-line px-4 py-3 font-semibold hover:border-brand hover:text-brand">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        {related.length > 0 && (
          <section className="mt-12" aria-labelledby="more-h">
            <h2 id="more-h" className="mb-3 text-xl font-bold">บทความอื่นๆ</h2>
            <ul className="grid gap-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/blog/${encodeURIComponent(r.slug)}`} className="block rounded-xl border border-line px-4 py-3 font-semibold hover:border-brand hover:text-brand">
                    {r.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
      <Footer />
      <StickyCallBar />
    </>
  );
}
