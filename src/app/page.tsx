import type { Metadata } from "next";

import AgileProcessSection from "../components/homepage/AgileProcess";
import ElevateProjects from "../components/homepage/ElevateYourProjects";
import ExploreSection from "../components/homepage/Explore";
import HeroSection from "../components/homepage/Hero";
import HiringMadeEasySection from "../components/homepage/HiringMadeEasy";
import MeetOurTeamSection from "../components/homepage/MeetOurTeam";
import Testimonials from "../components/homepage/Testimonials";
import WhyChooseSection from "../components/homepage/WhyChoose";
import YouTubeVideoSection from "../components/homepage/YouTubeVideo";
import ScrollToTopButton from "../components/ScrollToTopButton";
import { siteConfig } from "../config/site";
import { pageMetadata } from "../lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Active Technologies - Hire Expert Software Engineers Globally",
  description:
    "Turn your idea into a thriving business with Active Technologies. We provide highly skilled software engineers, developers, designers, and project managers in Nigeria. Expert tech talent for all your development needs.",
  path: "/",
});

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  url: siteConfig.url,
  description:
    "Expert software engineers and tech talent in Nigeria providing development, design, and project management services",
  logo: `${siteConfig.url}/Images/darkLogo.png`,
  sameAs: Object.values(siteConfig.social),
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+2348143795632",
    email: "info@activetechnologies.com",
    contactType: "Customer Service",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "No. 90A, Nelson Mandela Street, Asokoro",
    addressLocality: "Abuja",
    addressCountry: "NG",
  },
};

export default function Homepage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c"),
        }}
      />
      <HeroSection />
      <ExploreSection />
      <YouTubeVideoSection
        videoUrl="https://youtu.be/XVDXlmtoEAk?si=lS_G5Cfy2whomHnU"
        title="Watch Our Story"
        description="Discover how we help businesses transform their ideas into thriving enterprises."
      />
      <WhyChooseSection />
      <HiringMadeEasySection />
      <MeetOurTeamSection />
      <AgileProcessSection />
      <Testimonials />
      <ElevateProjects />
      <ScrollToTopButton />
    </>
  );
}
