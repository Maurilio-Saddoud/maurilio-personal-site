import { motion } from "framer-motion";
import { education, speaking } from "@/data/profile";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function Education() {
  return (
    <section id="education" className="py-16 md:py-24">
      <Header
        eyebrow="Education"
        title="Strong CS foundation. Still shipping." 
        subtitle="A recruiter-friendly view of education + speaking (kept lightweight)."
      />

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <Card className="h-full border-white/10 bg-white/5 backdrop-blur-xl">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">{education.school}</CardTitle>
              <p className="text-sm text-white/70">
                {education.degree} · Minor: {education.minor}
              </p>
              <p className="text-sm text-white/60">{education.dates}</p>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-white/70">{education.gpa}</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <Card className="h-full border-white/10 bg-white/5 backdrop-blur-xl">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Speaking</CardTitle>
              <p className="text-sm text-white/70">
                {speaking.event} · {speaking.where}
              </p>
              <p className="text-sm text-white/60">{speaking.date}</p>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-white/70 leading-relaxed">{speaking.body}</p>
            </CardContent>
          </Card>
        </motion.div>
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
