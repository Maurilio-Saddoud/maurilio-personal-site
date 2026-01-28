import { profile } from "@/data/profile";
import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-12">
      <div className="mx-auto max-w-6xl px-6 md:px-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-semibold">{profile.name}</p>
          <p className="text-xs text-white/60">
            Built with React + Vite + Tailwind + shadcn/ui.
          </p>
          <p className="mt-2 text-xs text-white/50">
            (Phone + location intentionally omitted.)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button variant="outline" onClick={() => window.open(`mailto:${profile.email}`, "_blank")}>
            Email <Mail className="h-4 w-4" />
          </Button>
          <Button variant="ghost" onClick={() => window.open(profile.links.github, "_blank")}>
            GitHub <Github className="h-4 w-4" />
          </Button>
          <Button variant="ghost" onClick={() => window.open(profile.links.linkedin, "_blank")}>
            LinkedIn <Linkedin className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </footer>
  );
}
