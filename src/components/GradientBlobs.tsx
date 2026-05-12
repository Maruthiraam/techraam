import { motion } from "framer-motion";

export function GradientBlobs() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-20 overflow-hidden">
      <motion.div
        animate={{ x: [0, 80, 0], y: [0, -50, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-[var(--neon-blue)] opacity-25 blur-[120px]"
      />
      <motion.div
        animate={{ x: [0, -60, 0], y: [0, 70, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 -right-40 h-[600px] w-[600px] rounded-full bg-[var(--neon-purple)] opacity-25 blur-[140px]"
      />
      <motion.div
        animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-0 left-1/3 h-[400px] w-[400px] rounded-full bg-[var(--neon-cyan)] opacity-20 blur-[110px]"
      />
    </div>
  );
}
