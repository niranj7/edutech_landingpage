import { useReveal } from "@/hooks/use-reveal";
import { useTilt } from "@/hooks/use-tilt";
import { useScrollScale } from "@/hooks/use-scroll-scale";

function StatCard({ s }: { s: { v: string; l: string } }) {
  const { ref, tiltStyle, glareStyle } = useTilt<HTMLDivElement>({ maxRotation: 12, scale: 1.05 });
  return (
    <div
      ref={ref}
      style={tiltStyle}
      className="group relative rounded-xl border border-white/5 bg-white/5 p-4 transition-all hover:bg-white/10 hover:shadow-2xl overflow-hidden tilt-card-wrap glow-border-spot"
    >
      <div style={glareStyle} />
      <div className="shatter-container rounded-xl">
        <div className="shatter-shockwave"></div>
        <div className="shard shard-1"></div><div className="shard shard-2"></div>
        <div className="shard shard-3"></div><div className="shard shard-4"></div>
        <div className="shard shard-5"></div><div className="shard shard-6"></div>
        <div className="shatter-crack"></div>
      </div>
      <div className="relative z-10">
        <div className="font-heading mb-1 text-3xl font-bold">{s.v}</div>
        <div className="text-xs font-medium tracking-wider text-text-muted uppercase">{s.l}</div>
      </div>
    </div>
  );
}

