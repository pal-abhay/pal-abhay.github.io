import { motion } from "framer-motion";
import { Download, Briefcase, Mail, Phone, ArrowRight } from "lucide-react";

const Linkedin = Briefcase;
import { profile } from "./data";
import { SectionHeader } from "./SectionHeader";

const primary = [
  {
    icon: Download,
    label: "Download CV",
    sub: "PDF · 1 page",
    href: profile.cvFile,
    download: true,
    accent: "gold" as const,
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    sub: "/in/abhay-kumar-pal",
    href: profile.linkedin,
    accent: "electric" as const,
  },
  {
    icon: Mail,
    label: "Email",
    sub: profile.email,
    href: `mailto:${profile.email}`,
    accent: "gold" as const,
  },
  {
    icon: Phone,
    label: "Phone",
    sub: "On request",
    href: `mailto:${profile.email}?subject=Phone%20number%20request`,
    accent: "electric" as const,
  },
];


export function Resources() {
  return (
    <section className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Direct lines"
          title={
            <>
              The fastest way to <span className="text-gold">reach me.</span>
            </>
          }
          description="One PDF, one inbox, one profile. Same-day response on weekdays."
        />

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {primary.map((p, i) => (
            <motion.a
              key={p.label}
              href={p.href}
              {...(p.download ? { download: true } : { target: "_blank", rel: "noreferrer" })}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="panel panel-hover group flex items-center justify-between rounded-xl p-5"
            >
              <div className="flex items-center gap-4">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-lg border border-border ${
                    p.accent === "gold" ? "bg-gold-soft text-gold" : "bg-electric-soft text-electric"
                  }`}
                >
                  <p.icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-display text-base font-semibold">{p.label}</div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                    {p.sub}
                  </div>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:text-foreground" />
            </motion.a>
          ))}
        </div>

      </div>
    </section>
  );
}
