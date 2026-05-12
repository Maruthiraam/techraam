import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import logo from "@/assets/logo.jpeg";

export function LoadingScreen() {
  const [mounted, setMounted] = useState(false);
  const [show, setShow] = useState(true);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    setMounted(true);
    let v = 0;
    const id = setInterval(() => {
      v += Math.random() * 12 + 4;
      if (v >= 100) {
        v = 100;
        clearInterval(id);
        setTimeout(() => setShow(false), 500);
      }
      setPct(Math.floor(v));
    }, 90);
    return () => clearInterval(id);
  }, []);

  if (!mounted) return null;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
        >
          <div className="relative">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-6 rounded-full border-2 border-dashed border-[var(--neon-green)]/40"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-12 rounded-full border border-[var(--neon-cyan)]/30"
            />
            <motion.div
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 1.6, repeat: Infinity }}
              className="relative h-28 w-28 overflow-hidden rounded-full shadow-[0_0_60px_var(--neon-green)]"
            >
              <img src={logo} alt="HSR" className="h-full w-full object-cover" />
            </motion.div>
            <div className="absolute inset-0 animate-pulse rounded-full bg-[var(--neon-green)]/20 blur-3xl" />
          </div>

          <div className="mt-12 font-mono text-xs uppercase tracking-[0.4em] text-[var(--neon-green)]">
            Booting Hare Shri Raam OS
          </div>
          <div className="mt-4 h-px w-64 overflow-hidden bg-white/10">
            <motion.div
              className="h-full bg-gradient-to-r from-[var(--neon-green)] via-[var(--neon-cyan)] to-[var(--neon-purple)]"
              animate={{ width: `${pct}%` }}
              transition={{ ease: "linear" }}
              style={{ width: `${pct}%` }}
            />
          </div>
          <div className="mt-2 font-mono text-xs text-muted-foreground">
            {pct}% — Initializing Robotics Interface...
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
