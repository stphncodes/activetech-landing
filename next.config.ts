import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    // Profiles live at /team/<slug>; the full list is the members page.
    return [{ source: "/team", destination: "/members", permanent: false }];
  },
};

export default nextConfig;
