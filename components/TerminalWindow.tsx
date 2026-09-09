export default function TerminalWindow({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="group border border-blue-900/60 bg-panel-raised rounded-md overflow-hidden transition-shadow hover:shadow-glow-sm">
      <div className="flex items-center gap-2 px-3 py-2 border-b border-blue-900/60 bg-panel">
        <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
        <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
        <span className="ml-2 text-xs text-blue-600">{title}</span>
      </div>
      <div className="p-4 text-sm leading-relaxed">{children}</div>
    </div>
  );
}
