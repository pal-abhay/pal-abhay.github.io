import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { impact } from "./data";
import { SectionHeader } from "./SectionHeader";

function CountUp({ value }: { value: string }) {
  // Renders large value as-is, but with a subtle reveal
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="font-display text-4xl font-semibold tracking-tight text-gold sm:text-5xl"
    >
      {value}
    </motion.div>
  );
}

export function Impact() {
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // auto-advance the highlight subtly every 5s when in view
    const int = setInterval(() => {
      setActive((a) => (a + 1) % impact.length);
    }, 6000);
    return () => clearInterval(int);
  }, []);

  return (
    <section id="impact" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Proof of execution"
          title={
            <>
              Numbers I <span className="text-gold">personally moved.</span>
            </>
          }
          description="No adjectives. Each line below is a transaction I sent, a workflow I governed, a wallet I reconciled, or a launch I shipped."
        />

        <div ref={ref} className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* Left rail — selector */}
          <div className="lg:col-span-5">
            <div className="panel rounded-xl">
              <div className="flex items-center justify-between border-b border-border px-5 py-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  Track Record · Live
                </span>
                <span className="blink-dot" />
              </div>
              <ul className="divide-y divide-border">
                {impact.map((m, i) => (
                  <li key={m.title}>
                    <button
                      onClick={() => setActive(i)}
                      className={`flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors ${
                        active === i
                          ? "bg-gold-soft"
                          : "hover:bg-surface"
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                          {m.label}
                        </div>
                        <div className="mt-0.5 truncate text-sm font-medium text-foreground">
                          {m.title}
                        </div>
                      </div>
                      <div
                        className={`font-display shrink-0 text-2xl font-semibold ${
                          active === i ? "text-gold" : "text-silver"
                        }`}
                      >
                        {m.metric}
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right — case detail */}
          <div className="lg:col-span-7">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="panel relative h-full overflow-hidden rounded-xl p-6 sm:p-8"
            >
              <div
                className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full opacity-30 blur-3xl"
                style={{ background: "var(--gradient-gold)" }}
              />
              <div className="flex items-center gap-3">
                <span className="label-eyebrow">Case · 0{active + 1}</span>
                <span className="h-px flex-1 bg-border" />
              </div>
              <CountUp value={impact[active].metric} />
              <div className="mt-1 font-mono text-[12px] uppercase tracking-[0.16em] text-muted-foreground">
                {impact[active].label}
              </div>
              <h3 className="font-display mt-5 text-2xl font-semibold leading-tight sm:text-3xl">
                {impact[active].title}
              </h3>
              <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
                {impact[active].body}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {impact[active].tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
