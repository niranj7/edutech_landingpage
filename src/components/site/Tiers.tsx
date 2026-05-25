import { useTilt } from "@/hooks/use-tilt";
import { useScrollScale } from "@/hooks/use-scroll-scale";

interface Tier {
  badge: string;
  name: string;
  desc: string;
  meta: string;
  cls: string;
  pill: string;
  featured?: boolean;
}

const tiers: Tier[] = [
  { badge: "Beginner", name: "New Mentor", desc: "Default at registration. Every expert started here. Build sessions, build credibility.", meta: "Under 10 sessions", cls: "border-white/10 bg-white/5", pill: "bg-white/10 text-foreground" },
  { badge: "Rising", name: "Rising Mentor", desc: "Consistent quality across 20+ sessions with strong student satisfaction.", meta: "Avg >4.2 · 20+ sessions", cls: "border-blue/30 bg-card", pill: "bg-blue/20 text-blue border border-blue/30" },
  { badge: "Elite", name: "Elite Teacher", desc: "Featured placement in marketplace. Priority visibility to students posting requests.", meta: "Avg >4.6 · 50+ sessions", cls: "border-purple/30 bg-card", pill: "bg-purple/20 text-purple border border-purple/30" },
  { badge: "Master", name: "Master Mentor", desc: "Top 5% platform-wide. Institutions can discover and recruit you directly.", meta: "Top 5% Trust Score", cls: "border-yellow-500/30 bg-gradient-to-br from-[#1e1b4b] to-[#020617] text-white", pill: "bg-yellow-500/20 text-yellow-300 border border-yellow-500/40", featured: true },
];

function TierCard({ t }: { t: Tier }) {
  const { ref, tiltStyle, glareStyle } = useTilt<HTMLDivElement>({ maxRotation: 12, scale: 1.04 });
  return (
    <div
      ref={ref}
      style={tiltStyle}
      className={`relative flex flex-col items-start overflow-hidden rounded-[2rem] border p-6 sm:p-8 transition-all duration-300 hover:shadow-2xl tilt-card-wrap glow-border-spot ${t.cls}`}
    >
      <div style={glareStyle} />
      {t.featured && <div className="absolute -top-12 -right-12 size-40 rounded-full bg-yellow-500/20 blur-3xl pointer-events-none" />}
      <span className={`relative z-10 mb-6 rounded-full px-3 py-1 text-xs font-bold tracking-wider uppercase ${t.pill}`}>{t.badge}</span>
      <h3 className="font-heading relative z-10 mb-2 text-xl font-bold">{t.name}</h3>
      <p className="relative z-10 mb-8 flex-grow text-sm text-text-muted">{t.desc}</p>
      <div className="relative z-10 w-full border-t border-white/10 pt-4 text-xs font-semibold tracking-wider text-text-muted/70 uppercase">{t.meta}</div>
    </div>
  );
}

export function Tiers() {
  const titleScale = useScrollScale<HTMLHeadingElement>({ minScale: 0.92, maxScale: 1.08, lerpSpeed: 150 });
  return (
    <section id="tiers" className="relative border-b border-white/5 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="mb-3 block text-sm font-semibold tracking-wider text-cyan uppercase text-glow-cyan">Progression</span>
          <h2 
            ref={titleScale.ref}
            style={titleScale.style}
            className="font-heading text-gradient text-3xl sm:text-4xl font-bold lg:text-5xl"
          >
            Four tiers. One objective metric.
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {tiers.map((t) => (
            <TierCard key={t.name} t={t} />
          ))}
        </div>
      </div>
    </section>
  );
}