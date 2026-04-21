import { motion } from "framer-motion";
import { ArrowRight, Download, Mail } from "lucide-react";
import { profile, heroStats } from "./data";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28">
      <div className="hero-bg absolute inset-0 -z-10" />
      <div className="grid-bg absolute inset-0 -z-10 opacity-50" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            {/* status row */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-3 py-1 backdrop-blur">
                <span className="blink-dot" />
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  Available for hire · London · UK
                </span>
              </span>
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-gold">
                <span className="h-1 w-1 rounded-full bg-gold" />
                Call sign · ZkPAL
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="mt-6"
            >
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                Abhay Kumar Pal · DeFi Operations Professional
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="font-display text-balance mt-4 text-[2.4rem] font-semibold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl"
            >
              On-chain ops that <span className="text-gold">settle clean</span>.
              <br />
              Every transaction. <span className="text-electric">Every time.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.14 }}
              className="text-balance mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              {profile.subheadline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href={`mailto:${profile.email}?subject=Role%20discussion%20—%20${encodeURIComponent(profile.name)}`}
                className="group inline-flex items-center gap-2 rounded-md bg-gold px-5 py-3 font-mono text-[12px] font-semibold uppercase tracking-[0.16em] text-primary-foreground transition-all hover:brightness-110"
                style={{ boxShadow: "var(--shadow-glow-gold)" }}
              >
                <Mail className="h-4 w-4" /> Hire me
              </a>
              <a
                href={profile.cvFile}
                download
                className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-5 py-3 font-mono text-[12px] font-semibold uppercase tracking-[0.16em] text-foreground transition-all hover:border-electric/60 hover:text-electric"
              >
                <Download className="h-4 w-4" /> Download CV
              </a>
              <a
                href="#experience"
                className="group inline-flex items-center gap-2 rounded-md border border-transparent px-3 py-3 font-mono text-[12px] font-semibold uppercase tracking-[0.16em] text-muted-foreground transition-all hover:text-foreground"
              >
                See experience
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            </motion.div>
          </div>

          {/* Right — proof signals */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18 }}
            className="lg:col-span-5"
          >
            <div className="panel rounded-xl p-5">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  Track record · at a glance
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-success">
                  Verified
                </span>
              </div>
              <dl className="mt-2 divide-y divide-border/60">
                {heroStats.map((s) => (
                  <div
                    key={s.label}
                    className="flex items-baseline justify-between gap-3 py-3"
                  >
                    <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                      {s.label}
                    </dt>
                    <dd className="font-display text-2xl font-semibold text-gold">
                      {s.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="mt-2 rounded-md border border-border bg-background/40 p-3">
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  Coverage
                </div>
                <div className="mt-1 text-sm text-foreground">
                  Bitcoin · Ordinals · Runes · Ethereum · EVM L2s · DeFi protocols
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
