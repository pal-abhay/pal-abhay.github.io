import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { differentiators } from "./data";
import { SectionHeader } from "./SectionHeader";

export function Differentiators() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          id="why"
          eyebrow="Why I'm different"
          title={
            <>
              A rare combination of <span className="text-gold">crypto-native execution</span> and{" "}
              <span className="text-electric">enterprise rigor</span>.
            </>
          }
          description="Most operators are one or the other. I bridge both — built to ship transactions cleanly today and the controls that scale tomorrow."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {differentiators.map((d, i) => (
            <motion.div
              key={d.code}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="panel panel-hover group relative flex flex-col rounded-xl p-6"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  /{d.code}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-gold/60 transition-all group-hover:bg-gold" />
              </div>
              <h3 className="font-display mt-4 text-xl font-semibold leading-tight">
                {d.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {d.summary}
              </p>
              <ul className="mt-5 space-y-2 border-t border-border pt-4">
                {d.points.map((p) => (
                  <li
                    key={p}
                    className="flex items-start gap-2 text-[13px] leading-snug text-foreground/90"
                  >
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                    {p}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
