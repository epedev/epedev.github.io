import { useEffect, useRef, useState, type ReactNode } from "react";
import { profile, project, telemetry } from "../data";
import { url } from "../lib/url";
import { posts } from "../lib/posts";
import { Prompt } from "./ui";

const go = (path: string) => window.location.assign(url(path));

type Entry = { id: number; cmd: string; out: ReactNode };

const COMMANDS = ["help", "whoami", "ls", "cat", "cd", "open", "stats", "clear", "date", "echo", "uname", "history", "exit"];

const Dim = ({ children }: { children: ReactNode }) => <span className="text-mute">{children}</span>;

export default function Terminal() {
  const [entries, setEntries] = useState<Entry[]>([
    {
      id: 0,
      cmd: "",
      out: (
        <Dim>
          Type <span className="text-g">help</span> to see what this shell can do. Try <span className="text-g">cat project</span>.
        </Dim>
      ),
    },
  ]);
  const [value, setValue] = useState("");
  const [hist, setHist] = useState<string[]>([]);
  const [hi, setHi] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const idRef = useRef(1);

  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [entries]);

  const run = (raw: string): ReactNode => {
    const [c, ...args] = raw.trim().split(/\s+/);
    const a = args.join(" ");
    switch (c) {
      case "help":
        return (
          <div className="grid grid-cols-[auto_1fr] gap-x-6">
            {[
              ["whoami", "who am I"],
              ["ls [dir]", "list what's here (try: ls blog)"],
              ["cat <file>", "project · telemetry · contact · README.md · blog/<slug>"],
              ["stats", "honeypot telemetry summary"],
              ["cd <dir>", "blog · contact · home"],
              ["open <slug>", "open a blog post"],
              ["history", "commands you've run"],
              ["clear", "wipe the screen"],
            ].map(([k, v]) => (
              <div key={k} className="contents">
                <span className="text-g">{k}</span>
                <span className="text-mute">{v}</span>
              </div>
            ))}
          </div>
        );
      case "whoami":
        return `${profile.handle} — ${profile.role.toLowerCase()}`;
      case "uname":
        return "SEC-OS 1.0 epedev x86_64 GNU/React";
      case "date":
        return new Date().toString();
      case "echo":
        return a;
      case "history":
        return hist.length ? hist.map((h, i) => <div key={i}><Dim>{String(i + 1).padStart(3)}  </Dim>{h}</div>) : <Dim>empty</Dim>;
      case "stats":
        return (
          <div>
            <div className="text-am">{telemetry.total.toLocaleString()} labeled requests</div>
            {telemetry.rows.map((r) => (
              <div key={r.cat} className="flex justify-between gap-4">
                <span className="text-cy">{r.cat}</span>
                <span className="tabular-nums text-mute">{r.n.toLocaleString()} ({r.pct}%)</span>
              </div>
            ))}
          </div>
        );
      case "ls":
        if (args[0]?.replace(/\/$/, "") === "blog") {
          return (
            <div className="space-y-1">
              {posts.map((p) => (
                <div key={p.slug}>
                  <span className="text-g">{p.slug}.md</span> <Dim>— {p.date}</Dim>
                </div>
              ))}
            </div>
          );
        }
        return (
          <div className="flex flex-wrap gap-x-6">
            <span className="text-cy">blog/</span>
            <span className="text-cy">contact/</span>
            <span className="text-am">project</span>
            <span className="text-am">telemetry</span>
            <span>README.md</span>
          </div>
        );
      case "cd": {
        const t = (args[0] || "~").replace(/\/$/, "");
        if (["~", "home", "/"].includes(t)) return go("/"), <Dim>→ ~/home</Dim>;
        if (t === "blog") return go("/blog"), <Dim>→ ~/blog</Dim>;
        if (t === "contact") return go("/contact"), <Dim>→ ~/contact</Dim>;
        return `cd: no such file or directory: ${t}`;
      }
      case "open":
      case "cat": {
        const t = args[0]?.replace(/^blog\//, "").replace(/\.md$/, "");
        if (!t) return `${c}: missing operand`;
        const post = posts.find((p) => p.slug === t);
        if (post) return go(`/blog/${post.slug}`), <Dim>opening {post.slug}.md …</Dim>;
        if (c === "cat" && t === "project")
          return (
            <div>
              <div className="text-am">{project.name}</div>
              <div className="text-fg/80">{project.blurb}</div>
              <div className="mt-1 text-cy">{project.stack.join(" · ")}</div>
              <a href={project.repo} target="_blank" rel="noreferrer" className="prose-link">repo</a>
            </div>
          );
        if (c === "cat" && t === "telemetry") return run("stats");
        if (c === "cat" && t === "contact") return go("/contact"), <Dim>opening contact …</Dim>;
        if (c === "cat" && t.toLowerCase() === "readme")
          return `${profile.bio}`;
        return `${c}: ${t}: no such file`;
      }
      case "exit":
        return go("/"), <Dim>there is no escape. back to ~/home</Dim>;
      case "":
        return null;
      default:
        return <span className="text-rd">zsh: command not found: {c}</span>;
    }
  };

  const submit = () => {
    const raw = value;
    setValue("");
    setHi(-1);
    if (!raw.trim()) {
      setEntries((e) => [...e, { id: idRef.current++, cmd: "", out: null }]);
      return;
    }
    setHist((h) => [...h, raw]);
    if (raw.trim() === "clear") {
      setEntries([]);
      return;
    }
    const out = run(raw);
    setEntries((e) => [...e, { id: idRef.current++, cmd: raw, out }]);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") submit();
    else if (e.key === "ArrowUp") {
      e.preventDefault();
      const ni = Math.min(hist.length - 1, hi + 1);
      if (ni >= 0) {
        setHi(ni);
        setValue(hist[hist.length - 1 - ni]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const ni = Math.max(-1, hi - 1);
      setHi(ni);
      setValue(ni >= 0 ? hist[hist.length - 1 - ni] : "");
    } else if (e.key === "Tab" && value && !e.shiftKey) {
      e.preventDefault();
      const [first, ...rest] = value.split(/\s+/);
      if (rest.length === 0) {
        const m = COMMANDS.filter((c) => c.startsWith(first));
        if (m.length === 1) setValue(m[0] + " ");
      } else {
        const opts = ["project", "telemetry", "contact", "README.md", "blog", "home", ...posts.map((p) => p.slug)];
        const m = opts.filter((o) => o.startsWith(rest[rest.length - 1]));
        if (m.length === 1) setValue([first, ...rest.slice(0, -1), m[0]].join(" "));
      }
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setEntries([]);
    }
  };

  return (
    <div
      className="cursor-text overflow-hidden rounded-md border border-line bg-bg"
      onClick={() => inputRef.current?.focus()}
    >
      <div className="flex items-center justify-between border-b border-line bg-panel2 px-3 py-1.5 text-xs text-mute">
        <span>interactive shell</span>
        <span>tab · ↑↓ · ctrl+l</span>
      </div>
      <div ref={bodyRef} className="max-h-72 min-h-40 space-y-2 overflow-y-auto p-4 text-[13px]" aria-live="polite">
        {entries.map((en) => (
          <div key={en.id}>
            {en.cmd !== "" && (
              <div className="break-all">
                <Prompt path="~" />
                <span className="text-white">{en.cmd}</span>
              </div>
            )}
            {en.out && <div className="whitespace-pre-wrap pl-0 text-fg/85">{en.out}</div>}
          </div>
        ))}
        <div className="flex items-center">
          <Prompt path="~" />
          <input
            ref={inputRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKeyDown}
            spellCheck={false}
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
            aria-label="Terminal input"
            className="min-w-0 flex-1 bg-transparent text-white caret-g outline-none"
          />
        </div>
      </div>
    </div>
  );
}
