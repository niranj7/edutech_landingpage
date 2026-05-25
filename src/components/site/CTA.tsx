export function CTA() {
  return (
    <section className="relative overflow-hidden bg-[oklch(0.13_0.04_260)] py-24">
      <div className="absolute top-0 right-0 size-96 translate-x-1/3 -translate-y-1/3 rounded-full bg-cyan/15 blur-[100px]" />
      <div className="absolute bottom-0 left-0 size-96 -translate-x-1/3 translate-y-1/3 rounded-full bg-blue/15 blur-[100px]" />
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center justify-between gap-12 rounded-[3rem] border border-white/10 bg-white/[0.04] p-12 px-6 text-center shadow-2xl backdrop-blur-xl md:flex-row md:px-12 md:text-left">
        <div>
          <h2 className="font-heading mb-6 text-4xl leading-[1.1] font-bold text-white lg:text-5xl">
            Start teaching.<br />Start learning.<br /><span className="text-gradient">Start earning.</span>
          </h2>
          <p className="mb-4 text-sm text-white/70">Free forever for peer learning · LPU students first</p>
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-white/70 md:justify-start">
            <span className="flex items-center gap-2"><span className="text-cyan">✓</span>No credit card required</span>
            <span className="flex items-center gap-2"><span className="text-cyan">✓</span>10 starter credits on signup</span>
          </div>
        </div>
        <button className="btn-primary inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-10 py-5 text-lg font-bold transition-transform hover:scale-105 active:scale-95">Join EDUnexr →</button>
      </div>
    </section>
  );
}