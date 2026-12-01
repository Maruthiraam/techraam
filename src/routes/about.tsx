import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { PageWrapper } from "@/components/PageWrapper";
import { RoboticArm } from "@/components/RoboticArm";
import { GraduationCap, Rocket, Brain, Cpu, Radio, Orbit } from "lucide-react";
import baymax from "@/assets/baymax.png";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Hare Shri Raam — Curious Mind, Creative Design" },
      { name: "description", content: "Meet Hare Shri Raam, a Computer Science student and aspiring robotics engineer who loves turning bright ideas into working machines." },
    ],
  }),
  component: About,
});

const timeline = [
  { year: "2025–2026", title: "CanSat & Decentralised Swarm Robots", desc: "Building a CanSat satellite payload and decentralised multi-robot coordination systems." },
  { year: "2025", title: "Centralised Swarm Robotics", desc: "Developed centralised swarm coordination algorithms for multi-agent robotic systems." },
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
      { n: "C", v: 50, icon: ico("c/A8B9CC") },
      { n: "C++", v: 50, icon: ico("cplusplus/00599C") },
      { n: "Java", v: 45, icon: ico("openjdk/437291") },
      { n: "Python", v: 55, icon: ico("python/3776AB") },
      { n: "JavaScript", v: 45, icon: ico("javascript/F7DF1E") },
    ],
  },
  {
    cat: "Robotics & ML",
    items: [
      { n: "ROS / ROS2", v: 30, icon: ico("ros/22314E") },
      { n: "OpenCV", v: 30, icon: ico("opencv/5C3EE8") },
    ],
  },
  {
    cat: "Embedded",
    items: [
      { n: "Arduino", v: 40, icon: ico("arduino/00878F") },
      { n: "ESP32", v: 40, icon: ico("espressif/E7352C") },
    ],
  },
  {
    cat: "Web & Tools",
    items: [
      { n: "HTML", v: 40, icon: ico("html5/E34F26") },
      { n: "CSS", v: 40, icon: ico("css3/1572B6") },
      { n: "Tailwind CSS", v: 40, icon: ico("tailwindcss/06B6D4") },
      { n: "React", v: 40, icon: ico("react/61DAFB") },
      { n: "Git", v: 40, icon: ico("git/F05032") },
    ],
  },
];

