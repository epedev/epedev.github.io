"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "home" },
  { href: "/blog", label: "blog" },
  { href: "/contact", label: "contact" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-40 border-b border-blue-900/60 bg-ink/80 backdrop-blur-sm">
      <div className="max-w-2xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center text-amber-400 tracking-widest text-sm font-bold"
        >
          EPEDEV
          <span className="inline-block w-[2px] h-3.5 ml-1 bg-amber-400 animate-blink" />
        </Link>
        <div className="flex gap-6 text-sm text-blue-400">
          {LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname?.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-1 transition-colors hover:text-amber-400 ${
                  active ? "text-amber-400" : ""
                }`}
              >
                {active && <span className="text-blue-600 mr-1">./</span>}
                {link.label}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
