import { motion } from "framer-motion";
import { ArrowRight, Download, Mail, CalendarClock } from "lucide-react";
import { profile, heroStats, tickerItems, terminalFeed } from "./data";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div className="hero-bg absolute inset-0 -z-10" />
      <div className="grid-bg absolute inset-0 -z-10 opacity-60" />
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px overflow-hidden">
        <div className="animate-scan h-32 w-full bg-gradient-to-b from-transparent via-electric/30 to-transparent" />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Top operator strip — coordinates / callsign */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground"
        >
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
            <span className="inline-flex items-center gap-2">
              <span className="blink-dot" />
              <span className="text-foreground/90">Desk open · UTC+0</span>
            </span>
            <span>51.5074° N · 0.1278° W</span>
            <span className="hidden sm:inline">CALLSIGN · {profile.callsign}</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline">v1.0 / Operator Console</span>
            <span className="hash-text">0xA1·B2C3···7F9E</span>
          </div>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-wrap items-center gap-2"
            >
              <span className="rounded-md border border-gold/40 bg-gold-soft px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-gold">
                DeFi Operations
              </span>
              <span className="rounded-md border border-electric/40 bg-electric-soft px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-electric">
                On-chain · BTC + EVM
              </span>
              <span className="rounded-md border border-border bg-surface/70 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                ex-TCS · Quartz DLT
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="font-display text-balance mt-6 text-[2.6rem] font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-[5rem]"
            >
              I run on-chain ops
              <br />
              like a <span className="text-gold sig-underline">regulated desk.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="text-balance mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              {profile.subheadline}
            </motion.p>

            {/* Signature stat line */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground"
            >
              {profile.signature.split(" · ").map((seg, i) => (
                <span key={seg} className="flex items-center gap-3">
                  {i > 0 && <span className="h-1 w-1 rounded-full bg-gold/70" />}
                  <span className={i === 0 || i === 2 ? "text-foreground" : ""}>{seg}</span>
                </span>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <a
                href="#impact"
                className="group inline-flex items-center gap-2 rounded-md bg-gold px-5 py-3 font-mono text-[12px] font-semibold uppercase tracking-[0.16em] text-primary-foreground transition-all hover:brightness-110"
                style={{ boxShadow: "var(--shadow-glow-gold)" }}
              >
                See proof of execution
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
                href={`mailto:${profile.email}?subject=Intro%20—%20${encodeURIComponent(profile.name)}`}
                className="inline-flex items-center gap-2 rounded-md border border-border bg-transparent px-5 py-3 font-mono text-[12px] font-semibold uppercase tracking-[0.16em] text-muted-foreground transition-all hover:text-foreground"
              >
                <Mail className="h-4 w-4" /> Contact
              </a>
              <a
                href={`mailto:${profile.email}?subject=Intro%20call%20—%20${encodeURIComponent(profile.name)}`}
                className="inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground"
              >
                <CalendarClock className="h-4 w-4" /> or book a 20-min call →
              </a>
            </motion.div>
          </div>

          {/* Right — Operator Terminal (distinctive) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-5"
          >
            <div className="panel relative rounded-xl">
              <span className="corner tl" />
              <span className="corner tr" />
              <span className="corner bl" />
              <span className="corner br" />

              {/* Header bar */}
              <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-destructive/70" />
                  <span className="h-2 w-2 rounded-full bg-gold/80" />
                  <span className="h-2 w-2 rounded-full bg-success" />
                  <span className="ml-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                    operator://akp-01/console
                  </span>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-success">
                  LIVE
                </span>
              </div>

              {/* Stat grid */}
              <div className="grid grid-cols-2 divide-x divide-y divide-border border-b border-border">
                {heroStats.slice(0, 4).map((s) => (
                  <div key={s.label} className="p-4">
                    <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                      {s.label}
                    </div>
                    <div className="font-display data-pulse mt-1 text-2xl font-semibold text-gold">
                      {s.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Terminal feed */}
              <div className="px-1 py-2">
                <div className="px-3 pb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  ▸ recent operations <span className="text-foreground/40">(illustrative)</span>
                </div>
                {terminalFeed.map((row) => (
                  <div key={row.t} className="term-row">
                    <span className="text-muted-foreground/80">{row.t}</span>
                    <span className={`term-tag ${row.status === "ok" ? "ok" : "warn"}`}>
                      {row.tag}
                    </span>
                    <span className="truncate text-foreground/85">{row.text}</span>
                    <span className="text-muted-foreground/70">{row.chain}</span>
                  </div>
                ))}
              </div>

              {/* Coverage strip */}
              <div className="border-t border-border px-4 py-3">
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  Coverage
                </div>
                <div className="mt-1 text-sm text-foreground/90">
                  Bitcoin · Ordinals · Runes · Ethereum · EVM L2s · Aave · Maple · Yearn · Pendle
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
