import { motion } from "framer-motion";
import { ReactNode } from "react";

interface Props {
  children: ReactNode;
  variant?: "fade" | "slide" | "scale";
}

export function PageWrapper({ children, variant = "fade" }: Props) {
  const variants = {
    fade: { initial: { opacity: 0 }, animate: { opacity: 1 } },
    slide: { initial: { opacity: 0, x: 60 }, animate: { opacity: 1, x: 0 } },
    scale: { initial: { opacity: 0, scale: 0.96 }, animate: { opacity: 1, scale: 1 } },
  }[variant];

  return (
    <motion.main
      initial={variants.initial}
      animate={variants.animate}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative min-h-screen pt-24"
    >
      {children}
    </motion.main>
  );
}
