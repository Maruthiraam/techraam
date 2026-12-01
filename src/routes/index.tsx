import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { ArrowRight, Download, Mail, Cpu, Bot } from "lucide-react";
import { HeroScene } from "@/components/HeroScene";
import { ProfileOrb } from "@/components/ProfileOrb";
import { PageWrapper } from "@/components/PageWrapper";
import { useIsMobile } from "@/hooks/use-mobile";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hare Shri Raam — Robotics, AI & Embedded Systems Enthusiast" },
      { name: "description", content: "Hare Shri Raam is a Computer Science student passionate about robotics, AI, and building intelligent systems from code and circuits." },
    ],
  }),
  component: Home,
});

const stats = [
  { icon: Bot, label: "Robotics Builds", value: "2+" },
  { icon: Cpu, label: "Embedded Systems", value: "2+" },
];

function Home() {
  const isMobile = useIsMobile();

  return (
    <PageWrapper variant="fade">
      {/* HERO */}
      <section className="relative mx-auto flex min-h-[calc(100vh-6rem)] max-w-7xl flex-col items-center px-6 lg:flex-row lg:px-12">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative z-10 flex-1 py-8 sm:py-12"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass mb-6 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[10px] font-mono uppercase tracking-widest sm:px-4 sm:text-xs"
            style={{ color: "var(--neon-green)" }}
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full" style={{ background: "var(--neon-green)" }} />
            System online · Booting Hare Shri Raam OS
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-display text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl md:text-7xl lg:text-8xl"
          >
            <span className="block">HARE SHRI</span>
            <span className="block text-gradient">RAAM</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-6 font-mono text-sm text-muted-foreground sm:text-base md:text-lg"
          >
            <TypeAnimation
              sequence={[
                "Robotics Enthusiast", 1800,
                "ROS2 Enthusiast", 1800,
                "AI & Embedded Systems Enthusiast", 2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              style={{ color: "var(--neon-green)" }}
            />
            <span className="ml-1 inline-block h-5 w-0.5 animate-pulse align-middle" style={{ background: "var(--neon-green)" }} />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg"
          >
            <span className="font-display text-foreground">Building Intelligent Robotic Systems.</span>{" "}
            From ROS2 pipelines and edge AI to embedded controllers — engineering
            machines that perceive, decide, and act in the real world.
          </motion.p>

          <motion.div
            initial="hidden"
            animate="visible"
            transition={{ staggerChildren: 0.1, delayChildren: 0.6 }}
            className="mt-8 grid w-full max-w-md grid-cols-2 gap-3 sm:mt-10 sm:flex sm:flex-wrap"
          >
            <Link
              to="/projects"
              className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-full bg-gradient-to-r from-[var(--neon-blue)] to-[var(--neon-purple)] px-3 py-3 text-xs font-semibold text-white shadow-[var(--shadow-neon)] transition-transform hover:scale-105 sm:w-auto sm:px-7 sm:text-sm"
            >
              View Projects
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href="/resume.pdf"
              className="glass inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-semibold transition-all hover:border-[var(--neon-cyan)]/60 hover:text-[var(--neon-cyan)] sm:w-auto sm:px-7"
            >
              <Download size={16} /> Resume
            </a>
            <Link
              to="/contact"
              className="glass col-span-2 inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-semibold transition-all hover:text-[var(--neon-purple)] sm:w-auto sm:px-7"
            >
              <Mail size={16} /> Contact
            </Link>
          </motion.div>

          <div className="mt-8 grid w-full max-w-sm grid-cols-2 gap-3 sm:mt-12 sm:gap-4">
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
          className="relative order-first mb-3 flex h-[210px] w-full flex-1 items-center justify-center sm:mb-8 sm:h-[300px] lg:order-last lg:mb-0 lg:h-[640px]"
        >
          {!isMobile && (
            <div className="absolute inset-0 opacity-50">
              <HeroScene />
            </div>
          )}
          <div className="relative z-10">
            <ProfileOrb />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </motion.div>
      </section>

      {/* TECH STACK */}
      <section className="relative mt-12 border-y border-[var(--neon-blue)]/20 py-10">
        <div className="mx-auto max-w-4xl px-6">
          <div className="flex flex-wrap justify-center gap-5">
            {[
              { name: "ROS", icon: "https://cdn.simpleicons.org/ros/22314E" },
              { name: "Arduino", icon: "https://cdn.simpleicons.org/arduino/00878F" },
              { name: "ESP32", icon: "https://cdn.simpleicons.org/espressif/E7352C" },
              { name: "OpenCV", icon: "https://cdn.simpleicons.org/opencv/5C3EE8" },
              { name: "Linux", icon: "https://cdn.simpleicons.org/linux/FCC624" },
              { name: "Python", icon: "https://cdn.simpleicons.org/python/3776AB" },
              { name: "C++", icon: "https://cdn.simpleicons.org/cplusplus/00599C" },
              { name: "React", icon: "https://cdn.simpleicons.org/react/61DAFB" },
              { name: "Git", icon: "https://cdn.simpleicons.org/git/F05032" },
              { name: "MQTT", icon: "https://cdn.simpleicons.org/mqtt/660066" },
            ].map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -4, scale: 1.08 }}
                className="glass group flex flex-col items-center justify-center rounded-xl p-4 w-[80px] h-[80px] transition-all hover:shadow-[0_0_20px_var(--neon-cyan)]"
              >
                <img
                  src={t.icon}
                  alt={t.name}
                  loading="lazy"
                  className="h-7 w-7 object-contain drop-shadow-[0_0_6px_var(--neon-cyan)] transition-transform group-hover:scale-110"
                />
                <span className="mt-1.5 text-[9px] font-mono uppercase tracking-wider text-muted-foreground group-hover:text-[var(--neon-cyan)] transition-colors">
                  {t.name}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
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
              Curious Mind, <span className="text-gradient">Creative Design</span>
            </h2>
          </div>
          <div className="space-y-4 text-muted-foreground">
            <p>
              Hi, I'm Hare Shri Raam N, a B.Tech Computer Science student with a
              maker's heart and a builder's drive. I turn sparks of thought into
              code and shape curious ideas until they come alive.
            </p>
            <p>
              From robots that sense to circuits that shine, I learn, test, and
              create one design at a time. My goal is to become a robotics
              engineer, building a future where imagination and invention combine.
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
