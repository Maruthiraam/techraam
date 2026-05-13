import { motion } from "framer-motion";

interface RoboticArmProps {
  side?: "left" | "right";
  className?: string;
}

export function RoboticArm({ side = "left", className = "" }: RoboticArmProps) {
  // Left arm: base on left, gripper reaches right toward title
  // Right arm: mirrored so base is on right, gripper reaches left toward title
  const isRight = side === "right";

  return (
    <motion.svg
      width="56"
      height="40"
      viewBox="0 0 80 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      style={{ transform: isRight ? "scaleX(-1)" : undefined }}
      initial={{ opacity: 0, x: isRight ? 20 : -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      {/* Glow filter */}
      <defs>
        <filter id={`glow-${side}`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="1.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id={`arm-grad-${side}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="var(--neon-cyan)" />
          <stop offset="100%" stopColor="var(--neon-purple)" />
        </linearGradient>
      </defs>

      {/* Base mount (left side) */}
      <rect x="0" y="16" width="8" height="16" rx="2" fill="var(--neon-cyan)" opacity="0.3" />
      <rect x="2" y="18" width="4" height="12" rx="1" fill="var(--neon-cyan)" opacity="0.6" />

      {/* Shoulder joint */}
      <motion.circle
        cx="10"
        cy="24"
        r="5"
        fill="none"
        stroke={`url(#arm-grad-${side})`}
        strokeWidth="1.5"
        filter={`url(#glow-${side})`}
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      />
      <circle cx="10" cy="24" r="2" fill="var(--neon-cyan)" opacity="0.5" />

      {/* Upper arm segment */}
      <motion.line
        x1="15"
        y1="24"
        x2="35"
        y2="22"
        stroke={`url(#arm-grad-${side})`}
        strokeWidth="3"
        strokeLinecap="round"
        filter={`url(#glow-${side})`}
        animate={{ y2: [22, 20, 22] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Hydraulic piston detail */}
      <motion.line
        x1="18"
        y1="27"
        x2="32"
        y2="25"
        stroke="var(--neon-purple)"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.3"
        animate={{ y2: [25, 23, 25] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Elbow joint */}
      <motion.circle
        cx="37"
        cy="22"
        r="4"
        fill="none"
        stroke="var(--neon-cyan)"
        strokeWidth="1.5"
        animate={{ cy: [22, 20, 22] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.circle
        cx="37"
        cy="22"
        r="1.5"
        fill="var(--neon-purple)"
        animate={{ cy: [22, 20, 22] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Forearm segment */}
      <motion.line
        x1="41"
        y1="22"
        x2="60"
        y2="24"
        stroke={`url(#arm-grad-${side})`}
        strokeWidth="2.5"
        strokeLinecap="round"
        filter={`url(#glow-${side})`}
        animate={{ y1: [22, 20, 22], y2: [24, 22, 24] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.15 }}
      />

      {/* Wrist joint */}
      <motion.circle
        cx="62"
        cy="24"
        r="3"
        fill="none"
        stroke="var(--neon-cyan)"
        strokeWidth="1.5"
        animate={{ cy: [24, 22, 24] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.15 }}
      />

      {/* Gripper — top finger (reaches toward title) */}
      <motion.path
        d="M 65 21 L 74 17 L 78 19"
        stroke="var(--neon-cyan)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        filter={`url(#glow-${side})`}
        animate={{
          d: [
            "M 65 21 L 74 17 L 78 19",
            "M 65 20 L 74 18 L 78 20",
            "M 65 21 L 74 17 L 78 19",
          ],
        }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Gripper — bottom finger */}
      <motion.path
        d="M 65 27 L 74 31 L 78 29"
        stroke="var(--neon-purple)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        filter={`url(#glow-${side})`}
        animate={{
          d: [
            "M 65 27 L 74 31 L 78 29",
            "M 65 26 L 74 30 L 78 28",
            "M 65 27 L 74 31 L 78 29",
          ],
        }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Small bolts / rivets for detail */}
      <circle cx="20" cy="24" r="0.8" fill="var(--neon-cyan)" opacity="0.4" />
      <circle cx="28" cy="23" r="0.8" fill="var(--neon-cyan)" opacity="0.4" />
      <circle cx="48" cy="23" r="0.8" fill="var(--neon-purple)" opacity="0.4" />
      <circle cx="55" cy="24" r="0.8" fill="var(--neon-purple)" opacity="0.4" />
    </motion.svg>
  );
}
