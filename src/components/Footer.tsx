import { Github, Linkedin, Twitter, Youtube, Instagram, Code2, Trophy, Binary } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import logo from "@/assets/logo.jpeg";

const socials = [
  { icon: Github, href: "https://github.com", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: Twitter, href: "https://x.com", label: "X" },
  { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
  { icon: Youtube, href: "https://youtube.com", label: "YouTube" },
  { icon: Code2, href: "https://leetcode.com", label: "LeetCode" },
  { icon: Trophy, href: "https://codeforces.com", label: "Codeforces" },
  { icon: Binary, href: "https://codechef.com", label: "CodeChef" },
];

export function Footer() {
  return (
    <footer className="relative mt-32 overflow-hidden">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[var(--neon-green)] to-transparent opacity-70" />
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-6 py-12 md:flex-row md:justify-between">
        <div className="flex items-center gap-3">
          <div className="relative h-10 w-10 overflow-hidden rounded-full ring-1 ring-[var(--neon-green)]/60 shadow-[0_0_20px_var(--neon-green)]">
            <img src={logo} alt="HSR" className="h-full w-full object-cover" />
          </div>
          <div>
            <div className="font-display text-sm font-bold" style={{ color: "var(--neon-green)" }}>
              HARE SHRI RAAM
            </div>
            <p className="text-[10px] text-muted-foreground">
              Designed & Engineered by Hare Shri Raam · © {new Date().getFullYear()}
            </p>
          </div>
        </div>

        <div className="flex gap-4 text-sm text-muted-foreground">
          <Link to="/about" className="hover:text-foreground">Skills</Link>
          <Link to="/projects" className="hover:text-foreground">Projects</Link>
          <Link to="/articles" className="hover:text-foreground">Articles</Link>
          <Link to="/contact" className="hover:text-foreground">Contact</Link>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {socials.map((s, i) => (
            <motion.a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              whileHover={{ y: -4, scale: 1.1 }}
              transition={{ delay: i * 0.03 }}
              className="glass flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground hover:text-[var(--neon-green)] hover:shadow-[0_0_20px_var(--neon-green)]"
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
