import { Github, Linkedin, Twitter, Youtube, Instagram } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";

const socials = [
  { icon: Github, href: "https://github.com", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: Twitter, href: "https://x.com", label: "X" },
  { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
  { icon: Youtube, href: "https://youtube.com", label: "YouTube" },
];

export function Footer() {
  return (
    <footer className="relative mt-32 overflow-hidden">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[var(--neon-cyan)] to-transparent opacity-60" />
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-6 py-12 md:flex-row md:justify-between">
        <div>
          <div className="font-display text-lg font-bold text-gradient">NEXUS.AI</div>
          <p className="mt-1 text-xs text-muted-foreground">
            © {new Date().getFullYear()} — Engineering tomorrow's intelligence.
          </p>
        </div>

        <div className="flex gap-4 text-sm text-muted-foreground">
          <Link to="/about" className="hover:text-foreground">About</Link>
          <Link to="/projects" className="hover:text-foreground">Projects</Link>
          <Link to="/articles" className="hover:text-foreground">Articles</Link>
          <Link to="/contact" className="hover:text-foreground">Contact</Link>
        </div>

        <div className="flex gap-3">
          {socials.map((s, i) => (
            <motion.a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              whileHover={{ y: -4, scale: 1.1 }}
              transition={{ delay: i * 0.05 }}
              className="glass flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground hover:text-[var(--neon-cyan)] hover:shadow-[0_0_20px_var(--neon-cyan)]"
              aria-label={s.label}
            >
              <s.icon size={16} />
            </motion.a>
          ))}
        </div>
      </div>
    </footer>
  );
}
