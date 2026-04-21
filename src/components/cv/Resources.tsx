import { motion } from "framer-motion";
import {
  Download,
  Linkedin as LinkedinIcon,
  Mail,
  Phone,
  Github as GithubIcon,
  Twitter as TwitterIcon,
  FileText,
  Presentation,
  Newspaper,
  Award,
  Folder,
  ArrowRight,
} from "lucide-react";

const Linkedin = LinkedinIcon;
const Github = GithubIcon;
const Twitter = TwitterIcon;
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

const placeholders = [
  { icon: Github, label: "GitHub" },
  { icon: Twitter, label: "X / Twitter" },
  { icon: Folder, label: "Case studies" },
  { icon: Presentation, label: "Presentations" },
  { icon: Newspaper, label: "Articles" },
  { icon: Award, label: "Certifications" },
  { icon: FileText, label: "Project demos" },
];

export function Resources() {
  return (
    <section className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Resources"
          title={
            <>
              The <span className="text-gold">paper trail.</span>
            </>
          }
          description="Everything a recruiter or founder needs to evaluate quickly. More artefacts coming soon."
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

        <div className="mt-6 grid gap-2 sm:grid-cols-3 lg:grid-cols-7">
          {placeholders.map((p) => (
            <div
              key={p.label}
              className="flex items-center gap-2 rounded-lg border border-dashed border-border/80 bg-surface/30 px-3 py-2.5"
            >
              <p.icon className="h-3.5 w-3.5 text-muted-foreground" />
              <div className="flex-1 truncate font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                {p.label}
              </div>
              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground/70">
                soon
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
