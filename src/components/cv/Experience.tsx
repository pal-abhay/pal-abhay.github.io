import { motion } from "framer-motion";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { experience } from "./data";
import { SectionHeader } from "./SectionHeader";

export function Experience() {
  const [open, setOpen] = useState<number>(0);

  return (
    <section id="experience" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Experience"
          title={
            <>
              Five years across <span className="text-gold">on-chain ops</span> and{" "}
              <span className="text-electric">enterprise transformation.</span>
            </>
          }
          description="Each role below answers the same three questions: what I did, what changed because of it, and why I'm the right operator for the next one."
        />

        <div className="relative mt-12">
          <div className="absolute bottom-0 left-3 top-2 w-px bg-gradient-to-b from-gold/60 via-border to-transparent sm:left-4" />
          <div className="space-y-4">
            {experience.map((role, idx) => {
              const isOpen = open === idx;
              return (
                <motion.div
                  key={role.company}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="relative pl-10 sm:pl-14"
                >
                  <span
                    className={`absolute left-1.5 top-6 h-3 w-3 rounded-full ring-4 ring-background sm:left-2.5 ${
                      isOpen ? "bg-gold" : "bg-silver/60"
                    }`}
                  />
                  <button
                    onClick={() => setOpen(isOpen ? -1 : idx)}
                    className="panel panel-hover w-full rounded-xl p-5 text-left sm:p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                          <span>{role.period}</span>
                          <span>·</span>
                          <span>{role.location}</span>
                        </div>
                        <h3 className="font-display mt-2 text-xl font-semibold leading-tight sm:text-2xl">
                          {role.role}
                        </h3>
                        <div className="mt-1 text-sm text-gold">{role.company}</div>
                      </div>
                      <ChevronDown
                        className={`h-5 w-5 text-muted-foreground transition-transform ${
                          isOpen ? "rotate-180 text-gold" : ""
                        }`}
                      />
                    </div>

                    <motion.div
                      initial={false}
                      animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                      transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="mt-5 space-y-6 border-t border-border pt-5">
                        <div className="grid gap-6 lg:grid-cols-2">
                          <Block label="What I did" items={role.didWhat} accent="silver" />
                          <Block label="What changed" items={role.whatChanged} accent="gold" />
                        </div>

                        <div className="rounded-lg border border-electric/30 bg-electric-soft p-4">
                          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-electric">
                            Why I'm the right hire next
                          </div>
                          <p className="mt-2 text-sm leading-relaxed text-foreground">
                            {role.whyHire}
                          </p>
                        </div>

                        <div>
                          <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                            Stack
                          </div>
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {role.stack.map((s) => (
                              <span
                                key={s}
                                className="rounded-md border border-border bg-background/60 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-silver"
                              >
                                {s}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function Block({
  label,
  items,
  accent,
}: {
  label: string;
  items: string[];
  accent: "gold" | "silver";
}) {
  return (
    <div>
      <div
        className={`font-mono text-[10px] uppercase tracking-[0.2em] ${
          accent === "gold" ? "text-gold" : "text-muted-foreground"
        }`}
      >
        {label}
      </div>
      <ul className="mt-3 space-y-2">
        {items.map((r) => (
          <li
            key={r}
            className="flex gap-3 text-sm leading-relaxed text-foreground/90"
          >
            <span
              className={`mt-2 h-1 w-1 shrink-0 rounded-full ${
                accent === "gold" ? "bg-gold" : "bg-silver/70"
              }`}
            />
            {r}
          </li>
        ))}
      </ul>
    </div>
  );
}
