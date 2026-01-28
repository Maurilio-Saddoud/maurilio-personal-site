import { motion } from "framer-motion";
import { profile, highlights } from "@/data/profile";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";

const container = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { staggerChildren: 0.08, duration: 0.6, ease: "easeOut" },
  },
};

const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden py-16 md:py-24">
      {/* full-bleed highlights behind headline */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(56,189,248,0.18),transparent_40%),radial-gradient(circle_at_70%_0%,rgba(168,85,247,0.20),transparent_45%)]" />
      </div>

      <div className="mx-auto w-full max-w-6xl px-6 md:px-10">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs text-white/70"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
            Available for roles in ML / AI Engineering / Founding Engineer
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-6 text-4xl md:text-6xl font-semibold leading-[1.05] tracking-tight"
          >
            {profile.name}
            <span className="text-white/70"> — {profile.headline}</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-5 max-w-2xl text-base md:text-lg text-white/70 leading-relaxed"
          >
            {profile.blurb}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
            <Button onClick={() => document.getElementById("work")?.scrollIntoView({ behavior: "smooth" })}>
              See experience <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              onClick={() => window.open(`mailto:${profile.email}`, "_blank")}
            >
              Email <Mail className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              onClick={() => window.open(profile.links.github, "_blank")}
            >
              GitHub <Github className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              onClick={() => window.open(profile.links.linkedin, "_blank")}
            >
              LinkedIn <Linkedin className="h-4 w-4" />
            </Button>
          </motion.div>

          <motion.div variants={item} className="mt-10 grid gap-6 md:grid-cols-3">
            {highlights.map((h) => (
              <Card key={h.title} className="border-white/10 bg-white/5 backdrop-blur-xl">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">{h.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-white/70 leading-relaxed">{h.body}</p>
                </CardContent>
              </Card>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
