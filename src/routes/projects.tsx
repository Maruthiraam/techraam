import { createFileRoute } from "@tanstack/react-router";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Github, X, FileText, Video, Presentation } from "lucide-react";
import { PageWrapper } from "@/components/PageWrapper";
import downloadRobot from "@/assets/download-cutout.png";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Hare Shri Raam" },
      { name: "description", content: "Featured robotics projects by Hare Shri Raam: CanSat, Swarm Centralized Robot, and Decentralized Swarm Robots." },
    ],
  }),
  component: Projects,
});

interface Project {
  title: string;
  desc: string;
  long: string;
  tags: string[];
  gradient: string;
  github?: string;
  demo?: string;
  ppt?: string;
  video?: string;
  report?: string;
}

const projects: Project[] = [
  {
    title: "Decentralized Swarm Robots",
    desc: "Multi-agent robotic system where robots operate independently while coordinating collaboratively using decentralized communication.",
    long: "A fleet of mobile robots that coordinate without a central controller. Each agent runs local perception, decision, and consensus algorithms over a Wi-Fi mesh — emergent formation, exploration, and task allocation behaviors arise from purely peer-to-peer communication.",
    tags: ["ROS2", "Arduino", "MPU6050", "Mesh"],
    gradient: "from-emerald-500 via-green-500 to-cyan-500",
    github: "https://github.com",
    ppt: "/swarm_robot_complete.pptx",
    video: "",
    report: "/swarm_robot_final_report.pdf",
  },
  {
    title: "Swarm Centralized Robot",
    desc: "Master-controlled swarm robotic architecture using centralized command systems for coordinated movement.",
    long: "A centralized swarm where a master node fuses sensor streams from all agents and dispatches synchronized motion plans. Built around a ground-station planner with low-latency RF telemetry, enabling tight formation control for choreographed missions.",
    tags: ["ROS2", "Arduino", "NRF24L01", "Embedded"],
    gradient: "from-cyan-500 via-blue-500 to-purple-600",
    github: "https://github.com",
    ppt: "/Swarm Robots (1).pdf",
    video: "/Videos/Project 1.mp4",
    report: "/TEP Report group D.pdf",
  },
  {
    title: "CanSat Project",
    desc: "Compact satellite-inspired embedded system for telemetry, wireless communication, and sensor integration.",
    long: "A can-sized satellite payload with onboard ESP32, BMP280 (pressure/altitude), MPU6050 (IMU), and GPS. Streams live telemetry to a ground station via NRF24L01 and logs flight data for post-mission analysis. Designed end-to-end: PCB, firmware, recovery, and ground software.",
    tags: ["ESP32", "Arduino", "NRF24L01", "Telemetry"],
    gradient: "from-violet-600 via-fuchsia-500 to-pink-500",
    github: "https://github.com",
    ppt: "",
    video: "",
    report: "",
  },
];

