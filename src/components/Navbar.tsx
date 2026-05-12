import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo.jpeg";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "Skills" },
  { to: "/projects", label: "Projects" },
  { to: "/articles", label: "Articles" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 py-3 md:px-12 md:py-4 transition-all ${
        scrolled ? "backdrop-blur-xl bg-background/60 border-b border-[var(--neon-green)]/15" : ""
      }`}
    >
      <Link to="/" className="group flex items-center gap-3">
        <motion.div
          whileHover={{ rotate: 12, scale: 1.1 }}
          animate={{ y: [0, -3, 0] }}
          transition={{ y: { duration: 3, repeat: Infinity, ease: "easeInOut" } }}
          className="relative h-9 w-9 overflow-hidden rounded-full ring-1 ring-[var(--neon-green)]/60 shadow-[0_0_20px_var(--neon-green)]"
        >
          <img src={logo} alt="HSR" className="h-full w-full object-cover" />
        </motion.div>
        <div className="hidden sm:block leading-tight">
          <div className="font-display text-sm font-bold tracking-widest" style={{ color: "var(--neon-green)" }}>
            HARE SHRI RAAM
          </div>
          <div className="font-mono text-[9px] uppercase tracking-[0.3em] text-muted-foreground">
            Robotics · AI · Embedded
          </div>
        </div>
      </Link>

      <div className="glass hidden items-center gap-1 rounded-full px-2 py-2 md:flex">
        {links.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            activeOptions={{ exact: true }}
            className="relative px-4 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            activeProps={{ className: "text-foreground" }}
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[var(--neon-green)]/30 to-[var(--neon-cyan)]/30 ring-1 ring-[var(--neon-green)]/50"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="relative">{l.label}</span>
              </>
            )}
          </Link>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <ThemeToggle />
        <button
          onClick={() => setOpen(!open)}
          className="glass rounded-full p-2 md:hidden"
          aria-label="Menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-strong absolute right-4 top-16 flex flex-col gap-1 rounded-2xl p-3 md:hidden"
        >
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="rounded-lg px-4 py-2 text-sm hover:bg-white/5"
            >
              {l.label}
            </Link>
          ))}
        </motion.div>
      )}
    </motion.nav>
  );
}
