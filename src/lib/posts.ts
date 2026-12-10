import fs from "node:fs";
import path from "node:path";
import { externalPosts } from "@/content/external-posts";

// Native Posts are MDX files in src/content/posts. Each exports:
//   export const meta = { title: "...", date: "YYYY-MM-DD" }
// The file name (minus .mdx) is the slug: /blog/<slug>.

export type PostMeta = { title: string; date: string };

export type FeedItem =
  | { kind: "native"; slug: string; title: string; date: string }
  | { kind: "external"; url: string; source: string; title: string; date: string };

const postsDir = path.join(process.cwd(), "src/content/posts");

export function getNativeSlugs(): string[] {
  return fs
    .readdirSync(postsDir)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

export async function loadNativePost(slug: string) {
  const mod = await import(`@/content/posts/${slug}.mdx`);
  return { Content: mod.default as React.ComponentType, meta: mod.meta as PostMeta };
}

export async function getFeed(): Promise<FeedItem[]> {
  const native = await Promise.all(
    getNativeSlugs().map(async (slug) => {
      const { meta } = await loadNativePost(slug);
      return { kind: "native" as const, slug, ...meta };
    }),
  );
  const external = externalPosts.map((p) => ({ kind: "external" as const, ...p }));
  return [...native, ...external].sort((a, b) => b.date.localeCompare(a.date));
}

export function formatDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}
