import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PromptHeader from "@/components/PromptHeader";
import { getAllPosts } from "@/lib/posts";

export const metadata = { title: "Blog — epedev" };

export default function BlogIndex() {
  const posts = getAllPosts();

  return (
    <main className="min-h-screen text-blue-200 font-mono">
      <Nav />
      <div className="max-w-2xl mx-auto px-4 py-16">
        <PromptHeader>ls ./posts</PromptHeader>
        <ul className="space-y-1">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="group block border border-transparent hover:border-blue-900/60 rounded-md -mx-3 px-3 py-3 transition-colors"
              >
                <span className="text-blue-300 group-hover:text-amber-400 transition-colors">
                  {post.title}
                </span>
                <div className="text-sm text-blue-600">{post.date}</div>
                {post.excerpt && (
                  <p className="text-sm text-blue-300/80 mt-1">
                    {post.excerpt}
                  </p>
                )}
              </Link>
            </li>
          ))}
          {posts.length === 0 && (
            <li className="text-blue-600"># no posts yet</li>
          )}
        </ul>
      </div>
      <Footer />
    </main>
  );
}
