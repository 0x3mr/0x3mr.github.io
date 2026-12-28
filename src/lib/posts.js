/**
 * Each Markdown file needs a title and a quoted YYYY-MM-DD date.
 * Add externalUrl to link directly to another site instead of writing a body.
 * @typedef {{ title: string, date: string, excerpt?: string, externalUrl?: string }} PostMeta
 * @typedef {PostMeta & { slug: string }} Post
 */
/** @type {Record<string, PostMeta>} */
const modules = import.meta.glob("/src/lib/posts/*.md", {
  eager: true,
  import: "metadata",
});

/** @type {Post[]} */
export const posts = Object.entries(modules)
  .map(([path, metadata]) => ({
    slug: path.split("/").pop()?.replace(/\.md$/, "") ?? "",
    ...metadata,
  }))
  .sort((a, b) => b.date.localeCompare(a.date));

/** @param {Post} post */
export function postLink(post) {
  if (post.externalUrl) {
    return {
      href: post.externalUrl,
      target: "_blank",
      rel: "noopener noreferrer",
      "aria-label": post.title + " (opens in a new tab)",
    };
  }

  return { href: `/old/blog/${post.slug}` };
}

/** @param {string} slug */
export function getPost(slug) {
  return posts.find((p) => p.slug === slug);
}
