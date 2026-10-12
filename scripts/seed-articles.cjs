// Inserts the bundled articles into MongoDB. Never overwrites an existing slug.
// Usage: DB_CONN_STRING="mongodb+srv://..." node scripts/seed-articles.cjs [--dry-run]
const { MongoClient } = require("mongodb");
const articles = require("./articles-seed.json");

(async () => {
  const uri = process.env.DB_CONN_STRING;
  if (!uri) throw new Error("Set DB_CONN_STRING");
  const dry = process.argv.includes("--dry-run");
  const client = new MongoClient(uri);
  await client.connect();
  const col = client.db(process.env.DB_NAME || undefined).collection("blogs");
  const now = new Date();
  for (const a of articles) {
    const doc = { ...a, publishedAt: new Date(a.publishedAt), createdAt: now, updatedAt: now };
    if (dry) {
      console.log("would upsert:", a.slug, (await col.countDocuments({ slug: a.slug })) ? "(exists, skipped)" : "(new)");
      continue;
    }
    const r = await col.updateOne({ slug: a.slug }, { $setOnInsert: doc }, { upsert: true });
    console.log(a.slug, r.upsertedCount ? "inserted" : "already exists, skipped");
  }
  await client.close();
})().catch((e) => { console.error(e.message); process.exit(1); });
