import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { Send, Mail, MapPin, Github, Linkedin, Instagram } from "lucide-react";
import { PageWrapper } from "@/components/PageWrapper";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Hare Shri Raam" },
      { name: "description", content: "Get in touch to collaborate on robotics, AI, and embedded systems projects." },
    ],
  }),
  component: Contact,
});

function Field({ label, type = "text", value, onChange, textarea, name }: {
  label: string; type?: string; value: string; onChange: (v: string) => void; textarea?: boolean; name: string;
}) {
  const [focus, setFocus] = useState(false);
  const has = value.length > 0;
  return (
    <div className="relative">
      <motion.label
        animate={{
          top: focus || has ? 4 : 18,
          fontSize: focus || has ? "10px" : "14px",
          color: focus ? "var(--neon-cyan)" : "var(--color-muted-foreground)",
        }}
        className="pointer-events-none absolute left-4 font-mono uppercase tracking-wider"
      >
        {label}
      </motion.label>
      {textarea ? (
        <textarea
          name={name}
          rows={5}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 pb-3 pt-6 text-sm outline-none transition-all focus:border-[var(--neon-cyan)]/60 focus:shadow-[0_0_20px_var(--neon-cyan)/20] focus:bg-white/10"
        />
      ) : (
        <input
          name={name}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 pb-2 pt-6 text-sm outline-none transition-all focus:border-[var(--neon-cyan)]/60 focus:shadow-[0_0_20px_rgba(34,211,238,0.2)] focus:bg-white/10"
        />
      )}
    </div>
  );
}

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [sending, setSending] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !msg) {
      toast.error("All fields are required");
      return;
    }
    setSending(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSending(false);
    toast.success("Transmission sent. I'll respond shortly.");
    setName(""); setEmail(""); setMsg("");
  };

  return (
    <PageWrapper variant="slide">
      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-12">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <div className="font-mono text-xs uppercase tracking-widest text-[var(--neon-cyan)]">// open_channel</div>
          <h1 className="mt-3 font-display text-5xl font-black md:text-7xl">
            Let's build the <span className="text-gradient">future</span> together.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Got a robot to teach, a model to deploy, or a hardware idea that needs life?
            Send a signal — I respond fast.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-8 lg:grid-cols-5">
          <motion.form
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            onSubmit={submit}
            className="glass holo-border space-y-5 rounded-3xl p-8 lg:col-span-3"
          >
            <Field label="Name" name="name" value={name} onChange={setName} />
            <Field label="Email" name="email" type="email" value={email} onChange={setEmail} />
            <Field label="Message" name="message" value={msg} onChange={setMsg} textarea />

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={sending}
              className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[var(--neon-blue)] to-[var(--neon-purple)] px-8 py-3.5 text-sm font-semibold text-white shadow-[var(--shadow-neon)] disabled:opacity-60"
            >
              {sending ? (
                <>
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white"
                  />
                  Transmitting...
                </>
              ) : (
                <>
                  <Send size={16} className="transition-transform group-hover:translate-x-1" />
                  Send Transmission
                </>
              )}
            </motion.button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-4 lg:col-span-2"
          >
            <div className="glass holo-border rounded-2xl p-6">
              <div className="flex items-center gap-3">
                <Mail className="text-[var(--neon-cyan)]" size={20} />
                <div>
                  <div className="text-xs font-mono uppercase text-muted-foreground">Email</div>
                  <div className="font-medium">hnarayan@student.gitam.edu</div>
                </div>
              </div>
            </div>
            <div className="glass holo-border rounded-2xl p-6">
              <div className="flex items-center gap-3">
                <MapPin className="text-[var(--neon-purple)]" size={20} />
                <div>
                  <div className="text-xs font-mono uppercase text-muted-foreground">Location</div>
                  <div className="font-medium">Bengaluru, India · Remote</div>
                </div>
              </div>
            </div>
            <div className="glass holo-border rounded-2xl p-6">
              <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Find me</div>
              <div className="mt-4 flex gap-3">
                {[
                  { i: Github, h: "https://github.com/Maruthiraam" },
                  { i: Linkedin, h: "https://www.linkedin.com/in/hare-shri-raam-n" },
                  { i: Instagram, h: "https://www.instagram.com/monki_rip" },
                ].map((s, i) => (
                  <motion.a
                    key={i}
                    href={s.h}
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ y: -4, scale: 1.1 }}
                    className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--neon-blue)]/20 to-[var(--neon-purple)]/20 text-[var(--neon-cyan)] hover:shadow-[0_0_20px_var(--neon-cyan)]"
                  >
                    <s.i size={18} />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </PageWrapper>
  );
}
