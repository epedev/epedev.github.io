export default function Footer() {
  return (
    <footer className="border-t border-blue-900/60 mt-16">
      <div className="max-w-2xl mx-auto px-4 py-8 text-xs text-blue-700 flex items-center gap-1">
        <span className="text-blue-600">$</span>
        <span>
          © {new Date().getFullYear()} epedev — offensive security research
          log.
        </span>
        <span className="inline-block w-[1px] h-3 ml-0.5 bg-blue-700 animate-blink" />
      </div>
    </footer>
  );
}
