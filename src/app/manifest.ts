import type { MetadataRoute } from "next";
import { siteConfig } from "../config/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: "Active Tech",
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#050419",
    theme_color: "#050419",
    icons: [{ src: "/icon.png", type: "image/png", sizes: "any" }],
  };
}
