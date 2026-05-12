import { motion } from "framer-motion";
import profile from "@/assets/profile-robotic.png";

export function ProfileOrb() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, delay: 0.3 }}
      className="relative mx-auto h-[320px] w-[320px] md:h-[480px] md:w-[480px]"
    >
      {/* Glow halo behind */}
      <div className="absolute inset-6 animate-pulse rounded-full bg-[var(--neon-cyan)]/30 blur-3xl" />
      <div className="absolute inset-10 animate-pulse rounded-full bg-[var(--neon-purple)]/20 blur-3xl" />

      {/* Dashed orbits */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
        className="absolute inset-2 rounded-full border border-dashed border-[var(--neon-cyan)]/30"
      />
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="absolute -inset-4 rounded-full border border-[var(--neon-green)]/20"
      >
        <div className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[var(--neon-green)] shadow-[0_0_15px_var(--neon-green)]" />
      </motion.div>

      {/* Floating robotic-arm photo */}
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        whileHover={{ scale: 1.04 }}
        className="relative h-full w-full"
      >
        <img
          src={profile}
          alt="Hare Shri Raam held by robotic arms"
          className="h-full w-full object-contain drop-shadow-[0_0_40px_var(--neon-cyan)]"
        />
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
        />
      ))}
    </motion.div>
  );
}
