import { motion } from "framer-motion";
import profile from "@/assets/profile-cutout.png";

export function ProfileOrb() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, delay: 0.3 }}
      className="relative mx-auto h-[200px] w-[200px] sm:h-[260px] sm:w-[260px] md:h-[480px] md:w-[480px]"
    >
      {/* Animated rotating gradient bloom */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        className="absolute -inset-2 rounded-full opacity-70 blur-3xl sm:-inset-6 md:-inset-12"
        style={{
          background:
            "conic-gradient(from 0deg, var(--neon-cyan), var(--neon-purple), var(--neon-pink), var(--neon-blue), var(--neon-cyan))",
        }}
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
        className="absolute -inset-1 rounded-full opacity-50 blur-2xl sm:-inset-4 md:-inset-8"
        style={{
          background:
            "conic-gradient(from 180deg, var(--neon-green), var(--neon-blue), var(--neon-purple), var(--neon-green))",
        }}
      />

      {/* Pulsing bloom halos */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.9, 0.5] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-4 rounded-full bg-[var(--neon-cyan)]/40 blur-3xl"
      />
      <motion.div
        animate={{ scale: [1.1, 1, 1.1], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-8 rounded-full bg-[var(--neon-purple)]/40 blur-3xl"
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-12 rounded-full bg-[var(--neon-pink)]/30 blur-2xl"
      />

      {/* Dashed orbits */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
        className="absolute inset-2 rounded-full border border-dashed border-[var(--neon-cyan)]/40 shadow-[0_0_30px_var(--neon-cyan)]"
      />
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="absolute -inset-4 rounded-full border border-[var(--neon-green)]/30"
      >
        <div className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[var(--neon-green)] shadow-[0_0_15px_var(--neon-green)]" />
      </motion.div>
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="absolute -inset-2 rounded-full border border-dashed border-[var(--neon-purple)]/20 sm:-inset-6 md:-inset-10"
      >
        <div className="absolute top-1/2 -right-1 h-2 w-2 -translate-y-1/2 rounded-full bg-[var(--neon-pink)] shadow-[0_0_18px_var(--neon-pink)]" />
      </motion.div>

      {/* Floating robotic-arm photo with multilayer neon glow */}
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        whileHover={{ scale: 1.04 }}
        className="relative h-full w-full"
      >
        <motion.img
          animate={{
            filter: [
              "drop-shadow(0 0 25px var(--neon-cyan)) drop-shadow(0 0 50px var(--neon-purple))",
              "drop-shadow(0 0 40px var(--neon-purple)) drop-shadow(0 0 70px var(--neon-pink))",
              "drop-shadow(0 0 25px var(--neon-cyan)) drop-shadow(0 0 50px var(--neon-blue))",
            ],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          src={profile}
          alt="Illustrated portrait of Hare Shri Raam"
          className="relative z-10 h-full w-full object-contain"
        />
      </motion.div>

      {/* Top bloom overlay */}
      <div
        className="pointer-events-none absolute inset-0 rounded-full mix-blend-screen"
        style={{
          background:
            "radial-gradient(circle at 30% 25%, var(--neon-cyan) 0%, transparent 35%), radial-gradient(circle at 70% 75%, var(--neon-purple) 0%, transparent 40%)",
          opacity: 0.25,
        }}
      />

      {/* Corner brackets */}
      {[
        "left-0 top-0 border-l-2 border-t-2",
        "right-0 top-0 border-r-2 border-t-2",
        "left-0 bottom-0 border-l-2 border-b-2",
        "right-0 bottom-0 border-r-2 border-b-2",
      ].map((c, i) => (
        <div
          key={i}
          className={`absolute h-6 w-6 border-[var(--neon-green)] shadow-[0_0_12px_var(--neon-green)] ${c}`}
        />
      ))}
    </motion.div>
  );
}
