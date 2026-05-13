import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { GradientBlobs } from "@/components/GradientBlobs";
import { ParticleBackground } from "@/components/ParticleBackground";
import { CustomCursor } from "@/components/CustomCursor";
import { LoadingScreen } from "@/components/LoadingScreen";
import { Toaster } from "@/components/ui/sonner";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-7xl font-bold text-gradient">404</h1>
        <h2 className="mt-4 text-xl font-semibold">Signal lost</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          This coordinate doesn't exist in the network.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[var(--neon-blue)] to-[var(--neon-purple)] px-6 py-2 text-sm font-medium text-white shadow-[var(--shadow-neon)]"
          >
            Return home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold">System failure</h1>
        <p className="mt-2 text-sm text-muted-foreground">{error.message}</p>
        <button
          onClick={() => { router.invalidate(); reset(); }}
          className="mt-6 rounded-full bg-gradient-to-r from-[var(--neon-blue)] to-[var(--neon-purple)] px-6 py-2 text-sm font-medium text-white"
        >
          Try again
        </button>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Hare Shri Raam — Robotics, AI & Embedded Systems Enthusiast" },
      { name: "description", content: "Portfolio of Hare Shri Raam — Robotics Enthusiast, ROS2 Enthusiast, and AI & Embedded Systems Enthusiast building intelligent robotic systems." },
      { name: "author", content: "Hare Shri Raam" },
      { property: "og:title", content: "Hare Shri Raam — Robotics, AI & Embedded Systems Enthusiast" },
      { property: "og:description", content: "Portfolio of Hare Shri Raam — Robotics Enthusiast, ROS2 Enthusiast, and AI & Embedded Systems Enthusiast building intelligent robotic systems." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Hare Shri Raam — Robotics, AI & Embedded Systems Enthusiast" },
      { name: "twitter:description", content: "Portfolio of Hare Shri Raam — Robotics Enthusiast, ROS2 Enthusiast, and AI & Embedded Systems Enthusiast building intelligent robotic systems." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/7cf07aab-6157-4f4a-9116-d45f1cc06be2/id-preview-9f8b3a1e--1e24d3da-7e13-4ebc-ad06-cb6df6cdc710.lovable.app-1778569776358.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/7cf07aab-6157-4f4a-9116-d45f1cc06be2/id-preview-9f8b3a1e--1e24d3da-7e13-4ebc-ad06-cb6df6cdc710.lovable.app-1778569776358.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/jpeg", href: "/favicon.jpeg" },
      { rel: "apple-touch-icon", href: "/favicon.jpeg" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700;900&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;600&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <LoadingScreen />
      <GradientBlobs />
      <ParticleBackground />
      <CustomCursor />
      <Navbar />
      <Outlet />
      <Footer />
      <Toaster />
    </QueryClientProvider>
  );
}
