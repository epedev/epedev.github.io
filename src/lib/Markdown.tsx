import { useState, type ReactNode } from "react";
import { safeHref } from "./url";

/** Tiny dependency-free markdown renderer: headings, paragraphs, lists, tables, fenced code, inline code/bold/links. */

function inline(text: string): ReactNode[] {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g);
  return parts.map((p, i) => {
    if (!p) return null;
    if (p.startsWith("`") && p.endsWith("`"))
      return (
        <code key={i} className="rounded-sm border border-line bg-panel2 px-1.5 py-0.5 text-[0.92em] text-am">
          {p.slice(1, -1)}
        </code>
      );
    if (p.startsWith("**") && p.endsWith("**"))
      return (
        <strong key={i} className="font-bold text-white">
          {inline(p.slice(2, -2))}
        </strong>
      );
    if (p.startsWith("*") && p.endsWith("*"))
      return (
        <em key={i} className="italic text-fg">
          {inline(p.slice(1, -1))}
        </em>
      );
    const link = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link)
      return (
        <a key={i} href={safeHref(link[2])} className="prose-link">
          {link[1]}
        </a>
      );
    return <span key={i}>{p}</span>;
  });
}

function CodeBlock({ lang, code }: { lang: string; code: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      /* clipboard unavailable */
    }
  };
  return (
    <div className="my-6 overflow-hidden rounded-md border border-line bg-bg">
      <div className="flex items-center justify-between border-b border-line bg-panel2 px-3 py-1.5 text-xs text-mute">
        <span>{lang || "text"}</span>
        <button onClick={copy} className="transition-colors hover:text-g" aria-label="Copy code">
          {copied ? "copied ✓" : "copy"}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 text-[13px] leading-relaxed text-g/90">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function Table({ rows }: { rows: string[][] }) {
  const [head, ...body] = rows;
  const shareIdx = head.findIndex((h) => /share|%/i.test(h));
  return (
    <div className="my-6 overflow-x-auto rounded-md border border-line">
      <table className="w-full min-w-[480px] border-collapse text-left text-[13px]">
        <thead>
          <tr className="bg-panel2 text-xs uppercase tracking-wider text-mute">
            {head.map((h, i) => (
              <th key={i} className="px-4 py-2 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {body.map((r, ri) => (
            <tr key={ri} className="border-t border-line transition-colors hover:bg-g/5">
              {r.map((c, ci) => {
                const pct = ci === shareIdx ? parseFloat(c) : NaN;
                return (
                  <td key={ci} className="px-4 py-2 align-middle">
                    {Number.isNaN(pct) ? (
                      ci === 0 ? <span className="text-cy">{inline(c)}</span> : inline(c)
                    ) : (
                      <div className="flex items-center gap-3">
                        <span className="w-12 shrink-0 text-right tabular-nums">{c}</span>
                        <div className="h-1.5 w-28 overflow-hidden rounded-full bg-line">
                          <div className="h-full rounded-full bg-g" style={{ width: `${Math.min(100, pct * 2.4)}%` }} />
                        </div>
                      </div>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Markdown({ source }: { source: string }) {
  const lines = source.replace(/\r/g, "").split("\n");
  const out: ReactNode[] = [];
  let i = 0;
  let k = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (!line.trim()) {
      i++;
      continue;
    }

    // fenced code
    const fence = line.match(/^```(\w*)/);
    if (fence) {
      const buf: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) buf.push(lines[i++]);
      i++;
      out.push(<CodeBlock key={k++} lang={fence[1]} code={buf.join("\n")} />);
      continue;
    }

    // headings
    const h = line.match(/^(#{1,4})\s+(.*)$/);
    if (h) {
      const level = h[1].length;
      const Tag = level <= 2 ? "h2" : level === 3 ? "h3" : "h4";
      out.push(
        <Tag
          key={k++}
          className={
            level <= 2
              ? "mb-4 mt-12 text-xl font-bold text-white"
              : "mb-3 mt-8 text-base font-bold text-cy"
          }
        >
          {inline(h[2])}
        </Tag>,
      );
      i++;
      continue;
    }

    // horizontal rule
    if (/^---+$/.test(line.trim())) {
      out.push(<hr key={k++} className="my-8 border-line" />);
      i++;
      continue;
    }

    // blockquote
    if (line.trim().startsWith(">")) {
      const buf: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        buf.push(lines[i].trim().replace(/^>\s?/, ""));
        i++;
      }
      out.push(
        <blockquote key={k++} className="my-6 border-l-2 border-g pl-4 text-mute italic">
          {inline(buf.join(" "))}
        </blockquote>,
      );
      continue;
    }

    // table
    if (line.trim().startsWith("|")) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        const cells = lines[i].trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
        if (!cells.every((c) => /^:?-+:?$/.test(c))) rows.push(cells);
        i++;
      }
      out.push(<Table key={k++} rows={rows} />);
      continue;
    }

    // lists
    if (/^(\s*[-*]\s+|\s*\d+\.\s+)/.test(line)) {
      const ordered = /^\s*\d+\./.test(line);
      const items: string[] = [];
      while (i < lines.length && /^(\s*[-*]\s+|\s*\d+\.\s+)/.test(lines[i])) {
        items.push(lines[i].replace(/^(\s*[-*]\s+|\s*\d+\.\s+)/, ""));
        i++;
      }
      out.push(
        <ul key={k++} className="my-5 space-y-2">
          {items.map((it, n) => (
            <li key={n} className="flex gap-3">
              <span className="w-5 shrink-0 text-right text-g">{ordered ? `${n + 1}.` : "▸"}</span>
              <span>{inline(it)}</span>
            </li>
          ))}
        </ul>,
      );
      continue;
    }

    // paragraph
    const buf: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].startsWith("```") &&
      !/^#{1,4}\s/.test(lines[i]) &&
      !/^---+$/.test(lines[i].trim()) &&
      !lines[i].trim().startsWith(">") &&
      !lines[i].trim().startsWith("|") &&
      !/^(\s*[-*]\s+|\s*\d+\.\s+)/.test(lines[i])
    ) {
      buf.push(lines[i++]);
    }
    out.push(
      <p key={k++} className="my-5 leading-[1.85] text-fg/90">
        {inline(buf.join(" "))}
      </p>,
    );
  }

  return <div>{out}</div>;
}
