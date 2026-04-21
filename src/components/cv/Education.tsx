import { motion } from "framer-motion";
import { GraduationCap, Award } from "lucide-react";
import { education } from "./data";
import { SectionHeader } from "./SectionHeader";

export function Education() {
  return (
    <section id="education" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Education & credentials"
          title={
            <>
              Distinction-grade, <span className="text-gold">crypto-specialised.</span>
            </>
          }
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {education.map((e, i) => {
            const isCert = /Six Sigma|Certification/i.test(e.note + e.org);
            const Icon = isCert ? Award : GraduationCap;
            return (
              <motion.div
                key={e.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                className="panel panel-hover relative flex flex-col rounded-xl p-5"
              >
                <div className="flex items-center justify-between">
                  <Icon className="h-5 w-5 text-gold" />
                  {e.note && (
                    <span className="rounded-md border border-gold/40 bg-gold-soft px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-gold">
                      {e.note}
                    </span>
                  )}
                </div>
                <div className="font-display mt-5 text-base font-semibold leading-snug">
                  {e.title}
                </div>
                {e.org && (
                  <div className="mt-1 text-sm text-muted-foreground">{e.org}</div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
