import { createFileRoute } from "@tanstack/react-router";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Github, X } from "lucide-react";
import { PageWrapper } from "@/components/PageWrapper";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Nexus.AI" },
      { name: "description", content: "Selected robotics, AI, and embedded engineering projects: gesture-controlled swarms, facade-cleaning robots, CubeSat energy harvesting, and more." },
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
}

const projects: Project[] = [
  {
    title: "Gesture-Controlled Multi-Robot System",
    desc: "Swarm of mobile robots commanded in real-time via hand gestures and computer vision.",
    long: "A coordinated multi-robot platform that interprets hand gestures via MediaPipe + custom CNN, then dispatches velocity commands to a swarm running ROS2. Includes formation control, obstacle avoidance, and Wi-Fi mesh networking.",
    tags: ["ROS2", "OpenCV", "TensorFlow", "ESP32"],
    gradient: "from-cyan-500 via-blue-500 to-purple-600",
    github: "https://github.com",
  },
  {
    title: "Facade Cleaning Robot",
    desc: "Autonomous wall-climbing robot using vacuum suction and adaptive path planning.",
    long: "A robot that scales building facades using bernoulli-effect suction cups, navigates with onboard LiDAR + IMU fusion, and performs spray-and-wipe cleaning patterns. Designed for high-rise commercial structures.",
    tags: ["Mechatronics", "STM32", "SLAM", "CAD"],
    gradient: "from-purple-500 via-pink-500 to-rose-500",
    github: "https://github.com",
  },
  {
    title: "CubeSat Energy Harvesting",
    desc: "Concept for piezoelectric + thermoelectric energy harvesting on a 1U CubeSat.",
    long: "Research concept exploring hybrid energy harvesting strategies for small satellites. Models thermal cycling on orbit, vibrational input from launch, and converts both into supplementary power for low-power onboard subsystems.",
    tags: ["Space Tech", "Simulation", "Python", "Research"],
    gradient: "from-blue-600 via-indigo-500 to-violet-600",
    demo: "https://example.com",
  },
  {
    title: "Edge AI Voice Assistant",
    desc: "Always-on offline voice assistant running on ESP32-S3 with custom wake word.",
    long: "A 100% offline voice assistant. Runs a quantized wake-word detector, MFCC feature extraction, and command classification entirely on the ESP32-S3. Total RAM footprint under 200KB.",
    tags: ["TinyML", "ESP32", "C++", "DSP"],
    gradient: "from-emerald-500 via-cyan-500 to-blue-500",
    github: "https://github.com",
  },
  {
    title: "Autonomous Delivery Bot",
    desc: "Outdoor differential-drive robot navigating sidewalks via GPS + visual SLAM.",
    long: "Sidewalk-class delivery robot fusing RTK-GPS, stereo vision, and IMU for outdoor navigation. Custom waypoint planner handles pedestrians via YOLOv8 onboard inference.",
    tags: ["ROS2", "YOLOv8", "Jetson", "Navigation"],
    gradient: "from-orange-500 via-red-500 to-purple-600",
    github: "https://github.com",
  },
  {
    title: "Bio-inspired Quadruped",
    desc: "12-DOF quadruped robot learning gait via reinforcement learning in simulation.",
    long: "Sim-to-real RL pipeline training a quadruped in Isaac Gym, then deploying to physical hardware with domain randomization. Achieves stable trot at 0.6 m/s on uneven terrain.",
    tags: ["RL", "Isaac Gym", "PyTorch", "Mechatronics"],
    gradient: "from-violet-600 via-fuchsia-500 to-pink-500",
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
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <div className="font-mono text-xs uppercase tracking-widest text-[var(--neon-cyan)]">// portfolio.dir</div>
          <h1 className="mt-3 font-display text-5xl font-black md:text-7xl">
            Selected <span className="text-gradient">work</span>
          </h1>
          <p className="mt-6 max-w-3xl text-lg text-muted-foreground">
            Six builds spanning swarm robotics, autonomous platforms, edge AI,
            and space hardware concepts. Each one moved a real machine.
          </p>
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
            <div className="mt-6 flex gap-3">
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
          </motion.div>
        </motion.div>
      )}
    </PageWrapper>
  );
}
