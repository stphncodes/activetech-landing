export const siteConfig = {
  name: "Active Technologies",
  url: (
    process.env.NEXT_PUBLIC_SITE_URL || "https://activetechconsult.com"
  ).replace(/\/$/, ""),
  description:
    "Active Technologies - Your gateway to highly skilled software engineers in Nigeria. We provide top-tier tech talent for development, design, product management, and project management. Hire the best engineers today.",
  keywords: [
    "software engineers Nigeria",
    "hire developers",
    "tech talent",
    "outsource project",
    "software development services",
    "product management",
    "design services",
  ],
  ogImage: "/Images/desktopHero.png",
  social: {
    facebook: "https://www.facebook.com/profile.php?id=100094334157149",
    twitter: "https://x.com/ActiveTechCo",
    linkedin: "https://linkedin.com/company/activetechnologies",
    instagram: "https://www.instagram.com/activetechconsult/",
  },
};
