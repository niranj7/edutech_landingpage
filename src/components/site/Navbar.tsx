import { useEffect, useState } from "react";
import { Moon, Sun, Menu, X } from "lucide-react";
import { useTheme } from "@/hooks/use-theme";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggle } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#how", label: "How it works" },
    { href: "#features", label: "Features" },
    { href: "#tiers", label: "Tiers" },
    { href: "#faq", label: "FAQ" },
  ];

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 z-50 w-full border-b transition-all duration-300 ${
        scrolled || mobileMenuOpen
          ? "border-white/10 bg-background/85 backdrop-blur-xl"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <a href="#" className="font-heading flex items-center gap-2 text-xl font-bold tracking-tight">
          <span className="glow-cyan size-3 rounded-full bg-cyan" />
          EDUnexr
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-8 text-sm font-medium text-text-muted md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition-colors hover:text-foreground">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-3">
          {/* Desktop Theme Toggle */}
          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className="hidden size-9 place-items-center rounded-full border border-white/10 bg-white/5 text-foreground backdrop-blur-md transition-all hover:scale-105 hover:bg-white/10 active:scale-95 sm:grid"
          >
            {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>
          
          <button className="hidden px-4 py-2 text-sm font-medium text-text-muted transition-colors hover:text-foreground md:block">
            Log in
          </button>

          <button className="btn-primary rounded-full px-5 py-2.5 text-sm font-bold transition-transform hover:-translate-y-0.5 active:scale-95">
            Join Free
          </button>

          {/* Interactive Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle mobile menu"
            className="grid size-10 place-items-center rounded-full border border-white/10 bg-white/5 text-foreground backdrop-blur-md transition-all hover:scale-105 hover:bg-white/10 active:scale-95 md:hidden"
          >
            <div className="relative size-5 flex flex-col justify-between">
              <span 
                className={`w-full h-0.5 bg-current rounded-full transition-transform duration-300 origin-left ${
                  mobileMenuOpen ? "rotate-45 translate-x-[2px] translate-y-[-1px]" : ""
                }`} 
              />
              <span 
                className={`w-full h-0.5 bg-current rounded-full transition-opacity duration-200 ${
                  mobileMenuOpen ? "opacity-0" : "opacity-100"
                }`} 
              />
              <span 
                className={`w-full h-0.5 bg-current rounded-full transition-transform duration-300 origin-left ${
                  mobileMenuOpen ? "-rotate-45 translate-x-[2px] translate-y-[1px]" : ""
                }`} 
              />
            </div>
          </button>
        </div>
      </div>

      {/* Slide-Down Glassmorphic Mobile Drawer */}
      <div
        className={`absolute top-20 left-0 w-full border-b border-white/10 bg-background/95 backdrop-blur-2xl transition-all duration-300 ease-in-out md:hidden ${
          mobileMenuOpen 
            ? "translate-y-0 opacity-100 pointer-events-auto" 
            : "-translate-y-4 opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col gap-6 px-6 py-8">
          <ul className="flex flex-col gap-4 text-base font-semibold">
            {links.map((l) => (
              <li key={l.href}>
                <a 
                  href={l.href} 
                  onClick={handleLinkClick}
                  className="block py-2 text-text-muted transition-colors hover:text-foreground border-b border-white/5"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          
          <div className="flex items-center justify-between gap-4 border-t border-white/5 pt-6">
            <span className="text-sm font-medium text-text-muted">Appearance</span>
            <button
              onClick={toggle}
              className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium backdrop-blur-md transition-all hover:bg-white/10"
            >
              {theme === "dark" ? (
                <>
                  <Sun className="size-4 text-cyan" /> Light Mode
                </>
              ) : (
                <>
                  <Moon className="size-4 text-purple" /> Dark Mode
                </>
              )}
            </button>
          </div>

          <div className="flex flex-col gap-3 mt-2">
            <button 
              onClick={handleLinkClick}
              className="w-full rounded-full border border-white/10 bg-white/5 py-3 text-sm font-semibold hover:bg-white/10"
            >
              Log in
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}