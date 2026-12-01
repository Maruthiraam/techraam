import { useEffect, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { useIsMobile } from "@/hooks/use-mobile";

interface Props {
  variant?: "default" | "dense" | "sparse";
}

export function ParticleBackground({ variant = "default" }: Props) {
  const [ready, setReady] = useState(false);
  const isMobile = useIsMobile();

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => setReady(true));
  }, []);

  if (!ready) return null;

  const counts = { default: 60, dense: 110, sparse: 30 };

  return (
    <Particles
      id={`tsparticles-${variant}`}
      className="fixed inset-0 -z-10 pointer-events-none"
      options={{
        fullScreen: { enable: false },
        background: { color: { value: "transparent" } },
        fpsLimit: 60,
        interactivity: {
          events: {
            onHover: { enable: !isMobile, mode: "grab" },
            onClick: { enable: false, mode: "push" },
          },
          modes: {
            grab: { distance: 160, links: { opacity: 0.5 } },
          },
        },
        particles: {
          color: { value: ["#22d3ee", "#7c3aed", "#3b82f6"] },
          links: {
            color: "#22d3ee",
            distance: 140,
            enable: !isMobile,
            opacity: isMobile ? 0 : 0.18,
            width: 1,
          },
          move: {
            enable: true,
            speed: isMobile ? 0.35 : 0.7,
            direction: "none",
            outModes: { default: "bounce" },
          },
          number: { value: isMobile ? 16 : counts[variant], density: { enable: true } },
          opacity: { value: 0.5 },
          shape: { type: "circle" },
          size: { value: { min: 1, max: 2.5 } },
        },
        detectRetina: true,
      }}
    />
  );
}
