import { useEffect, useRef, useState } from "react";
import nexrImg from "@/assets/nexr-mascot.png";

type Msg = { from: "nexr" | "me"; text: string };

const greetings = [
  "Hi, I'm Nexr! 🦖 Ask me anything.",
  "Rawr! Need help finding a session?",
  "Tip: post a request and get bids in minutes.",
  "Curious about KEC credits? Just ask!",
];

const replies: Array<{ match: RegExp; reply: string }> = [
  { match: /credit|kec|earn|money/i, reply: "KEC credits are earned by teaching and spent by learning. Withdraw to UPI past the threshold!" },
  { match: /trust|score|rating/i, reply: "Your Trust Score is auto-calculated from completion rate, repeat learners, and session ratings." },
  { match: /price|cost|pay|free/i, reply: "Peer-to-peer learning is free forever. Premium crash courses are paid." },
  { match: /hello|hi|hey/i, reply: "Heyy! 🦖 Glad you stopped by. What can Nexr help with today?" },
  { match: /tier|master|elite|rising/i, reply: "Four tiers: New Mentor → Rising → Elite → Master. All driven by objective KPIs." },
];

function generateReply(text: string): string {
  for (const r of replies) if (r.match.test(text)) return r.reply;
  return "Great question! I'll route this to a human mentor — but in the meantime, try posting it as a session request 🦖";
}

export function NexrChatbot() {
  const [open, setOpen] = useState(false);
  const [bubbleIdx, setBubbleIdx] = useState(0);
  const [messages, setMessages] = useState<Msg[]>([
    { from: "nexr", text: "Rawr! I mean… hello! 👋 I'm Nexr. How can I help you evolve your learning today?" },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [pop, setPop] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Rotate teaser bubble when closed
  useEffect(() => {
    if (open) return;
    const id = setInterval(() => setBubbleIdx((i) => (i + 1) % greetings.length), 4500);
    return () => clearInterval(id);
  }, [open]);

  // Auto-scroll on new message
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  // Mouse-follow tilt for the mascot (interactive eye/head feel)
  useEffect(() => {
    if (open) return;
    const onMove = (e: MouseEvent) => {
      const cx = window.innerWidth - 80;
      const cy = window.innerHeight - 80;
      const dx = (e.clientX - cx) / window.innerWidth;
      const dy = (e.clientY - cy) / window.innerHeight;
      setTilt({ x: Math.max(-12, Math.min(12, dx * 18)), y: Math.max(-10, Math.min(10, dy * 14)) });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [open]);

  const send = () => {
    const text = input.trim();
    if (!text) return;
    setMessages((m) => [...m, { from: "me", text }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setMessages((m) => [...m, { from: "nexr", text: generateReply(text) }]);
      setTyping(false);
    }, 800);
  };

  return (
    <div className="pointer-events-none fixed right-4 bottom-4 z-50 flex flex-col items-end gap-3 md:right-8 md:bottom-8">
      {/* Chat panel */}
      <div
        className={`pointer-events-auto glass-card w-[20rem] origin-bottom-right overflow-hidden rounded-3xl shadow-2xl transition-all duration-300 sm:w-[22rem] ${
          open ? "scale-100 opacity-100" : "pointer-events-none scale-90 opacity-0"
        }`}
      >
        <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-gradient-to-r from-blue/20 to-purple/20 p-4">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 animate-glow-pulse rounded-full bg-cyan/40 blur-md" />
              <img src={nexrImg} alt="Nexr" className="relative size-10 rounded-full object-cover" />
              <span className="absolute right-0 bottom-0 size-3 rounded-full border-2 border-card bg-emerald-400" />
            </div>
            <div>
              <div className="font-bold leading-tight">Nexr</div>
              <div className="text-[10px] font-bold tracking-wider text-cyan uppercase">Online · AI Assistant</div>
            </div>
          </div>
          <button
            onClick={() => setOpen(false)}
            aria-label="Close chat"
            className="grid size-8 place-items-center rounded-full text-text-muted transition-colors hover:bg-white/10 hover:text-foreground"
          >
            ✕
          </button>
        </div>

        <div ref={scrollRef} className="flex max-h-[22rem] flex-col gap-3 overflow-y-auto p-5">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                m.from === "nexr"
                  ? "self-start rounded-bl-sm bg-white/10 text-foreground"
                  : "btn-primary self-end rounded-br-sm font-medium"
              }`}
            >
              {m.text}
            </div>
          ))}
          {typing && (
            <div className="flex max-w-[85%] gap-1 self-start rounded-2xl rounded-bl-sm bg-white/10 px-4 py-3">
              <span className="size-1.5 animate-bounce rounded-full bg-cyan [animation-delay:-0.3s]" />
              <span className="size-1.5 animate-bounce rounded-full bg-cyan [animation-delay:-0.15s]" />
              <span className="size-1.5 animate-bounce rounded-full bg-cyan" />
            </div>
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            send();
          }}
          className="flex gap-2 border-t border-white/10 p-3"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask Nexr anything…"
            className="flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm placeholder:text-text-muted focus:border-cyan/50 focus:outline-none"
          />
          <button
            type="submit"
            className="btn-primary rounded-xl px-4 text-sm font-bold transition-transform hover:scale-105 active:scale-95"
          >
            ↑
          </button>
        </form>
      </div>

      {/* Teaser bubble */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="pointer-events-auto glass-card animate-reveal max-w-[14rem] rounded-2xl rounded-br-sm border border-white/10 px-4 py-2.5 text-left text-sm font-semibold shadow-xl transition-transform hover:scale-105"
          key={bubbleIdx}
        >
          {greetings[bubbleIdx]}
        </button>
      )}

      {/* Mascot button */}
      <button
        onClick={() => {
          setPop(true);
          setTimeout(() => setPop(false), 450);
          setOpen((o) => !o);
        }}
        aria-label="Open Nexr chatbot"
        className="group pointer-events-auto relative size-24 cursor-pointer transition-transform hover:scale-110 active:scale-90 md:size-28"
      >
        <div className="absolute inset-2 animate-glow-pulse rounded-full bg-cyan/40 blur-2xl" />
        <img
          src={nexrImg}
          alt="Nexr — your AI dinosaur assistant"
          className={`animate-float-tilt relative size-full object-contain drop-shadow-[0_15px_25px_rgba(0,240,255,0.3)] transition-transform duration-200 ease-out group-hover:[animation-play-state:paused] ${
            pop ? "scale-125 rotate-[8deg]" : ""
          }`}
        />
      </button>
    </div>
  );
}