function About() {
  return (
    <PageWrapper variant="slide">
      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-12">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_16rem] lg:gap-12">
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-[var(--neon-cyan)]">// who_am_i.exe</div>
              <h1 className="mt-3 font-display text-4xl font-black sm:text-5xl md:text-7xl">
                Curious Mind, <span className="text-gradient">Creative Design</span>
              </h1>
              <p className="mt-6 max-w-3xl text-lg text-muted-foreground">
                Hi, I'm Hare Shri Raam N, a B.Tech Computer Science student with a
                maker's heart and a builder's drive. I turn sparks of thought into
                code and shape curious ideas until they come alive.
              </p>
              <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
                From robots that sense to circuits that shine, I learn, test, and
                create one design at a time. My goal is to become a robotics
                engineer, building a future where imagination and invention combine.
              </p>
            </div>
            <motion.img
              src={baymax}
              alt="Baymax waving"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mx-auto h-64 w-full max-w-[220px] object-contain drop-shadow-[0_0_24px_var(--neon-cyan)] md:h-80"
            />
          </div>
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
          <div className="flex items-center gap-3">
            <RoboticArm side="left" />
            <h2 className="font-display text-3xl font-bold md:text-4xl">Trajectory</h2>
          </div>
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

        {/* EDUCATION */}
        <div className="mt-24">
          <div className="font-mono text-xs uppercase tracking-widest text-[var(--neon-cyan)]">// education</div>
          <div className="mt-3 flex items-center gap-3">
            <RoboticArm side="left" />
            <h2 className="font-display text-3xl font-bold md:text-4xl">Education</h2>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              { year: "2024 – 2028", title: "B.Tech — Computer Science", school: "GITAM", score: "CGPA: 8.0", desc: "Specializing in data structures, algorithms, robotics, and embedded systems." },
              { year: "Completed", title: "12th Standard", school: "Narayana", score: "75%", desc: "Higher secondary education with focus on Mathematics, Physics, and Computer Science." },
              { year: "Completed", title: "10th Standard", school: "Maruthi Vidyalaya · ICSE", score: "89.5%", desc: "Secondary education with distinction." },
            ].map((edu, i) => (
              <motion.div
                key={edu.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="glass holo-border rounded-2xl p-6"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--neon-blue)]/30 to-[var(--neon-purple)]/30 text-[var(--neon-cyan)]">
                    <GraduationCap size={24} />
                  </div>
                  <div className="inline-block rounded-full bg-gradient-to-r from-[var(--neon-cyan)]/20 to-[var(--neon-purple)]/20 px-3 py-1 text-xs font-mono font-bold text-[var(--neon-cyan)]">
                    {edu.score}
                  </div>
                </div>
                <div className="font-mono text-xs text-[var(--neon-cyan)]">{edu.year}</div>
                <div className="mt-1 font-display text-lg font-bold">{edu.title}</div>
                {edu.school && <div className="mt-0.5 text-xs font-mono text-muted-foreground">{edu.school}</div>}
                <p className="mt-2 text-sm text-muted-foreground">{edu.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* SKILLS */}
        <div className="mt-24">
          <div className="font-mono text-xs uppercase tracking-widest text-[var(--neon-cyan)]">// skill_matrix</div>
          <div className="mt-3 flex items-center gap-3">
            <RoboticArm side="left" />
            <h2 className="font-display text-3xl font-bold md:text-4xl">Technical arsenal</h2>
          </div>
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
          <div className="flex items-center gap-3">
            <RoboticArm side="left" />
            <h2 className="font-display text-3xl font-bold md:text-4xl">Coding profiles</h2>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {[
              { name: "GitHub", handle: "@Maruthiraam", href: "https://github.com/Maruthiraam", rating: "12 contributions · 6 repos", logo: "https://cdn.simpleicons.org/github/white" },
              { name: "LeetCode", handle: "@hareshriraam", href: "https://leetcode.com/u/hareshriraam/", rating: "Rating: 1342", logo: "https://cdn.simpleicons.org/leetcode/FFA116" },
              { name: "Codeforces", handle: "@Hare_raam", href: "https://codeforces.com/profile/Hare_raam", rating: "Newbie · 650", logo: "https://cdn.simpleicons.org/codeforces/1F8ACB" },
              { name: "CodeChef", handle: "@maruthi_raam", href: "https://www.codechef.com/users/maruthi_raam", rating: "1★ · 829", logo: "https://cdn.simpleicons.org/codechef/5B4638" },
              { name: "GeeksforGeeks", handle: "@hareshriraam", href: "https://www.geeksforgeeks.org/user/hareshriraam/", rating: "GFG Profile", logo: "https://cdn.simpleicons.org/geeksforgeeks/2F8D46" },
            ].map((p, i) => (
              <motion.a
                key={p.name}
                href={p.href}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -6, scale: 1.03 }}
                className="glass group block rounded-2xl p-5 text-center transition-all hover:shadow-[0_0_30px_var(--neon-purple)]"
              >
                <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 transition-all group-hover:bg-white/20">
                  <img src={p.logo} alt={p.name} loading="lazy" className="h-6 w-6 object-contain drop-shadow-[0_0_8px_var(--neon-cyan)]" />
                </div>
                <div className="font-display text-sm font-bold">{p.name}</div>
                <div className="mt-1 text-[10px] font-mono text-muted-foreground">{p.handle}</div>
                {p.rating && (
                  <div className="mt-1.5 inline-block rounded-full bg-gradient-to-r from-[var(--neon-cyan)]/20 to-[var(--neon-purple)]/20 px-2.5 py-0.5 text-[10px] font-mono font-bold text-[var(--neon-cyan)]">
                    {p.rating}
                  </div>
                )}
              </motion.a>
            ))}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
