import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/** All posts, newest first. Posts sharing a date fall back to slug so the order is stable. */
export async function getPosts(): Promise<Post[]> {
  return (await getCollection('blog')).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf() || b.slug.localeCompare(a.slug),
  );
}

export const postUrl = (post: Post) => `/blog/${post.slug}/`;

export const readingTime = (post: Post) =>
  `${Math.ceil(post.body.trim().split(/\s+/).length / 200)} min read`;

export const formatDate = (date: Date, month: 'short' | 'long' = 'short') =>
  new Intl.DateTimeFormat('en-US', { month, day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(date);

const labels: Record<string, string> = { ai: 'AI', gke: 'GKE', oauth2: 'OAuth2', 'gateway-api': 'Gateway API' };
export const tagLabel = (tag: string) => {
  const key = tag.toLowerCase();
  return labels[key] ?? key.charAt(0).toUpperCase() + key.slice(1);
};

/** Tags used by at least `min` posts, most used first. */
export function commonTags(posts: Post[], min = 2): string[] {
  const counts = new Map<string, number>();
  for (const post of posts)
    for (const tag of new Set(post.data.tags.map((t) => t.toLowerCase()))) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  return [...counts].filter(([, n]) => n >= min).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([t]) => t);
}

/** Other posts that share the most tags with this one. */
export function relatedPosts(post: Post, posts: Post[], limit = 2): Post[] {
  const own = new Set(post.data.tags.map((t) => t.toLowerCase()));
  const score = (p: Post) => p.data.tags.filter((t) => own.has(t.toLowerCase())).length;
  return posts.filter((p) => p.slug !== post.slug).sort((a, b) => score(b) - score(a)).slice(0, limit);
}
