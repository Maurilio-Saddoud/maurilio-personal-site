import { Nav } from "@/components/layout/Nav";
import { Hero } from "@/components/sections/Hero";
import { Experience } from "@/components/sections/Experience";
import { Skills } from "@/components/sections/Skills";
import { Education } from "@/components/sections/Education";
import { Footer } from "@/components/layout/Footer";

export function Site() {
  return (
    <div className="min-h-screen bg-ink-950 text-white">
      <BackgroundFX />
      <div className="relative z-10">
        <Nav />
        <main>
          <Hero />
          <div className="mx-auto w-full max-w-6xl px-6 md:px-10">
            <Experience />
            <Skills />
            <Education />
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
}

function BackgroundFX() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-0 overflow-hidden">
      {/* grain */}
      <div className="absolute inset-0 opacity-[0.16] [background-image:repeating-radial-gradient(circle_at_0_0,rgba(255,255,255,0.05)_0_1px,transparent_1px_3px)]" />

      {/* blobs */}
      <div className="absolute -top-24 -left-24 h-[520px] w-[520px] rounded-full bg-cyan-400/20 blur-3xl animate-blob" />
      <div className="absolute -top-40 right-[-120px] h-[560px] w-[560px] rounded-full bg-violet-500/25 blur-3xl animate-blob [animation-delay:2s]" />
      <div className="absolute bottom-[-220px] left-1/2 h-[620px] w-[620px] -translate-x-1/2 rounded-full bg-fuchsia-300/10 blur-3xl animate-blob [animation-delay:4s]" />

      {/* top fade */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink-950 via-ink-950/90 to-transparent" />
    </div>
  );
}