function ProjectCard({ p, onOpen }: { p: Project; onOpen: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], ["7deg", "-7deg"]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], ["-7deg", "7deg"]), { stiffness: 200, damping: 20 });

  const handleMove = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => { mx.set(0); my.set(0); }}
      onClick={onOpen}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1200 }}
      className="glass holo-border group relative cursor-pointer overflow-hidden rounded-3xl p-6 transition-shadow hover:shadow-[0_20px_60px_-15px_var(--neon-purple)]"
      data-cursor-hover
    >
      <div className={`absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gradient-to-br ${p.gradient} opacity-30 blur-3xl transition-opacity group-hover:opacity-60`} />
      <div className="relative z-10">
        <div className={`mb-4 h-40 w-full overflow-hidden rounded-2xl bg-gradient-to-br ${p.gradient} relative`}>
          <div className="absolute inset-0 grid-bg opacity-30" />
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 flex items-center justify-center font-display text-6xl font-black text-white/20"
          >
            {p.title.charAt(0)}
          </motion.div>
        </div>
        <h3 className="font-display text-lg font-bold">{p.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{p.desc}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {p.tags.map((t) => (
            <span key={t} className="rounded-full border border-[var(--neon-cyan)]/30 bg-[var(--neon-cyan)]/5 px-2.5 py-0.5 text-[10px] font-mono uppercase text-[var(--neon-cyan)]">
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function Projects() {
  const [active, setActive] = useState<Project | null>(null);

  return (
    <PageWrapper variant="scale">
      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid items-center gap-5 md:grid-cols-[minmax(0,1fr)_14rem]"
        >
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-[var(--neon-cyan)]">// portfolio.dir</div>
            <h1 className="mt-3 font-display text-5xl font-black md:text-7xl">
              Featured <span className="text-gradient">Projects</span>
            </h1>
            <p className="mt-6 max-w-3xl text-lg text-muted-foreground">
              Three flagship builds spanning swarm robotics and satellite-class
              embedded systems — each one engineered to move, sense, and communicate.
            </p>
          </div>
          <div className="relative mx-auto h-36 w-36 md:h-56 md:w-56">
            <div className="project-robot-glow" />
            <img
              src={downloadRobot}
              alt="Red robot illustration"
              className="relative z-10 h-full w-full object-contain drop-shadow-[0_0_16px_rgba(239,68,68,0.6)] drop-shadow-[0_0_28px_rgba(37,99,235,0.35)]"
            />
          </div>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <ProjectCard p={p} onOpen={() => setActive(p)} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* MODAL */}
      {active && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setActive(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ scale: 0.9, y: 30 }}
            animate={{ scale: 1, y: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-strong holo-border relative w-full max-w-2xl rounded-3xl p-8"
          >
            <button
              onClick={() => setActive(null)}
              className="absolute right-4 top-4 rounded-full p-2 hover:bg-white/10"
            >
              <X size={18} />
            </button>
            <div className={`mb-6 h-48 w-full rounded-2xl bg-gradient-to-br ${active.gradient} relative overflow-hidden`}>
              <div className="absolute inset-0 grid-bg opacity-30" />
            </div>
            <h2 className="font-display text-2xl font-bold">{active.title}</h2>
            <p className="mt-3 text-muted-foreground">{active.long}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {active.tags.map((t) => (
                <span key={t} className="rounded-full border border-[var(--neon-cyan)]/30 bg-[var(--neon-cyan)]/5 px-2.5 py-0.5 text-xs font-mono text-[var(--neon-cyan)]">
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              {active.github && (
                <a href={active.github} target="_blank" rel="noreferrer" className="glass inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm hover:text-[var(--neon-cyan)]">
                  <Github size={14} /> GitHub
                </a>
              )}
              {active.demo && (
                <a href={active.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[var(--neon-blue)] to-[var(--neon-purple)] px-5 py-2 text-sm text-white">
                  <ExternalLink size={14} /> Live Demo
                </a>
              )}
            </div>

            {/* PROJECT RESOURCES */}
            <div className="mt-6 border-t border-white/10 pt-6">
              <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-3">Project Resources</div>
              <div className="grid gap-2 sm:grid-cols-3">
                {active.ppt ? (
                  <a href={active.ppt} target="_blank" rel="noreferrer" className="glass group flex items-center gap-3 rounded-xl p-3 transition-all hover:shadow-[0_0_20px_var(--neon-cyan)] hover:text-[var(--neon-cyan)]">
                    <Presentation size={18} className="text-[var(--neon-cyan)]" />
                    <div>
                      <div className="text-xs font-bold">Presentation</div>
                      <div className="text-[10px] text-muted-foreground">View PPT</div>
                    </div>
                  </a>
                ) : (
                  <div className="glass flex items-center gap-3 rounded-xl p-3 opacity-40">
                    <Presentation size={18} />
                    <div>
                      <div className="text-xs font-bold">Presentation</div>
                      <div className="text-[10px] text-muted-foreground">Coming soon</div>
                    </div>
                  </div>
                )}
                {active.video ? (
                  <a href={active.video} target="_blank" rel="noreferrer" className="glass group flex items-center gap-3 rounded-xl p-3 transition-all hover:shadow-[0_0_20px_var(--neon-cyan)] hover:text-[var(--neon-cyan)]">
                    <Video size={18} className="text-[var(--neon-purple)]" />
                    <div>
                      <div className="text-xs font-bold">Demo Video</div>
                      <div className="text-[10px] text-muted-foreground">Watch demo</div>
                    </div>
                  </a>
                ) : (
                  <div className="glass flex items-center gap-3 rounded-xl p-3 opacity-40">
                    <Video size={18} />
                    <div>
                      <div className="text-xs font-bold">Demo Video</div>
                      <div className="text-[10px] text-muted-foreground">Coming soon</div>
                    </div>
                  </div>
                )}
                {active.report ? (
                  <a href={active.report} target="_blank" rel="noreferrer" className="glass group flex items-center gap-3 rounded-xl p-3 transition-all hover:shadow-[0_0_20px_var(--neon-cyan)] hover:text-[var(--neon-cyan)]">
                    <FileText size={18} className="text-[var(--neon-blue)]" />
                    <div>
                      <div className="text-xs font-bold">Report</div>
                      <div className="text-[10px] text-muted-foreground">Read report</div>
                    </div>
                  </a>
                ) : (
                  <div className="glass flex items-center gap-3 rounded-xl p-3 opacity-40">
                    <FileText size={18} />
                    <div>
                      <div className="text-xs font-bold">Report</div>
                      <div className="text-[10px] text-muted-foreground">Coming soon</div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </PageWrapper>
  );
}
