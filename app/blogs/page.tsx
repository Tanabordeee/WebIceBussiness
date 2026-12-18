import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Nav from "../navbar";
import Footer from "../Footer";
import StickyCallBar from "../StickyCallBar";
import { getBlogs } from "@/lib/blogs";

export const revalidate = 3600;

export const metadata: Metadata = {
  // Root layout template appends " | ร้านโก๋น้ำแข็ง"; do not repeat the shop name here.
  title: "บทความน้ำแข็ง ความรู้เรื่องน้ำแข็ง ร้านน้ำแข็งใกล้ฉัน",
  description:
    "รวมบทความเกี่ยวกับน้ำแข็ง การเลือกน้ำแข็งหลอดเล็ก หลอดใหญ่ น้ำแข็งป่น การเช่าถังน้ำแข็ง และเคล็ดลับสำหรับร้านค้าและงานเลี้ยง จากร้านโก๋น้ำแข็ง ปทุมธานี",
  alternates: { canonical: "https://www.tpices.com/blogs" },
};

export default async function BlogsPage() {
  const blogs = await getBlogs();
  return (
    <>
      <Nav />
      <main id="main" className="mx-auto max-w-6xl px-4 pb-24 sm:pb-8">
        <h1 className="py-8 text-center text-3xl font-bold md:text-4xl">บทความเกี่ยวกับน้ำแข็ง</h1>
        {blogs.length === 0 ? (
          <p className="py-16 text-center text-ink-soft">ยังไม่มีบทความในขณะนี้</p>
        ) : (
          <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {blogs.map((b) => (
              <li key={b.slug}>
                <Link
                  href={`/blog/${encodeURIComponent(b.slug)}`}
                  className="block h-full rounded-xl2 border border-line bg-white p-5  transition hover:shadow-lg"
                >
                  {b.coverImage && (
                    <div className="relative mb-3 aspect-video w-full overflow-hidden rounded-lg">
                      <Image
                        src={b.coverImage}
                        alt={b.title}
                        fill
                        sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 31vw"
                        className="object-cover"
                        unoptimized
                      />
                    </div>
                  )}
                  <h2 className="text-xl font-semibold">{b.title}</h2>
                  {b.metaDescription && (
                    <p className="mt-2 line-clamp-3 text-sm text-ink-soft">{b.metaDescription}</p>
                  )}
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {(b.keywords ?? []).slice(0, 4).map((tag) => (
                      <li key={tag} className="rounded-full bg-brand-light px-3 py-1 text-sm text-brand-dark">
                        #{tag}
                      </li>
                    ))}
                  </ul>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </main>
      <div className="flex w-full justify-center">
        <Footer />
      </div>
      <StickyCallBar />
    </>
  );
}
