import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/articles", label: "Articles" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12"
    >
      <Link to="/" className="group flex items-center gap-2 font-display text-lg font-bold tracking-widest">
        <span className="relative inline-block h-3 w-3 rounded-full bg-[var(--neon-cyan)] shadow-[0_0_15px_var(--neon-cyan)]">
          <span className="absolute inset-0 animate-ping rounded-full bg-[var(--neon-cyan)] opacity-75" />
        </span>
        <span className="text-gradient">NEXUS.AI</span>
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
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[var(--neon-blue)]/30 to-[var(--neon-purple)]/30 ring-1 ring-[var(--neon-cyan)]/40"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="relative">{l.label}</span>
              </>
            )}
          </Link>
        ))}
      </div>

      <button
        onClick={() => setOpen(!open)}
        className="glass rounded-full p-2 md:hidden"
        aria-label="Menu"
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-strong absolute right-6 top-16 flex flex-col gap-1 rounded-2xl p-3 md:hidden"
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
