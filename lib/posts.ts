import fs from "fs";
import { z } from "zod";

export type PostData = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  contentHtml: string;
  cover?: string;
  coverKind?: "image" | "p5" | "video" | "audio" | "pdf";
  coverLabel?: string;
  relatedSlugs: string[];
};

// Preserve the original address of the first article migrated from Markdown.
export const legacyPostUrls = {
  schefflera: "eb9c2037-836c-487c-9e1f-150ea9943c9d",
} as const;

const feedSchema = z.object({
  generation: z.number().int().nonnegative(),
  posts: z.array(z.object({
    slug: z.string().uuid(), title: z.string(), publishedAt: z.string().datetime(), excerpt: z.string(),
    contentHtml: z.string(), cover: z.string().url().optional(),
    coverKind: z.enum(["image", "p5", "video", "audio", "pdf"]).optional(), coverLabel: z.string().optional(),
    relatedSlugs: z.array(z.string().uuid()),
  })),
});
const day = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Tokyo", year: "numeric", month: "2-digit", day: "2-digit" });

export function getAllPosts(): PostData[] {
  const filename = process.env.NOTOWA_BLOG_FEED_FILE;
  if (!filename) return [];
  const feed = feedSchema.parse(JSON.parse(fs.readFileSync(filename, "utf8")));
  // The configured Notowa server renders and escapes the article HTML before sending the feed.
  const posts = feed.posts.map(({ publishedAt, ...post }) => ({
    ...post,
    date: day.format(new Date(publishedAt)),
  }));
  if (new Set(posts.map(post => post.slug)).size !== posts.length) throw new Error("Duplicate blog slug");
  return posts.sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}
