import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useCases, recruiterPanel } from "./data";
import { SectionHeader } from "./SectionHeader";

export function Fit() {
  return (
    <section id="fit" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeader
              eyebrow="What I can help with"
              title={
                <>
                  Where I plug in <span className="text-gold">on day one.</span>
                </>
              }
              description="Translated from background into hiring use cases — pick the closest match and let's talk."
            />
            <ul className="mt-10 grid gap-2 sm:grid-cols-2">
              {useCases.map((u, i) => (
                <motion.li
                  key={u}
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: i * 0.04 }}
                  className="group flex items-start gap-3 rounded-lg border border-border bg-surface/50 p-4 transition-colors hover:border-gold/40 hover:bg-surface"
                >
                  <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-gold transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  <span className="text-sm leading-snug text-foreground/95">{u}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Recruiter quick-view panel */}
          <div className="lg:col-span-5">
            <div className="sticky top-24">
              <div className="panel rounded-xl">
                <div className="flex items-center justify-between border-b border-border px-5 py-3">
                  <div className="flex items-center gap-2">
                    <span className="blink-dot" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                      Recruiter Quick View
                    </span>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-success">
                    Open
                  </span>
                </div>
                <dl className="divide-y divide-border">
                  <Row label="Location" value={recruiterPanel.location} />
                  <Row
                    label="Open to"
                    valueNode={
                      <div className="flex flex-wrap gap-1.5">
                        {recruiterPanel.openTo.map((r) => (
                          <span
                            key={r}
                            className="rounded-md border border-border bg-background/60 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-silver"
                          >
                            {r}
                          </span>
                        ))}
                      </div>
                    }
                  />
                  <Row label="Right to work" value={recruiterPanel.workAuth} />
                  <Row
                    label="Markets"
                    value={recruiterPanel.markets.join(" · ")}
                  />
                  <Row label="Availability" value={recruiterPanel.availability} />
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Row({
  label,
  value,
  valueNode,
}: {
  label: string;
  value?: string;
  valueNode?: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-3 gap-3 px-5 py-3.5">
      <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
        {label}
      </dt>
      <dd className="col-span-2 text-sm text-foreground/95">
        {valueNode ?? value}
      </dd>
    </div>
  );
}
