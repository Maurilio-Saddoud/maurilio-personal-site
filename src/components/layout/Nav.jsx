import { profile } from "@/data/profile";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

const links = [
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
];

export function Nav() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <header className="sticky top-0 z-50">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-ink-950 via-ink-950/90 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/10" />

      <div className="pointer-events-auto mx-auto max-w-6xl px-6 md:px-10">
        <div className="mt-3 rounded-2xl border border-white/10 bg-ink-950/70 backdrop-blur-md shadow-[0_1px_0_rgba(255,255,255,0.06),0_16px_40px_rgba(0,0,0,0.35)]">
          <div className="flex items-center justify-between gap-3 px-4 py-3">
            <button className="flex items-center gap-2" onClick={() => scrollTo("top")}>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 border border-white/10">
                <Sparkles className="h-5 w-5 text-violet-300" />
              </span>
              <div className="leading-tight text-left">
                <p className="text-sm font-semibold">{profile.name}</p>
                <p className="text-[11px] text-white/60">{profile.headline}</p>
              </div>
            </button>

            <nav className="hidden md:flex items-center gap-1">
              {links.map((l) => (
                <button
                  key={l.id}
                  onClick={() => scrollTo(l.id)}
                  className="rounded-xl px-3 py-2 text-sm text-white/70 transition hover:text-white hover:bg-white/5"
                >
                  {l.label}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <Button
                size="sm"
                onClick={() => window.open(`mailto:${profile.email}`, "_blank")}
              >
                Contact
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
