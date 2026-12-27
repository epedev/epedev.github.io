import { posts } from "../lib/posts";
import { url } from "../lib/url";

// Used by the home page
export function PostList() {
  return (
    <ul className="space-y-6">
      {posts.map((p) => (
        <li key={p.slug} className="glow">
          <a href={url(`blog/${p.slug}`)} className="font-bold text-cy hover:underline">{p.title}</a>
          <p className="mt-1">{p.excerpt}</p>
          <p className="mt-1 text-sm text-mute">{p.date}, {p.minutes} min read</p>
        </li>
      ))}
    </ul>
  );
}

// The blog page
export default function Blog() {
  return (
    <div>
      <h1 className="border-l-4 border-g pl-5 text-2xl font-bold uppercase text-white">Blogs / Writeups</h1>
      <p className="mb-10 mt-6 text-mute">A collection of my projects and write-ups.</p>
      <ul className="grid gap-8 md:grid-cols-2">
        {posts.map((p) => (
          <li key={p.slug} className="glow overflow-hidden p-0!">
            <a href={url(`blog/${p.slug}`)} className="group flex h-full flex-col">
              {p.image && (
                <img
                  src={import.meta.env.BASE_URL + p.image}
                  alt=""
                  loading="lazy"
                  className="aspect-video w-full border-b border-line object-cover object-top"
                />
              )}
              <div className="flex flex-1 flex-col p-6">
                <h2 className="text-xl font-bold text-g group-hover:underline">{p.title}</h2>
                <p className="mt-3">{p.excerpt}</p>
                {p.tags.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2 text-xs text-cy">
                    {p.tags.map((t) => (
                      <span key={t}>#{t}</span>
                    ))}
                  </div>
                )}
                <p className="mt-3 text-sm text-mute">{p.date}, {p.minutes} min read</p>
                <span className="mt-auto pt-5 text-sm font-bold uppercase text-g">Read full analysis →</span>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}