import { useScrollScale } from "@/hooks/use-scroll-scale";

const steps = [
  { n: "01", title: "Post or Discover", desc: "Drop a learning request in seconds, or browse live mentor sessions across 200+ skill domains." },
  { n: "02", title: "AI Trust Match", desc: "Our model ranks every mentor with an objective Trust Score so you pick with zero guesswork." },
  { n: "03", title: "Learn. Earn. Repeat.", desc: "Pay with KEC credits earned by teaching others — a true peer economy that grows with you." },
];

export function HowItWorks() {
  const titleScale = useScrollScale<HTMLHeadingElement>({ minScale: 0.92, maxScale: 1.08, lerpSpeed: 150 });

  return (
    <section id="how" className="relative border-b border-white/5 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="mb-3 block text-sm font-semibold tracking-wider text-cyan uppercase text-glow-cyan">How it works</span>
          <h2 
            ref={titleScale.ref}
            style={titleScale.style}
            className="font-heading text-3xl sm:text-4xl font-bold lg:text-5xl"
          >
            From curiosity to <span className="text-gradient">mastery</span> in three steps.
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className="glass-card group relative overflow-hidden rounded-3xl p-6 sm:p-8 transition-transform duration-300 hover:-translate-y-1">
              <div className="font-heading mb-6 text-6xl font-extrabold text-gradient opacity-90">{s.n}</div>
              <h3 className="font-heading mb-3 text-xl font-bold">{s.title}</h3>
              <p className="text-sm leading-relaxed text-text-muted">{s.desc}</p>
              <div className="absolute -right-10 -bottom-10 size-32 rounded-full bg-cyan/10 blur-2xl transition-all group-hover:bg-cyan/20 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}