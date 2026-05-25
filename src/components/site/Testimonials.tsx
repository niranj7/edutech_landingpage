const quotes = [
  { text: "Posted a DSA request at 9 PM. Had 5 bids by 9:30. The AI Trust Score made choosing easy — no guesswork, no anxiety.", name: "Nikita K.", role: "B.Tech 3rd Year · LPU", initials: "NK", color: "bg-blue/20 text-blue border-blue/30" },
  { text: "Taught 3 OS sessions last week. Earned 18 KEC credits. Spent them on a React session the same day. The economy actually works.", name: "Siddharth M.", role: "M.Tech 1st Year · LPU", initials: "SM", color: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30" },
  { text: "The profile card on the bid page is everything. I saw certifications, a video intro, and past reviews before accepting.", name: "Priya L.", role: "B.Tech 2nd Year · LPU", initials: "PL", color: "bg-purple/20 text-purple border-purple/30" },
];

export function Testimonials() {
  return (
    <section className="relative border-b border-white/5 bg-white/[0.02] py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="mb-3 block text-sm font-semibold tracking-wider text-cyan uppercase text-glow-cyan">Success Stories</span>
          <h2 className="font-heading text-gradient text-4xl font-bold lg:text-5xl">Results that speak.</h2>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {quotes.map((q) => (
            <div key={q.name} className="glass-card flex flex-col rounded-[2rem] p-8 transition-all duration-300 hover:-translate-y-1">
              <div className="mb-6 flex gap-1 text-yellow-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} className="size-5" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M9.05 2.93c.3-.92 1.6-.92 1.9 0l1.07 3.29a1 1 0 00.95.69h3.46c.97 0 1.37 1.24.59 1.81l-2.8 2.03a1 1 0 00-.37 1.12l1.07 3.29c.3.92-.75 1.69-1.54 1.12l-2.8-2.03a1 1 0 00-1.17 0l-2.8 2.03c-.78.57-1.84-.2-1.54-1.12l1.07-3.29a1 1 0 00-.36-1.12L2.98 8.72c-.78-.57-.38-1.81.59-1.81h3.46a1 1 0 00.95-.69l1.07-3.29z" />
                  </svg>
                ))}
              </div>
              <p className="mb-8 flex-grow text-[15px] leading-relaxed font-light text-text-muted">"{q.text}"</p>
              <div className="mt-auto flex items-center gap-4">
                <div className={`grid size-12 place-items-center rounded-full border font-bold ${q.color}`}>{q.initials}</div>
                <div>
                  <h4 className="text-sm font-semibold">{q.name}</h4>
                  <p className="text-xs text-text-muted">{q.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}