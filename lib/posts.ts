import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";
import { z } from "zod";

export type PostFrontmatter = {
  title: string;
  date: string;
  excerpt?: string;
};

export type PostData = {
  slug: string;
  frontmatter: PostFrontmatter;
  content?: string;
  contentHtml?: string;
  cover?: string;
  coverKind?: "image" | "p5" | "video" | "audio" | "pdf";
  coverLabel?: string;
  relatedSlugs?: string[];
};

const postsDir = path.join(process.cwd(), "content");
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

function notowaPosts(): PostData[] {
  const filename = process.env.NOTOWA_BLOG_FEED_FILE;
  if (!filename) return [];
  const feed = feedSchema.parse(JSON.parse(fs.readFileSync(filename, "utf8")));
  // The configured Notowa server renders and escapes the article HTML before sending the feed.
  return feed.posts.map(post => ({ ...post, frontmatter: {
    title: post.title, date: day.format(new Date(post.publishedAt)), excerpt: post.excerpt,
  } }));
}

function markdownPost(filename: string): PostData {
  const file = fs.readFileSync(path.join(postsDir, filename), "utf8");
  const { data, content } = matter(file);
  const image = /^!\[([^\]]*)\]\(([^\s)]+)\)/m.exec(content);
  return { slug: filename.slice(0, -3), frontmatter: data as PostFrontmatter, content,
    cover: image?.[2], coverKind: image ? "image" : undefined };
}

export async function getPostBySlugWithHtml(slug: string): Promise<PostData | undefined> {
  const post = getAllPosts().find(item => item.slug === slug);
  if (!post || post.content === undefined) return post;
  const processed = await remark().use(html).process(post.content);
  return { ...post, contentHtml: processed.toString() };
}

export function getAllPosts(): PostData[] {
  const posts = fs.readdirSync(postsDir).filter(file => file.endsWith(".md")).map(markdownPost).concat(notowaPosts());
  if (new Set(posts.map(post => post.slug)).size !== posts.length) throw new Error("Duplicate blog slug");
  return posts.sort((a, b) => b.frontmatter.date.localeCompare(a.frontmatter.date) || a.slug.localeCompare(b.slug));
}
