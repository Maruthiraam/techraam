import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { ArrowRight, Download, Mail, Cpu, Bot, Zap } from "lucide-react";
import { HeroScene } from "@/components/HeroScene";
import { PageWrapper } from "@/components/PageWrapper";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nexus.AI — Robotics, AI & Embedded Systems Engineer" },
      { name: "description", content: "Cinematic portfolio of a robotics, AI, and embedded systems engineer. Explore projects, articles, and the future being built today." },
    ],
  }),
  component: Home,
});

const stats = [
  { icon: Bot, label: "Robotics Builds", value: "12+" },
  { icon: Cpu, label: "Embedded Systems", value: "20+" },
  { icon: Zap, label: "AI Models Trained", value: "30+" },
];

function Home() {
  return (
    <PageWrapper variant="fade">
      {/* HERO */}
      <section className="relative mx-auto flex min-h-[calc(100vh-6rem)] max-w-7xl flex-col items-center px-6 lg:flex-row lg:px-12">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative z-10 flex-1 py-12"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-mono uppercase tracking-widest text-[var(--neon-cyan)]"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--neon-cyan)]" />
            System online · Booting portfolio
          </motion.div>

          <h1 className="font-display text-5xl font-black leading-[1.05] tracking-tight md:text-7xl lg:text-8xl">
            <span className="block">ARYAN</span>
            <span className="block text-gradient">SHARMA</span>
          </h1>

          <div className="mt-6 font-mono text-base text-muted-foreground md:text-lg">
            <TypeAnimation
              sequence={[
                "Robotics Engineer", 2000,
                "AI Developer", 2000,
                "Embedded Systems Enthusiast", 2000,
                "ROS Architect", 2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              className="text-[var(--neon-cyan)]"
            />
            <span className="ml-1 inline-block h-5 w-0.5 animate-pulse bg-[var(--neon-cyan)] align-middle" />
          </div>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Building autonomous systems, intelligent hardware, and the bridge
            between silicon and cognition. From swarm robotics to edge AI —
            engineering the next era of machines that think.
          </p>

          <motion.div
            initial="hidden"
            animate="visible"
            transition={{ staggerChildren: 0.1, delayChildren: 0.6 }}
            className="mt-10 flex flex-wrap gap-3"
          >
            <Link
              to="/projects"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[var(--neon-blue)] to-[var(--neon-purple)] px-7 py-3 text-sm font-semibold text-white shadow-[var(--shadow-neon)] transition-transform hover:scale-105"
            >
              View Projects
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href="/resume.pdf"
              className="glass inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold transition-all hover:border-[var(--neon-cyan)]/60 hover:text-[var(--neon-cyan)]"
            >
              <Download size={16} /> Resume
            </a>
            <Link
              to="/contact"
              className="glass inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold transition-all hover:text-[var(--neon-purple)]"
            >
              <Mail size={16} /> Contact
            </Link>
          </motion.div>

          <div className="mt-12 grid grid-cols-3 gap-4 max-w-md">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + i * 0.1 }}
                className="glass rounded-xl p-3 text-center"
              >
                <s.icon className="mx-auto mb-1 text-[var(--neon-cyan)]" size={18} />
                <div className="font-display text-lg font-bold">{s.value}</div>
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="relative h-[400px] w-full flex-1 md:h-[600px]"
        >
          <HeroScene />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </motion.div>
      </section>

      {/* MARQUEE */}
      <section className="relative mt-12 overflow-hidden border-y border-[var(--neon-blue)]/20 py-6">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="flex shrink-0 gap-12 whitespace-nowrap font-mono text-2xl text-muted-foreground/60"
        >
          {[..."ROS · TENSORFLOW · PYTORCH · ARDUINO · ESP32 · OPENCV · CUDA · LINUX · GAZEBO · SLAM · MQTT · KUBERNETES · ".repeat(3)]
            .join("")
            .split(" · ")
            .map((w, i) => (
              <span key={i} className="flex items-center gap-12">
                <span>{w}</span>
                <span className="text-[var(--neon-cyan)]">◆</span>
              </span>
            ))}
        </motion.div>
      </section>

      {/* INTRO TEASER */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid gap-8 md:grid-cols-2"
        >
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-[var(--neon-cyan)]">// 01 — about</div>
            <h2 className="mt-3 font-display text-4xl font-bold md:text-5xl">
              Where <span className="text-gradient">silicon</span> meets <span className="text-gradient">soul</span>.
            </h2>
          </div>
          <div className="space-y-4 text-muted-foreground">
            <p>
              I design and build robotic platforms, embedded controllers, and AI
              models that work in the real world. My focus sits at the
              intersection of perception, control, and learning.
            </p>
            <Link to="/about" className="inline-flex items-center gap-2 text-[var(--neon-cyan)] hover:gap-3 transition-all">
              Read the full story <ArrowRight size={14} />
            </Link>
          </div>
        </motion.div>
      </section>
    </PageWrapper>
  );
}
