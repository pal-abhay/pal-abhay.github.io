import { motion } from "framer-motion";
import { Download, Briefcase, Mail } from "lucide-react";
const LinkedinIcon = Briefcase;
import { profile } from "./data";

export function FinalCTA() {
  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden py-24 sm:py-32">
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 30%, oklch(0.84 0.13 88 / 0.18), transparent 70%), radial-gradient(ellipse 60% 50% at 80% 80%, oklch(0.72 0.17 245 / 0.15), transparent 70%)",
        }}
      />
      <div className="grid-bg absolute inset-0 -z-10 opacity-50" />

      <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-3 py-1 backdrop-blur">
            <span className="blink-dot" />
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              Open to interviews · responds same day
            </span>
          </div>

          <h2 className="font-display text-balance mt-6 text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            Looking for someone who can bring{" "}
            <span className="text-gold">operational control</span> to digital assets —
            without slowing execution?
          </h2>

          <p className="text-balance mx-auto mt-6 max-w-2xl text-base text-muted-foreground sm:text-lg">
            That's the role I'm built for. Send a message — happy to walk through wallet
            architectures, reconciliation playbooks, or your specific desk needs.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${profile.email}?subject=Role%20discussion%20—%20${encodeURIComponent(
                profile.name,
              )}`}
              className="inline-flex items-center gap-2 rounded-md bg-gold px-5 py-3 font-mono text-[12px] font-semibold uppercase tracking-[0.16em] text-primary-foreground transition-all hover:brightness-110"
              style={{ boxShadow: "var(--shadow-glow-gold)" }}
            >
              <Mail className="h-4 w-4" /> Contact me
            </a>
            <a
              href={profile.cvFile}
              download
              className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-5 py-3 font-mono text-[12px] font-semibold uppercase tracking-[0.16em] text-foreground transition-all hover:border-gold/50 hover:text-gold"
            >
              <Download className="h-4 w-4" /> Download CV
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-5 py-3 font-mono text-[12px] font-semibold uppercase tracking-[0.16em] text-foreground transition-all hover:border-electric/60 hover:text-electric"
            >
              <LinkedinIcon className="h-4 w-4" /> Connect on LinkedIn
            </a>
          </div>
        </motion.div>
      </div>

      <footer className="mx-auto mt-24 max-w-7xl border-t border-border px-5 pt-6 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-3 pb-2 sm:flex-row sm:items-center">
          <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            © {new Date().getFullYear()} Abhay Kumar Pal · London, United Kingdom
          </div>
          <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            CV · v1.0
          </div>
        </div>
      </footer>
    </section>
  );
}
