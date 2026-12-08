import { getAllPosts, legacyPostUrls } from "@/lib/posts";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import BlogCards from "@/components/BlogCards";
import BlogSketches from "@/components/BlogSketches";

type Props = {
  params: { slug: string };
};

export async function generateStaticParams() {
  const slugs = new Set(getAllPosts().map(post => post.slug));
  for (const [legacy, canonical] of Object.entries(legacyPostUrls)) {
    if (slugs.has(canonical)) slugs.add(legacy);
  }
  return Array.from(slugs, slug => ({ slug }));
}

export default function BlogPostPage({ params }: Props) {
  const { slug } = params;
  const posts = new Map(getAllPosts().map(item => [item.slug, item]));
  const canonical = Object.entries(legacyPostUrls).find(([legacy]) => slug === legacy)?.[1];
  if (canonical && posts.has(canonical)) {
    const path = `/blog/${canonical}/`;
    const destination = (process.env.NEXT_PUBLIC_BASE_PATH || "") + path;
    return (
      <main className="mx-auto max-w-4xl px-6 py-16">
        <meta httpEquiv="refresh" content={`0;url=${destination}`} />
        <Link href={path}>記事を開く</Link>
      </main>
    );
  }
  const post = posts.get(slug);
  if (!post) return notFound();
  const related = post.relatedSlugs.flatMap(id => {
    const match = posts.get(id);
    return match ? [match] : [];
  });

  return (
    <div className="min-h-screen bg-white text-gray-900 font-thin">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link
            href="/blog"
            className="flex items-center space-x-2 text-gray-600 hover:text-black transition-colors duration-300"
          >
            <ChevronLeft size={20} />
            <span className="font-light tracking-wide">Back to Blog</span>
          </Link>
          <Link
            href="/"
            className="font-light text-xl tracking-wide hover:text-gray-600 transition-colors"
          >
            UuU
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 pt-32 pb-20">
        {/* Article Header */}
        <header className="mb-16 text-center">
          <h1 className="text-3xl font-thin tracking-wider mb-4">
            {post.title}
          </h1>
          <p className="text-sm text-gray-500 font-light">
            {post.date}
          </p>
        </header>

        {/* Article Content */}
        <article
          id="blog-article-content"
          className="blog-prose prose prose-lg prose-gray max-w-none
            prose-headings:font-light prose-headings:tracking-wide
            prose-h1:text-2xl prose-h2:text-xl prose-h3:text-lg
            prose-p:font-light prose-p:leading-relaxed prose-p:text-gray-600
            [&>p+p]:mt-6
            prose-a:text-gray-900 prose-a:underline prose-a:decoration-gray-300
            hover:prose-a:decoration-gray-600 prose-a:transition-colors
            prose-strong:font-normal prose-strong:text-gray-900
            prose-code:font-light prose-code:text-gray-800 prose-code:bg-gray-50
            prose-pre:bg-gray-50 prose-pre:border prose-pre:border-gray-200
            prose-blockquote:font-light prose-blockquote:border-gray-300
            prose-ul:font-light prose-ol:font-light
            prose-li:text-gray-600
            [&_img]:mx-auto [&_img]:my-6 [&_img]:h-auto
            [&_img]:w-full [&_img]:max-w-[400px]
            [&_.page-icon]:my-0 [&_.page-icon]:inline-block [&_.page-icon]:h-6 [&_.page-icon]:w-auto
            [&_.public-media]:my-6 [&_.public-media]:text-center
            [&_iframe]:mx-auto [&_iframe]:w-full [&_iframe]:max-w-2xl [&_iframe]:aspect-video
            [&_video]:mx-auto [&_video]:w-full [&_video]:max-w-2xl
            [&_audio]:mx-auto [&_audio]:max-w-full
            [&_.outline-item]:pl-[calc(var(--depth)*1.25rem)] [&_.outline-marker]:mr-2"
          dangerouslySetInnerHTML={{ __html: post.contentHtml }}
        />
        {post.contentHtml.includes("<figure class=\"markup-code\" data-p5-sketch>") && <BlogSketches articleId="blog-article-content" />}

        {related.length > 0 && <section className="blog-related-articles mt-16 border-t border-gray-100 pt-8" aria-labelledby="related-blog-articles">
          <h2 id="related-blog-articles" className="mb-4 text-lg font-light tracking-wide">関連する記事</h2>
          <BlogCards posts={related} />
        </section>}
      </main>

      {/* Footer */}
      <footer className="py-12 px-6 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-gray-500 font-thin tracking-wide">
            © 2026 Akira Murakami. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
