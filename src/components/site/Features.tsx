import { useReveal } from "@/hooks/use-reveal";
import { useTilt } from "@/hooks/use-tilt";
import { useScrollScale } from "@/hooks/use-scroll-scale";

interface Feature {
  color: string;
  title: string;
  desc: string;
}

const features: Feature[] = [
  { color: "cyan", title: "AI Trust Score", desc: "Every mentor scored on student improvement, completion rate, and reviews — recalculated in real time." },
  { color: "blue", title: "Live Sessions + IDE", desc: "Join calls with built-in collaborative editor. No tab switching. Code, draw, debate — together." },
  { color: "orange", title: "Shared Workspace", desc: "Auto-saves every 10s with version history. Accessible to students forever after a session ends." },
  { color: "green", title: "KEC Credit Economy", desc: "Atomic credits, transparent ledger. Withdraw to UPI once you cross threshold. Real value, real fast." },
  { color: "purple", title: "Gamified Tier System", desc: "Four tiers driven by objective KPIs. Reach Master and unlock direct institutional recruitment." },
  { color: "pink", title: "Premium Crash Courses", desc: "University-specific exam prep with progress tracking. UPI / card. 180-day access. No fluff." },
];

const colorMap: Record<string, string> = {
  cyan: "bg-cyan/10 border-cyan/30 text-cyan",
  blue: "bg-blue/10 border-blue/30 text-blue",
  orange: "bg-orange-500/10 border-orange-500/30 text-orange-400",
  green: "bg-emerald-500/10 border-emerald-500/30 text-emerald-400",
  purple: "bg-purple/10 border-purple/30 text-purple",
  pink: "bg-pink-500/10 border-pink-500/30 text-pink-400",
};

function FeatureCard({ f }: { f: Feature }) {
  const { ref, tiltStyle, glareStyle } = useTilt<HTMLDivElement>({ maxRotation: 12, scale: 1.04 });
  return (
    <div
      ref={ref}
      style={tiltStyle}
      className="glass-card group rounded-[2rem] p-6 sm:p-8 transition-all duration-300 hover:shadow-2xl tilt-card-wrap glow-border-spot overflow-hidden"
    >
      <div style={glareStyle} />
      <div className={`mb-6 grid size-12 place-items-center rounded-xl border ${colorMap[f.color]} transition-transform group-hover:scale-110`}>
        <div className="size-5 rounded bg-current opacity-80" />
      </div>
      <h3 className="font-heading mb-3 text-xl font-bold">{f.title}</h3>
      <p className="text-sm leading-relaxed text-text-muted">{f.desc}</p>
    </div>
  );
}

export function Features() {
  const header = useReveal<HTMLDivElement>();
  const grid = useReveal<HTMLDivElement>();
  const titleScale = useScrollScale<HTMLHeadingElement>({ minScale: 0.92, maxScale: 1.08, lerpSpeed: 150 });
  return (
    <section id="features" className="relative border-b border-white/5 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div
          ref={header.ref}
          className={`reveal mx-auto mb-16 max-w-2xl text-center ${header.visible ? "is-visible" : ""}`}
        >
          <span className="mb-3 block text-sm font-semibold tracking-wider text-cyan uppercase text-glow-cyan">Features</span>
          <h2 
            ref={titleScale.ref}
            style={titleScale.style}
            className="font-heading text-3xl sm:text-4xl font-bold lg:text-5xl"
          >
            Everything you need to <span className="text-gradient">teach, learn & earn.</span>
          </h2>
        </div>
        <div
          ref={grid.ref}
          className={`reveal-stagger grid gap-6 md:grid-cols-2 lg:grid-cols-3 ${grid.visible ? "is-visible" : ""}`}
        >
          {features.map((f) => (
            <FeatureCard key={f.title} f={f} />
          ))}
        </div>
      </div>
    </section>
  );
}