export function Hero() {
  const left = useReveal<HTMLDivElement>({ threshold: 0.1 });
  const book = useReveal<HTMLDivElement>({ threshold: 0.1 });
  const stats = useReveal<HTMLDivElement>({ threshold: 0.3 });
  const floatCard1 = useTilt<HTMLDivElement>({ maxRotation: 15, scale: 1.06 });
  const floatCard2 = useTilt<HTMLDivElement>({ maxRotation: 15, scale: 1.06 });
  const headerScale = useScrollScale<HTMLHeadingElement>({ minScale: 0.92, maxScale: 1.08, lerpSpeed: 150 });
  return (
    <section id="hero" className="relative overflow-hidden border-b border-white/5 pt-32 pb-20 lg:pt-48 lg:pb-32">
      {/* Animated background blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-blob absolute -top-20 -left-20 size-[28rem] rounded-full bg-blue/20 blur-3xl" />
        <div className="animate-blob delay-400 absolute top-10 -right-20 size-[28rem] rounded-full bg-cyan/15 blur-3xl" />
        <div className="animate-blob delay-200 absolute bottom-0 left-1/3 size-[24rem] rounded-full bg-purple/15 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:gap-24">
        {/* Left */}
        <div
          ref={left.ref}
          className={`reveal max-w-2xl order-1 lg:order-2 ${left.visible ? "is-visible" : ""}`}
        >
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/10 px-4 py-2 text-xs font-semibold tracking-wide text-cyan">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-cyan" />
            </span>
            NOW LIVE AT LPU · MVP
          </div>
          <h1 
            ref={headerScale.ref}
            style={headerScale.style}
            className="font-heading mb-6 text-2xl min-[385px]:text-3xl leading-[1.1] font-extrabold tracking-tight sm:text-4xl lg:text-5xl text-glow-gradient"
          >
            Learn what you <span className="text-gradient-shimmer text-glow-gradient">don't know</span>.
            <br />
            Teach what you <span className="text-gradient-shimmer text-glow-gradient">do</span>.
          </h1>
          <p className="mb-10 max-w-xl text-base sm:text-lg leading-relaxed font-light text-text-muted">
            EDUnexr is where curiosity meets community — exchange knowledge, grow skills, and learn smarter together in
            a truly dynamic peer economy.
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
            <button className="btn-primary rounded-full px-8 py-4 font-bold transition-transform hover:scale-105 active:scale-95 text-center cursor-pointer">
              Explore Live Sessions →
            </button>
            <button className="rounded-full border border-white/15 bg-white/5 px-8 py-4 font-medium backdrop-blur-md transition-all hover:scale-105 hover:bg-white/10 active:scale-95 text-center cursor-pointer">
              Post a request
            </button>
          </div>

          <div
            ref={stats.ref}
            className={`reveal-stagger mt-12 grid grid-cols-1 min-[390px]:grid-cols-3 gap-4 border-t border-white/10 pt-10 ${stats.visible ? "is-visible" : ""}`}
          >
            {[
              { v: "10×", l: "Richer ROI" },
              { v: "4", l: "AI Tiers" },
              { v: "0₹", l: "Peer Cost" },
            ].map((s) => (
              <StatCard key={s.l} s={s} />
            ))}
          </div>
        </div>

        {/* Right - 3D animated flipping book */}
        <div
          ref={book.ref}
          className={`perspective-1000 group relative flex h-[460px] items-center justify-center sm:h-[520px] lg:translate-x-[120px] xl:translate-x-[160px] reveal order-2 lg:order-1 ${book.visible ? "is-visible" : ""}`}
        >
          <div className="animate-glow-pulse absolute size-[380px] rounded-full bg-cyan/25 blur-[90px]" />
          <div className="animate-glow-pulse delay-400 absolute size-[260px] rounded-full bg-purple/25 blur-[70px]" />

          <div className="book-container book-scene preserve-3d animate-float-y z-10 scale-[0.62] min-[390px]:scale-[0.72] sm:scale-75 lg:scale-75 origin-center">
            {/* Back cover */}
            <div
              className="book-page preserve-3d border border-white/10 shadow-2xl"
              style={{
                transform: "translateZ(-20px)",
                background: "linear-gradient(135deg, var(--navy-light), var(--navy))",
              }}
            />
            {/* Static back pages */}
            <div className="book-page preserve-3d border border-black/5 bg-white" style={{ transform: "translateZ(-19px)" }} />
            <div
              className="book-page preserve-3d flex flex-col gap-3 overflow-hidden border border-black/5 bg-gray-50 p-6"
              style={{ transform: "translateZ(-18px)" }}
            >
              <div className="grid size-12 place-items-center rounded-xl bg-blue/10 text-blue">⚡</div>
              <div className="h-3 w-3/4 rounded-full bg-gray-200" />
              <div className="h-3 w-full rounded-full bg-gray-200" />
              <div className="mt-3 grid h-20 w-full place-items-center rounded-xl border border-blue/10 bg-blue/5">
                <div className="size-8 animate-pulse rounded-full bg-blue/30" />
              </div>
            </div>

            {/* Page 4 — Live Meets */}
            <div
              className="book-page preserve-3d backface-hidden animate-page-flip-4 z-10 flex flex-col gap-3 overflow-hidden border border-black/5 bg-gradient-to-r from-gray-50 to-white p-5 shadow-[-5px_0_15px_rgba(0,0,0,0.1)]"
              style={{ transform: "translateZ(-17px)" }}
            >
              <div className="grid size-10 place-items-center rounded-full bg-orange-100 text-orange-500">▶</div>
              <h4 className="text-sm font-bold text-gray-800">Live Meets & IDE</h4>
              <div className="h-2 w-full rounded-full bg-gray-200" />
              <div className="h-2 w-2/3 rounded-full bg-gray-200" />
            </div>

            {/* Page 3 — Trust Score */}
            <div
              className="book-page preserve-3d backface-hidden animate-page-flip-3 z-20 flex flex-col gap-3 overflow-hidden border border-black/5 bg-gradient-to-r from-gray-50 to-white p-5 shadow-[-5px_0_15px_rgba(0,0,0,0.1)]"
              style={{ transform: "translateZ(-16px)" }}
            >
              <div className="grid size-10 place-items-center rounded-full bg-purple/15 text-purple">✓</div>
              <h4 className="text-sm font-bold text-gray-800">AI Trust Score</h4>
              <div className="mt-auto h-2 w-full overflow-hidden rounded-full bg-gray-200">
                <div className="h-full w-[96%] rounded-full bg-purple" />
              </div>
            </div>

            {/* Page 2 — KEC Credits */}
            <div
              className="book-page preserve-3d backface-hidden animate-page-flip-2 z-30 flex flex-col gap-3 overflow-hidden border border-black/5 bg-gradient-to-r from-gray-50 to-white p-5 shadow-[-5px_0_15px_rgba(0,0,0,0.1)]"
              style={{ transform: "translateZ(-15px)" }}
            >
              <div className="grid size-10 place-items-center rounded-full bg-green-100 text-green-500">$</div>
              <h4 className="text-sm font-bold text-gray-800">Earn KEC Credits</h4>
              <p className="text-[10px] font-medium text-gray-500">Teach to earn. Spend to learn.</p>
              <div className="mt-2 h-2 w-full rounded-full bg-gray-200" />
            </div>

            {/* Page 1 — Hubs (top flipping) */}
            <div
              className="book-page preserve-3d backface-hidden animate-page-flip-1 z-40 flex flex-col gap-4 overflow-hidden border border-black/5 bg-gradient-to-r from-gray-100 to-white p-6 shadow-[-10px_0_20px_rgba(0,0,0,0.15)]"
              style={{ transform: "translateZ(-14px)" }}
            >
              <div className="mb-2 flex w-full items-center justify-between">
                <div className="grid size-10 place-items-center rounded-full bg-pink-100 text-pink-500">♥</div>
                <div className="rounded bg-pink-100 px-2 py-1 text-[10px] font-bold text-pink-500">HUBS</div>
              </div>
              <h4 className="text-lg font-bold text-gray-800">Skill Communities</h4>
              <p className="text-xs font-medium text-gray-500">
                Join dedicated hubs for Video Editing, UI/UX, and Dev.
              </p>
              <div className="mt-auto flex -space-x-2">
                <div className="size-6 rounded-full border border-white bg-blue-200" />
                <div className="size-6 rounded-full border border-white bg-green-200" />
                <div className="size-6 rounded-full border border-white bg-yellow-200" />
                <div className="grid size-6 place-items-center rounded-full border border-white bg-gray-100 text-[8px] font-bold text-gray-500">
                  +
                </div>
              </div>
            </div>

            {/* Front cover (opened to the left) */}
            <div
              className="book-page preserve-3d z-30 border border-cyan/30 shadow-2xl"
              style={{
                transform: "rotateY(-180deg) translateZ(20px)",
                background: "linear-gradient(135deg, var(--blue), var(--navy))",
              }}
            />

            {/* Spine */}
            <div
              className="preserve-3d absolute z-10 h-full w-[40px] origin-left border-r border-white/5"
              style={{
                transform: "rotateY(-90deg) translateX(-20px)",
                background: "var(--navy)",
              }}
            />
          </div>

          {/* Floating UI cards */}
          <div className="absolute top-4 -left-1 z-20 sm:top-8 sm:-left-2 animate-float-y delay-200">
            <div
              ref={floatCard1.ref}
              style={floatCard1.tiltStyle}
              className="glass-card group rounded-2xl p-2.5 sm:p-3 tilt-card-wrap glow-border-spot overflow-hidden"
            >
              <div style={floatCard1.glareStyle} />
              <div className="shatter-container rounded-2xl">
                <div className="shatter-shockwave"></div>
                <div className="shard shard-1"></div><div className="shard shard-2"></div>
                <div className="shard shard-3"></div><div className="shard shard-4"></div>
                <div className="shard shard-5"></div><div className="shard shard-6"></div>
                <div className="shatter-crack"></div>
              </div>
              <div className="flex items-center gap-3 relative z-10">
                <div className="grid size-9 place-items-center rounded-full bg-cyan/20 text-xs font-bold text-cyan">AI</div>
                <div>
                  <div className="text-[10px] text-text-muted">Trust Score</div>
                  <div className="text-sm font-bold">98 / 100</div>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute right-0 bottom-8 z-20 sm:bottom-12 animate-float-y delay-600">
            <div
              ref={floatCard2.ref}
              style={floatCard2.tiltStyle}
              className="glass-card group rounded-2xl p-2.5 sm:p-3 tilt-card-wrap glow-border-spot overflow-hidden"
            >
              <div style={floatCard2.glareStyle} />
              <div className="shatter-container rounded-2xl"><div className="shatter-crack"></div></div>
              <div className="flex items-center gap-3 relative z-10">
                <div className="grid size-9 place-items-center rounded-full bg-purple/20 text-purple">★</div>
                <div>
                  <div className="text-[10px] text-text-muted">KEC Earned</div>
                  <div className="text-sm font-bold">+18 today</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}