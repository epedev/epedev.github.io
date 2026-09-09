export default function PromptHeader({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`flex items-center gap-2 text-sm text-blue-500 mb-6 ${className}`}
    >
      <span className="text-amber-400/70">$</span>
      <span>{children}</span>
    </div>
  );
}
