import { motion } from "framer-motion";
import { skills } from "@/data/profile";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function Skills() {
  const groups = [
    { title: "Languages", items: skills.languages },
    { title: "ML / LLM", items: skills.ml },
    { title: "Backend", items: skills.backend },
    { title: "Frontend", items: skills.frontend },
    { title: "Data", items: skills.data },
    { title: "Cloud / DevOps", items: skills.cloud },
  ];

  return (
    <section id="skills" className="py-16 md:py-24">
      <Header
        eyebrow="Skills"
        title="Keyword rich. Actually true."
        subtitle="Clean taxonomy so recruiters can scan fast and ATS systems can match roles."
      />

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {groups.map((g) => (
          <motion.div
            key={g.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <Card className="h-full border-white/10 bg-white/5 backdrop-blur-xl">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">{g.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((x) => (
                    <span
                      key={x}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-white/70"
                    >
                      {x}
                    </span>
                  ))}
                </div>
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
