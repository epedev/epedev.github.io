export type Post = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  image: string;
  tags: string[];
  body: string;
  minutes: number;
};

const files = import.meta.glob("../content/posts/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

function unquote(v: string) {
  return v.trim().replace(/^["']|["']$/g, "");
}

function parse(slug: string, raw: string): Post {
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  const meta: Record<string, string> = {};
  const body = m ? m[2] : raw;
  if (m) {
    for (const line of m[1].split("\n")) {
      const i = line.indexOf(":");
      if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
    }
  }
  let tags: string[] = [];
  try {
    tags = JSON.parse(meta.tags || "[]");
  } catch {
    tags = [];
  }
  const words = body.split(/\s+/).length;
  return {
    slug,
    title: unquote(meta.title || slug),
    date: unquote(meta.date || ""),
    excerpt: unquote(meta.excerpt || ""),
    image: unquote(meta.image || ""),
    tags,
    body,
    minutes: Math.max(1, Math.round(words / 220)),
  };
}

export const posts: Post[] = Object.entries(files)
  .map(([path, raw]) => parse(path.split("/").pop()!.replace(/\.md$/, ""), raw))
  .sort((a, b) => b.date.localeCompare(a.date));

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
