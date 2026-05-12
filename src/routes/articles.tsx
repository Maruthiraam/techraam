import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Clock } from "lucide-react";
import { PageWrapper } from "@/components/PageWrapper";

export const Route = createFileRoute("/articles")({
  head: () => ({
    meta: [
      { title: "Articles — Nexus.AI" },
      { name: "description", content: "Writings on robotics, AI, embedded systems, and the future of intelligent machines." },
    ],
  }),
  component: Articles,
});

const articles = [
  { title: "ROS2 vs ROS1: A Production Engineer's Take", excerpt: "After two years migrating systems, here's what actually breaks and what shines.", time: "8 min", tag: "Robotics", grad: "from-cyan-500 to-blue-600" },
  { title: "Running Vision Models on ESP32-S3", excerpt: "Quantized MobileNet inference under 200ms with practical memory budgets.", time: "12 min", tag: "Embedded AI", grad: "from-purple-500 to-pink-600" },
  { title: "Swarm Algorithms Inspired by Starlings", excerpt: "Translating biological flocking into deployable multi-robot behaviors.", time: "10 min", tag: "Research", grad: "from-blue-500 to-indigo-600" },
  { title: "Why Sim-to-Real Still Hurts", excerpt: "Domain randomization, system identification, and the gap that won't close.", time: "15 min", tag: "AI/ML", grad: "from-emerald-500 to-cyan-600" },
  { title: "Building a $200 LiDAR Replacement", excerpt: "Stereo cameras, depth fusion, and the trade-offs nobody talks about.", time: "9 min", tag: "Hardware", grad: "from-orange-500 to-red-600" },
  { title: "The Future of CubeSat Power Systems", excerpt: "Hybrid harvesting strategies for the next generation of small satellites.", time: "11 min", tag: "Space", grad: "from-violet-600 to-fuchsia-500" },
];

function Articles() {
  return (
    <PageWrapper variant="fade">
      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-12">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <div className="font-mono text-xs uppercase tracking-widest text-[var(--neon-cyan)]">// research_log</div>
          <h1 className="mt-3 font-display text-5xl font-black md:text-7xl">
            Featured <span className="text-gradient">articles</span>
          </h1>
          <p className="mt-6 max-w-3xl text-lg text-muted-foreground">
            Field notes from the frontier of robotics, embedded AI, and machine intelligence.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((a, i) => (
            <motion.article
              key={a.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ y: -6 }}
              className="glass holo-border group relative cursor-pointer overflow-hidden rounded-3xl transition-shadow hover:shadow-[var(--shadow-glow)]"
              data-cursor-hover
            >
              <div className={`relative h-44 w-full bg-gradient-to-br ${a.grad} overflow-hidden`}>
                <div className="absolute inset-0 grid-bg opacity-25" />
                <div className="absolute inset-0 flex items-center justify-center font-display text-7xl font-black text-white/15">
                  {a.tag.charAt(0)}
                </div>
                <span className="glass absolute left-4 top-4 rounded-full px-3 py-1 text-[10px] font-mono uppercase tracking-wider text-white">
                  {a.tag}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-lg font-bold transition-colors group-hover:text-[var(--neon-cyan)]">
                  {a.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{a.excerpt}</p>
                <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock size={12} /> {a.time} read
                  </span>
                  <span className="inline-flex items-center gap-1 text-[var(--neon-cyan)] transition-all group-hover:gap-2">
                    Read <ArrowRight size={12} />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Resume CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass holo-border mt-24 flex flex-col items-center gap-6 rounded-3xl p-10 text-center md:flex-row md:justify-between md:text-left"
        >
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-[var(--neon-cyan)]">// curriculum_vitae.pdf</div>
            <h3 className="mt-2 font-display text-2xl font-bold md:text-3xl">Take the full dossier.</h3>
            <p className="mt-2 text-muted-foreground">Education, experience, publications, and project roster — one PDF.</p>
          </div>
          <a
            href="/resume.pdf"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[var(--neon-blue)] to-[var(--neon-purple)] px-8 py-3 text-sm font-semibold text-white shadow-[var(--shadow-neon)] transition-transform hover:scale-105"
          >
            Download Resume <ArrowRight size={16} />
          </a>
          <Link to="/contact" className="md:hidden text-sm text-[var(--neon-cyan)]">or get in touch →</Link>
        </motion.div>
      </section>
    </PageWrapper>
  );
}
