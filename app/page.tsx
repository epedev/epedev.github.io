import Link from "next/link";
import Image from "next/image";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import TerminalWindow from "@/components/TerminalWindow";
import { getAllPosts } from "@/lib/posts";

const PROJECT = {
  name: "Honeypot Intelligence Platform",
  tag: "flagship",
  desc: "Decoy infrastructure and threat-classification pipeline: Flask decoy on Azure, structured JSON logging, Postgres ingestion, Grafana visualization. Built to collect and categorize live attack traffic at a scale relevant to CERT-level operations.",
  stack: ["Flask", "Postgres", "Docker", "Grafana", "psycopg2"],
  href: "https://github.com/epedev/honeypot-intel-platform",
};

export default function Home() {
  const posts = getAllPosts().slice(0, 2);

  return (
    <main className="min-h-screen bg-[#0a0e14] text-blue-200 font-mono">
      <Nav />

      <div className="max-w-5xl mx-auto px-4 py-12 grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-12">
        {/* LEFT — PROFILE */}
        <aside className="lg:sticky lg:top-12 lg:self-start">
          <div className="w-28 h-28 rounded-full overflow-hidden border-2 border-amber-400/60 mb-5">
            <Image
              src="/avatar.jpg"
              alt="epedev"
              width={224}
              height={224}
              className="w-full h-full object-cover"
              priority
            />
          </div>

          <h1 className="text-lg text-blue-50 mb-1">epedev</h1>
          <p className="text-sm text-amber-400 mb-3">
            Offensive Security Researcher
          </p>
          <p className="text-xs text-blue-400 leading-relaxed mb-6">
            Addis Ababa — web app security, recon, decoy infrastructure.
            Working toward INSA and Ethio-CERT.
          </p>

          <div className="flex flex-col gap-2 text-sm mb-6">
            <Link href="/blog" className="text-blue-400 hover:text-amber-400">
              ./blog
            </Link>
            <a
              href="https://github.com/epedev"
              className="text-blue-400 hover:text-amber-400"
            >
              ./github
            </a>
            <Link
              href="/contact"
              className="text-blue-400 hover:text-amber-400"
            >
              ./contact
            </Link>
          </div>

          <TerminalWindow title="epedev@insa:~">
            <div className="text-blue-500">$ whoami</div>
            <div className="text-blue-100 text-xs mb-3">
              Aspiring red teamer, web app security researcher.
            </div>
            <div className="text-blue-500">$ ls</div>
            <div className="text-blue-300 text-xs">projects/</div>
            <div className="text-blue-300 text-xs">homelab/</div>
            <div className="text-blue-300 text-xs">blog/</div>
            <div className="text-blue-500 mt-2">$ _</div>
          </TerminalWindow>
        </aside>

        {/* RIGHT — CONTENT */}
        <div>
          {/* PROJECT */}
          <section className="pb-16">
            <div className="text-blue-500 text-sm mb-6">$ cat ./project</div>
            <article className="group">
              <div className="flex items-baseline gap-3 mb-1">
                <h2 className="text-blue-100 group-hover:text-amber-400 transition-colors">
                  {PROJECT.name}
                </h2>
                <span className="text-xs text-blue-600">[{PROJECT.tag}]</span>
              </div>
              <p className="text-sm text-blue-300 leading-relaxed mb-3">
                {PROJECT.desc}
              </p>
              <div className="flex flex-wrap gap-2 mb-3">
                {PROJECT.stack.map((s) => (
                  <span
                    key={s}
                    className="text-xs text-blue-500 border border-blue-800 px-2 py-0.5"
                  >
                    {s}
                  </span>
                ))}
              </div>
              <a
                href={PROJECT.href}
                className="text-xs text-blue-500 hover:text-amber-400"
              >
                → repo
              </a>
            </article>
          </section>

          {/* FEATURED BLOGS */}
          <section className="py-16 border-t border-blue-900">
            <div className="text-blue-500 text-sm mb-6">
              $ ls ./blog --featured
            </div>
            {posts.length === 0 ? (
              <p className="text-sm text-blue-600"># no posts yet</p>
            ) : (
              <div className="space-y-6">
                {posts.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="block group"
                  >
                    <h3 className="text-blue-100 group-hover:text-amber-400 transition-colors">
                      {post.title}
                    </h3>
                    <div className="text-xs text-blue-600 mb-1">
                      {post.date}
                    </div>
                    {post.excerpt && (
                      <p className="text-sm text-blue-300">{post.excerpt}</p>
                    )}
                    <span className="text-xs text-blue-500 group-hover:text-amber-400">
                      Read full analysis →
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </section>

          {/* QUICK CONTACT */}
          <section className="py-16 border-t border-blue-900">
            <div className="text-blue-500 text-sm mb-4">$ cat ./contact</div>
            <p className="text-sm text-blue-300 mb-5">
              Open to conversations on offensive security, threat intel
              tooling, and anything CERT-adjacent.
            </p>
            <Link
              href="/contact"
              className="inline-block text-sm border border-amber-400/60 text-amber-400 px-4 py-2 hover:bg-amber-400/10 transition-colors"
            >
              Execute →
            </Link>
          </section>
        </div>
      </div>

      <Footer />
    </main>
  );
}
