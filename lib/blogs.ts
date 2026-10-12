import { connectMongoDB } from "@/lib/mongodb";
import Blog from "@/models/Blog";


export type BlogDoc = {
  title: string;
  slug: string;
  content: string;
  coverImage: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  publishedAt?: Date | string | null;
  updatedAt?: Date | string | null;
  createdAt?: Date | string | null;
  faqs?: { q: string; a: string }[];
};

// Server-side reads so crawlers receive real HTML. Empty results if the DB is unreachable.
const time = (b: BlogDoc) => new Date((b.publishedAt ?? b.createdAt ?? 0) as string | Date).getTime();

export async function getBlogs(): Promise<BlogDoc[]> {
  try {
    await connectMongoDB();
    const docs = await Blog.find().select({ content: 0 }).lean();
    const list: BlogDoc[] = JSON.parse(JSON.stringify(docs));
    return list.sort((a, b) => time(b) - time(a));
  } catch (e) {
    console.error("getBlogs failed", e);
    return [];
  }
}

export async function getBlog(slug: string): Promise<BlogDoc | null> {
  try {
    await connectMongoDB();
    const doc = await Blog.findOne({ slug }).lean();
    return doc ? JSON.parse(JSON.stringify(doc)) : null;
  } catch (e) {
    console.error("getBlog failed", e);
    return null;
  }
}
