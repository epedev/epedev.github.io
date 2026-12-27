import type { ReactNode } from "react";
import { profile } from "./data";
import { url } from "./lib/url";
import { getPost, posts } from "./lib/posts";
import Home from "./pages/Home";
import Blog from "./pages/Blog";
import Post from "./pages/Post";
import Contact from "./pages/Contact";

export type Route = { title: string; description: string; node: ReactNode };

export function resolve(path: string): Route {
  const p = path.replace(/index\.html$/, "").replace(/^\/+|\/+$/g, "");
  const title = (t: string) => `${t} | ${profile.handle}`;
  if (p === "") return { title: `${profile.handle}: ${profile.tagline}`, description: profile.bio, node: <Home /> };
  if (p === "blog") return { title: title("Writing"), description: profile.bio, node: <Blog /> };
  if (p === "contact") return { title: title("Contact"), description: "How to reach " + profile.handle, node: <Contact /> };
  const post = p.startsWith("blog/") ? getPost(p.slice(5)) : undefined;
  if (post) return { title: title(post.title), description: post.excerpt, node: <Post post={post} /> };
  return {
    title: title("Not found"),
    description: "Page not found",
    node: <p>No such page. <a className="prose-link" href={url("/")}>Go home</a></p>,
  };
}

export const paths = ["", "blog", "contact", ...posts.map((p) => `blog/${p.slug}`)];

export default function App({ path }: { path: string }) {
  const clean = path.replace(/index\.html$/, "").replace(/^\/+|\/+$/g, "");
  const isBlog = clean === "blog" || clean.startsWith("blog/");
  const isContact = clean === "contact";

  return (
    <div className="mx-auto max-w-3xl px-5 py-6 sm:py-10">
      <header className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4">
        <a href={url("/")} className="font-bold text-g">{profile.handle}@{profile.host}:~$</a>
        <nav aria-label="Primary" className="flex gap-5">
          <a href={url("blog")} className={isBlog ? "text-g" : "hover:text-g"}>blog</a>
          <a href={url("contact")} className={isContact ? "text-g" : "hover:text-g"}>contact</a>
          <a href={profile.github} className="hover:text-g">github</a>
        </nav>
      </header>
      <main>{resolve(path).node}</main>
      <footer className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-4 text-xs text-mute">
        <span>{profile.handle}@{profile.host} — {profile.tagline}</span>
        <a href={profile.github} className="hover:text-g">github.com/{profile.handle}</a>
      </footer>
    </div>
  );
}
