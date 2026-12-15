import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  experimental: {
    // Hostinger's build sandbox blocks the loopback sockets Turbopack's
    // default child-process workers use, which fails the PostCSS (Tailwind)
    // step. Worker threads need no sockets. On Node 24.13.1+ Next.js falls
    // back to child processes, so keep Hostinger's Node.js version at 20 or 22.
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
  async redirects() {
    // Profiles live at /team/<slug>; the full list is the members page.
    return [{ source: "/team", destination: "/members", permanent: false }];
  },
};

export default nextConfig;
