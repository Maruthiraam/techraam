import { motion } from "framer-motion";
import profile from "@/assets/profile.jpeg";

export function ProfileOrb() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, delay: 0.3 }}
      className="relative mx-auto h-[280px] w-[280px] md:h-[420px] md:w-[420px]"
    >
      {/* Glow halo */}
      <div className="absolute inset-0 animate-pulse rounded-full bg-[var(--neon-green)]/30 blur-3xl" />

      {/* Rotating gradient ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
        className="absolute -inset-3 rounded-full"
        style={{
          background:
            "conic-gradient(from 0deg, var(--neon-green), var(--neon-cyan), var(--neon-purple), var(--neon-green))",
          padding: 2,
          WebkitMask:
            "radial-gradient(circle, transparent calc(50% - 2px), black calc(50% - 2px))",
        }}
      />

      {/* Dashed orbit */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
        className="absolute -inset-8 rounded-full border border-dashed border-[var(--neon-cyan)]/40"
      />
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="absolute -inset-14 rounded-full border border-[var(--neon-green)]/20"
      >
        <div className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[var(--neon-green)] shadow-[0_0_15px_var(--neon-green)]" />
      </motion.div>

      {/* Floating photo */}
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        whileHover={{ scale: 1.04 }}
        className="group relative h-full w-full overflow-hidden rounded-full ring-2 ring-[var(--neon-green)]/60 shadow-[0_0_60px_var(--neon-green),0_0_120px_var(--neon-cyan)]"
      >
        <img
          src={profile}
          alt="Hare Shri Raam"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* Lighting reflection */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-[var(--neon-green)]/20 mix-blend-overlay" />
        <motion.div
          animate={{ x: ["-120%", "220%"] }}
          transition={{ duration: 5, repeat: Infinity, ease: "linear", repeatDelay: 2 }}
          className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent"
        />
        {/* HUD ticks */}
        <div className="pointer-events-none absolute inset-0 rounded-full border border-white/10" />
      </motion.div>

      {/* Corner brackets */}
      {[
        "left-0 top-0 border-l-2 border-t-2",
        "right-0 top-0 border-r-2 border-t-2",
        "left-0 bottom-0 border-l-2 border-b-2",
        "right-0 bottom-0 border-r-2 border-b-2",
      ].map((c, i) => (
        <div
          key={i}
          className={`absolute h-6 w-6 border-[var(--neon-green)] ${c}`}
          style={{ margin: -12 }}
        />
      ))}
    </motion.div>
  );
}
