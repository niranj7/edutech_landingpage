export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[oklch(0.13_0.04_260)] py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
        <div className="font-heading flex items-center gap-2 text-lg font-bold">
          <div className="glow-cyan size-2.5 rounded-full bg-cyan" />
          EDUnexr
        </div>
        <div className="text-center text-sm font-medium text-text-muted">BrainnixLearning © 2025. All rights reserved.</div>
        <ul className="flex gap-6 text-sm font-medium text-text-muted">
          {["Privacy", "Terms", "Docs", "Contact"].map((l) => (
            <li key={l}><a href="#" className="transition-colors hover:text-foreground">{l}</a></li>
          ))}
        </ul>
      </div>
    </footer>
  );
}