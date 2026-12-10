import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, getNativeSlugs, loadNativePost } from "@/lib/posts";

export function generateStaticParams() {
  return getNativeSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  if (!getNativeSlugs().includes(slug)) return {};
  const { meta } = await loadNativePost(slug);
  return { title: meta.title };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  if (!getNativeSlugs().includes(slug)) notFound();
  const { Content, meta } = await loadNativePost(slug);

  return (
    <main className="mx-auto max-w-2xl px-6 pt-32 pb-24">
      <Link href="/blog" className="text-sm text-muted hover:text-white">
        ← Blog
      </Link>
      <h1 className="mt-8 text-4xl leading-tight font-bold tracking-tighter md:text-5xl">
        {meta.title}
      </h1>
      <time dateTime={meta.date} className="mt-4 block text-sm text-muted">
        {formatDate(meta.date)}
      </time>
      <article className="mt-12">
        <Content />
      </article>
    </main>
  );
}
