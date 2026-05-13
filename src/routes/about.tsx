import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { PageWrapper } from "@/components/PageWrapper";
import { GraduationCap, Rocket, Brain, Cpu, Radio, Orbit } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Nexus.AI" },
      { name: "description", content: "Background, education, and obsessions: robotics, AI, embedded systems, ROS, space tech, and swarm robotics." },
    ],
  }),
  component: About,
});

const timeline = [
  { year: "2024", title: "Swarm Robotics Research", desc: "Multi-agent coordination algorithms with ROS2 + reinforcement learning." },
  { year: "2023", title: "Embedded AI on ESP32", desc: "Deployed on-device inference for real-time gesture and audio classification." },
  { year: "2022", title: "B.Tech — Robotics & Automation", desc: "Specialized in control systems, computer vision, and autonomous navigation." },
  { year: "2021", title: "First Mobile Robot", desc: "Built differential-drive platform with SLAM and obstacle avoidance." },
];

const interests = [
  { icon: Brain, label: "Artificial Intelligence" },
  { icon: Cpu, label: "Embedded Systems" },
  { icon: Radio, label: "ROS / ROS2" },
  { icon: Rocket, label: "Space Tech" },
  { icon: Orbit, label: "Swarm Robotics" },
  { icon: GraduationCap, label: "Research" },
];

// Logos sourced from simple-icons CDN (colored brand SVGs)
const ico = (slug: string) => `https://cdn.simpleicons.org/${slug}`;

const skills = [
  {
    cat: "Languages",
    items: [
      { n: "C++", v: 92, icon: ico("cplusplus/00599C") },
      { n: "Python", v: 95, icon: ico("python/3776AB") },
      { n: "TypeScript", v: 85, icon: ico("typescript/3178C6") },
      { n: "Rust", v: 60, icon: ico("rust/CE422B") },
    ],
  },
  {
    cat: "Robotics & ML",
    items: [
      { n: "ROS / ROS2", v: 90, icon: ico("ros/22314E") },
      { n: "TensorFlow", v: 82, icon: ico("tensorflow/FF6F00") },
      { n: "PyTorch", v: 80, icon: ico("pytorch/EE4C2C") },
      { n: "OpenCV", v: 88, icon: ico("opencv/5C3EE8") },
    ],
  },
  {
    cat: "Embedded",
    items: [
      { n: "Arduino", v: 92, icon: ico("arduino/00878F") },
      { n: "ESP32", v: 90, icon: ico("espressif/E7352C") },
      { n: "STM32", v: 75, icon: ico("stmicroelectronics/03234B") },
      { n: "Raspberry Pi", v: 88, icon: ico("raspberrypi/A22846") },
    ],
  },
  {
    cat: "Web & Tools",
    items: [
      { n: "React", v: 88, icon: ico("react/61DAFB") },
      { n: "Three.js", v: 78, icon: ico("threedotjs/000000") },
      { n: "Docker", v: 80, icon: ico("docker/2496ED") },
      { n: "Git", v: 92, icon: ico("git/F05032") },
    ],
  },
];

function About() {
  return (
    <PageWrapper variant="slide">
      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-12">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="font-mono text-xs uppercase tracking-widest text-[var(--neon-cyan)]">// who_am_i.exe</div>
          <h1 className="mt-3 font-display text-5xl font-black md:text-7xl">
            About <span className="text-gradient">the engineer</span>
          </h1>
          <p className="mt-6 max-w-3xl text-lg text-muted-foreground">
            I treat hardware like poetry and software like architecture. Every
            sensor reading, every line of inference code is a step toward
            machines that perceive, decide, and act with intent.
          </p>
        </motion.div>

        {/* INTERESTS */}
        <div className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {interests.map((i, idx) => (
            <motion.div
              key={i.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ y: -4 }}
              className="glass holo-border group flex items-center gap-4 rounded-2xl p-5"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--neon-blue)]/30 to-[var(--neon-purple)]/30 text-[var(--neon-cyan)] transition-all group-hover:shadow-[0_0_20px_var(--neon-cyan)]">
                <i.icon size={22} />
              </div>
              <div className="font-display text-sm font-bold uppercase tracking-wider">{i.label}</div>
            </motion.div>
          ))}
        </div>

        {/* TIMELINE */}
        <div className="mt-24">
          <h2 className="font-display text-3xl font-bold md:text-4xl">Trajectory</h2>
          <div className="relative mt-10">
            <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-[var(--neon-cyan)] via-[var(--neon-purple)] to-transparent md:left-1/2" />
            {timeline.map((t, i) => (
              <motion.div
                key={t.year}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`relative mb-10 flex flex-col gap-4 md:flex-row ${i % 2 ? "md:flex-row-reverse" : ""}`}
              >
                <div className="flex-1 pl-12 md:pl-0 md:px-12">
                  <div className="glass holo-border rounded-2xl p-6">
                    <div className="font-mono text-xs text-[var(--neon-cyan)]">{t.year}</div>
                    <div className="mt-2 font-display text-xl font-bold">{t.title}</div>
                    <p className="mt-2 text-sm text-muted-foreground">{t.desc}</p>
                  </div>
                </div>
                <div className="absolute left-4 top-6 h-3 w-3 -translate-x-1/2 rounded-full bg-[var(--neon-cyan)] shadow-[0_0_15px_var(--neon-cyan)] md:left-1/2" />
                <div className="hidden flex-1 md:block" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* SKILLS */}
        <div className="mt-24">
          <div className="font-mono text-xs uppercase tracking-widest text-[var(--neon-cyan)]">// skill_matrix</div>
          <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">Technical arsenal</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {skills.map((group, gi) => (
              <motion.div
                key={group.cat}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: gi * 0.1 }}
                className="glass holo-border rounded-2xl p-6"
              >
                <div className="font-display text-sm font-bold uppercase tracking-widest text-[var(--neon-cyan)]">
                  {group.cat}
                </div>
                <div className="mt-4 space-y-4">
                  {group.items.map((s, i) => (
                    <div key={s.n}>
                      <div className="mb-1.5 flex items-center justify-between text-sm">
                        <span className="flex items-center gap-2 font-mono">
                          <img
                            src={s.icon}
                            alt={`${s.n} logo`}
                            loading="lazy"
                            className="h-5 w-5 object-contain drop-shadow-[0_0_6px_var(--neon-cyan)]"
                          />
                          {s.n}
                        </span>
                        <span className="text-muted-foreground">{s.v}%</span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${s.v}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.2, delay: i * 0.1, ease: "easeOut" }}
                          className="h-full rounded-full bg-gradient-to-r from-[var(--neon-cyan)] via-[var(--neon-blue)] to-[var(--neon-purple)] shadow-[0_0_10px_var(--neon-cyan)]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CODING PROFILES */}
        <div className="mt-24">
          <h2 className="font-display text-3xl font-bold md:text-4xl">Coding profiles</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {["GitHub", "LeetCode", "HackerRank", "CodeChef", "GeeksforGeeks"].map((p, i) => (
              <motion.a
                key={p}
                href="#"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -6, scale: 1.03 }}
                className="glass group block rounded-2xl p-5 text-center transition-all hover:shadow-[0_0_30px_var(--neon-purple)]"
              >
                <div className="mx-auto mb-3 h-10 w-10 rounded-lg bg-gradient-to-br from-[var(--neon-blue)] to-[var(--neon-purple)] opacity-80 transition-all group-hover:opacity-100" />
                <div className="font-display text-sm font-bold">{p}</div>
                <div className="mt-1 text-[10px] font-mono text-muted-foreground">@aryan_codes</div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
