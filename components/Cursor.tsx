export default function Cursor({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block w-[0.55em] h-[1em] translate-y-[0.15em] bg-amber-400 animate-blink ${className}`}
    />
  );
}
