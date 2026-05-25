const logos = [
  "LPU",
  "BrainnixLabs",
  "EduChain",
  "OpenSkill",
  "MentorIQ",
  "Cohort.ai",
  "Synapse",
  "Knowl",
];

export function LogoMarquee() {
  return (
    <section className="relative overflow-hidden border-y border-white/5 py-10 md:py-12">
      <p className="mb-8 text-center text-[10px] sm:text-xs font-semibold tracking-[0.2em] sm:tracking-[0.3em] text-text-muted uppercase px-4">
        Trusted by builders & learners across India
      </p>
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-32 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-32 bg-gradient-to-l from-background to-transparent" />
        <div className="animate-marquee flex w-max gap-8 md:gap-16 opacity-60">
          {[...logos, ...logos].map((l, i) => (
            <span key={i} className="font-heading text-lg md:text-2xl font-bold tracking-tight whitespace-nowrap">
              {l}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}