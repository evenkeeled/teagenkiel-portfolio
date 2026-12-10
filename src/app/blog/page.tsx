import type { Metadata } from "next";
import Link from "next/link";
import { formatDate, getFeed } from "@/lib/posts";

export const metadata: Metadata = { title: "Blog" };

export default async function BlogPage() {
  const feed = await getFeed();

  return (
    <main className="mx-auto max-w-4xl px-6 pt-32 pb-24 md:px-12">
      <h1 className="text-5xl font-bold tracking-tighter md:text-7xl">Blog</h1>
      <ul className="mt-16 border-t border-white/20">
        {feed.map((post) => {
          const body = (
            <>
              <time dateTime={post.date} className="shrink-0 text-sm text-muted sm:w-32">
                {formatDate(post.date)}
              </time>
              <span className="flex-1 text-lg leading-snug group-hover:underline">
                {post.title}
              </span>
              {post.kind === "external" && (
                <span className="shrink-0 text-sm text-muted">{post.source} ↗</span>
              )}
            </>
          );
          const className =
            "group flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:gap-6";

          return (
            <li key={post.kind === "native" ? post.slug : post.url} className="border-b border-white/20">
              {post.kind === "native" ? (
                <Link href={`/blog/${post.slug}`} className={className}>
                  {body}
                </Link>
              ) : (
                <a href={post.url} target="_blank" rel="noopener noreferrer" className={className}>
                  {body}
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </main>
  );
}
