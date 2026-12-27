import type { Post as PostType } from "../lib/posts";
import Markdown from "../lib/Markdown";
import { url } from "../lib/url";

export default function Post({ post }: { post: PostType }) {
  return (
    <article>
      <a href={url("blog")} className="mb-6 inline-block text-sm text-mute hover:text-g">← back to writing</a>
      <h1 className="text-2xl font-bold leading-tight text-white sm:text-3xl">{post.title}</h1>
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-mute">
        <span><time dateTime={post.date}>{post.date}</time>, {post.minutes} min read</span>
        {post.tags.length > 0 && (
          <span className="flex flex-wrap gap-2 text-xs text-cy">
            {post.tags.map((t) => (
              <span key={t}>#{t}</span>
            ))}
          </span>
        )}
      </div>
      {post.image && (
        <img
          src={import.meta.env.BASE_URL + post.image}
          alt={post.title}
          className="mt-6 w-full rounded-md border border-line object-cover"
        />
      )}
      <Markdown source={post.body} />
    </article>
  );
}
