import { useState } from "react";

const faqs = [
  { q: "How do KEC credits work?", a: "KEC (Knowledge Exchange Credits) are the platform's internal currency. You earn them by teaching others and spend them to learn from experts — a fair exchange of value baked into the protocol." },
  { q: "Who calculates the Trust Score?", a: "Our AI system automatically recalculates Trust Scores after every completed session. It's an objective formula based on student improvement, completion rate, repeat rate, and average rating." },
  { q: "Can I withdraw credits as real money?", a: "Yes. Once you reach the minimum threshold, you can request a payout directly to your bank account via UPI or standard bank transfer." },
  { q: "Is Nexr available 24/7?", a: "Yes — Nexr, your friendly dinosaur assistant, is always around to help you find sessions, answer questions, and explain how the platform works." },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative border-b border-white/5 py-24">
      <div className="mx-auto max-w-3xl px-6">
        <div className="mb-16 text-center">
          <h2 className="font-heading text-gradient text-4xl font-bold">Frequently Asked Questions</h2>
        </div>
        <div className="space-y-4">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="glass-card overflow-hidden rounded-2xl">
                <button onClick={() => setOpen(isOpen ? null : i)} className="flex w-full items-center justify-between gap-4 p-6 text-left font-semibold">
                  <span className="font-heading text-lg">{f.q}</span>
                  <span className={`grid size-7 shrink-0 place-items-center rounded-full bg-cyan/10 text-cyan transition-transform ${isOpen ? "rotate-45" : ""}`}>+</span>
                </button>
                <div className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 leading-relaxed font-light text-text-muted">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}