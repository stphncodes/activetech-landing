import type { MetadataRoute } from "next";
import { siteConfig } from "../config/site";
import { profiledMembers } from "../constants/member";

const routes = [
  { path: "/", priority: 1 },
  { path: "/hire-a-talent", priority: 0.9 },
  { path: "/outsource-project", priority: 0.8 },
  { path: "/members", priority: 0.6 },
  { path: "/contact", priority: 0.6 },
  ...profiledMembers.map((member) => ({
    path: `/team/${member.slug}`,
    priority: 0.5,
  })),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, priority }) => ({
    url: `${siteConfig.url}${path}`,
    changeFrequency: "monthly",
    priority,
  }));
}
