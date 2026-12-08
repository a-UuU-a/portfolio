import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { PostData } from "@/lib/posts";

export default function BlogCards({ posts }: { posts: PostData[] }) {
  return <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
    {posts.map(post => <article key={post.slug} className="group min-w-0">
      <Link href={`/blog/${post.slug}`} className="flex aspect-square flex-col overflow-hidden rounded-lg border border-gray-200 p-3 transition-colors hover:bg-gray-50 sm:p-4">
        <div className="flex items-start justify-between gap-2">
          <h2 className="line-clamp-2 text-base font-light leading-snug text-gray-900 sm:text-lg">{post.frontmatter.title}</h2>
          <ArrowUpRight size={15} aria-hidden="true" className="mt-0.5 shrink-0 text-gray-400" />
        </div>
        {post.cover && <div className="my-2 min-h-0 flex-1 overflow-hidden rounded bg-gray-50">
          <img src={post.cover} alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer" className="h-full w-full object-contain" />
        </div>}
        {!post.cover && post.frontmatter.excerpt && <p className="mt-2 line-clamp-3 text-sm font-light leading-relaxed text-gray-600">{post.frontmatter.excerpt}</p>}
        <time dateTime={post.frontmatter.date} className="mt-auto pt-2 text-xs font-light text-gray-500">{post.frontmatter.date}</time>
      </Link>
    </article>)}
  </div>;
}
