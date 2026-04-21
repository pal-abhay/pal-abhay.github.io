import { motion } from "framer-motion";
import { ArrowRight, Download, Mail, CalendarClock } from "lucide-react";
import { profile, heroStats, tickerItems } from "./data";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div className="hero-bg absolute inset-0 -z-10" />
      <div className="grid-bg absolute inset-0 -z-10 opacity-60" />
      {/* scanline */}
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px overflow-hidden">
        <div className="animate-scan h-32 w-full bg-gradient-to-b from-transparent via-electric/30 to-transparent" />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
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
                  Available · London · UTC+0
                </span>
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                v1.0 · Operator Console
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="font-display text-balance mt-6 text-[2.6rem] font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
            >
              Operating the rails
              <br />
              of <span className="text-gold">digital assets.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12 }}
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
                href="#experience"
                className="group inline-flex items-center gap-2 rounded-md bg-gold px-5 py-3 font-mono text-[12px] font-semibold uppercase tracking-[0.16em] text-primary-foreground transition-all hover:brightness-110"
                style={{ boxShadow: "var(--shadow-glow-gold)" }}
              >
                View experience
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href={profile.cvFile}
                download
                className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-5 py-3 font-mono text-[12px] font-semibold uppercase tracking-[0.16em] text-foreground transition-all hover:border-electric/60 hover:text-electric"
              >
                <Download className="h-4 w-4" /> Download CV
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-md border border-border bg-transparent px-5 py-3 font-mono text-[12px] font-semibold uppercase tracking-[0.16em] text-muted-foreground transition-all hover:text-foreground"
              >
                <Mail className="h-4 w-4" /> Contact
              </a>
              <a
                href={`mailto:${profile.email}?subject=Intro%20call%20—%20Abhay%20Kumar%20Pal`}
                className="inline-flex items-center gap-2 rounded-md border border-border bg-transparent px-5 py-3 font-mono text-[12px] font-semibold uppercase tracking-[0.16em] text-muted-foreground transition-all hover:text-foreground"
              >
                <CalendarClock className="h-4 w-4" /> Book a call
              </a>
            </motion.div>
          </div>

          {/* Right console card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-4"
          >
            <div className="panel rounded-xl p-5">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  Operator Snapshot
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-destructive/70" />
                  <span className="h-1.5 w-1.5 rounded-full bg-gold/70" />
                  <span className="h-1.5 w-1.5 rounded-full bg-success" />
                </span>
              </div>
              <dl className="mt-4 grid gap-3">
                {heroStats.map((s, i) => (
                  <div
                    key={s.label}
                    className="flex items-baseline justify-between gap-3 border-b border-border/60 pb-3 last:border-0 last:pb-0"
                    style={{ animationDelay: `${i * 80}ms` }}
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
              <div className="mt-4 rounded-md border border-border bg-background/40 p-3">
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

      {/* ticker */}
      <div className="ticker-mask relative mt-16 overflow-hidden border-y border-border bg-surface/40 py-3">
        <div className="animate-ticker flex w-max gap-10 whitespace-nowrap">
          {[...tickerItems, ...tickerItems].map((t, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground"
            >
              <span className="h-1 w-1 rounded-full bg-gold" />
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
