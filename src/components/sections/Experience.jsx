import { motion } from "framer-motion";
import { experience } from "@/data/profile";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function Experience() {
  return (
    <section id="work" className="py-16 md:py-24">
      <Header
        eyebrow="Work"
        title="Shipped systems. Measured outcomes."
        subtitle="I build end-to-end products — from model to UI — with performance, safety, and metrics in mind."
      />

      <div className="mt-10 grid gap-6">
        {experience.map((role) => (
          <motion.div
            key={`${role.company}-${role.title}`}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <Card className="border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_1px_0_rgba(255,255,255,0.06),0_18px_60px_rgba(0,0,0,0.35)]">
              <CardHeader className="pb-3">
                <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between">
                  <div>
                    <CardTitle className="text-lg">{role.title}</CardTitle>
                    <p className="text-sm text-white/70">
                      {role.company}
                      <span className="text-white/50"> · {role.location}</span>
                    </p>
                  </div>
                  <p className="text-sm text-white/60">{role.dates}</p>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-white/70">
                  {role.bullets.map((b) => (
                    <li key={b} className="pl-7 relative">
                      <span className="absolute left-0 top-[7px] h-[5px] w-[5px] rounded-full bg-cyan-300" />
                      {b}
                    </li>
                  ))}
                </ul>

                {role.tags?.length ? (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {role.tags.map((t) => (
                      <Badge key={t} className="bg-white/[0.04]">
                        {t}
                      </Badge>
                    ))}
                  </div>
                ) : null}
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Header({ eyebrow, title, subtitle }) {
  return (
    <div>
      <p className="text-xs font-medium tracking-[0.25em] uppercase text-white/60">{eyebrow}</p>
      <h2 className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight">{title}</h2>
      <p className="mt-3 max-w-2xl text-base md:text-lg text-white/70 leading-relaxed">{subtitle}</p>
    </div>
  );
}
