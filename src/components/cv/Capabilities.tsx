import { motion } from "framer-motion";
import { capabilities } from "./data";
import { SectionHeader } from "./SectionHeader";

export function Capabilities() {
  return (
    <section id="capabilities" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Capability matrix"
          title={
            <>
              An <span className="text-gold">operator command map</span>, not a skill list.
            </>
          }
          description="Four interlocking domains. Together they let me run on-chain operations with the same discipline as a regulated desk."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {capabilities.map((bucket, i) => (
            <motion.div
              key={bucket.code}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="panel panel-hover rounded-xl p-6"
            >
              <div className="flex items-center justify-between border-b border-border pb-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-md border border-border bg-background font-mono text-[11px] font-bold text-gold">
                    {bucket.code}
                  </span>
                  <h3 className="font-display text-lg font-semibold">{bucket.name}</h3>
                </div>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                  {bucket.items.length} signals
                </span>
              </div>
              <ul className="mt-4 grid grid-cols-1 gap-x-4 gap-y-2 sm:grid-cols-2">
                {bucket.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 rounded-md px-2 py-1.5 text-sm text-foreground/90 transition-colors hover:bg-surface"
                  >
                    <span className="h-1 w-1 shrink-0 rounded-full bg-electric" />
                    {item}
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
