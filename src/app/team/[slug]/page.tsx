import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiCheck, FiMail } from "react-icons/fi";

import MemberAvatar from "../../../components/MemberAvatar";
import { siteConfig } from "../../../config/site";
import { getMemberBySlug, profiledMembers } from "../../../constants/member";
import { pageMetadata } from "../../../lib/metadata";

type Props = { params: Promise<{ slug: string }> };

const panel =
  "rounded-2xl border border-black/5 bg-grey p-6 dark:border-white/10 dark:bg-secondary/10 md:p-8";
const panelHeading = "text-sm font-semibold uppercase tracking-wider opacity-60";

// Only members with a slug have a profile; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return profiledMembers.map((member) => ({ slug: member.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const member = getMemberBySlug(slug);
  if (!member) return {};

  return pageMetadata({
    title: `${member.name} - ${member.role} | Active Technologies`,
    description: `${member.name}, ${member.role} at Active Technologies. ${
      member.tagline ?? `Skills: ${member.skills.join(", ")}.`
    }`,
    path: `/team/${member.slug}`,
  });
}

export default async function TeamMemberPage({ params }: Props) {
  const { slug } = await params;
  const member = getMemberBySlug(slug);
  if (!member) notFound();

  const firstName = member.name.split(" ")[0];
  const bio = member.bio?.length
    ? member.bio
    : [`${member.name} is ${member.role} at Active Technologies.`];
  const focusAreas = member.focusAreas ?? [];
  const activities = member.activities ?? [];
  const otherProfiles = profiledMembers.filter(
    (other) => other.slug !== member.slug
  );

  const links = [
    member.linkedin && {
      label: "LinkedIn",
      href: `https://${member.linkedin.replace(/^https?:\/\//, "")}`,
    },
    member.github && {
      label: "GitHub",
      href: `https://github.com/${member.github}`,
    },
  ].filter((link): link is { label: string; href: string } => Boolean(link));

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: member.name,
    jobTitle: member.role,
    ...(member.email ? { email: member.email } : {}),
    description: member.tagline ?? bio[0],
    ...(member.imageUrl
      ? { image: `${siteConfig.url}/Images/members/${member.imageUrl}` }
      : {}),
    url: `${siteConfig.url}/team/${member.slug}`,
    knowsAbout: member.skills,
    worksFor: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    ...(links.length ? { sameAs: links.map((link) => link.href) } : {}),
  };

  return (
    <div className="general-padding py-10 md:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personSchema).replace(/</g, "\\u003c"),
        }}
      />

      <div className="mx-auto max-w-[60rem]">
        <Link
          href="/members"
          className="inline-flex items-center gap-2 text-sm font-medium opacity-70 transition-opacity hover:opacity-100"
        >
          <span aria-hidden="true">&larr;</span> All team members
        </Link>

        <article className="relative mt-6 overflow-hidden rounded-3xl border border-black/5 bg-grey px-6 py-10 dark:border-white/10 dark:bg-secondary/10 md:px-12 md:py-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-20 -top-24 h-72 w-72 rounded-full bg-primary/20 blur-3xl dark:bg-primary/30"
          />

          <div className="relative flex flex-col items-center gap-8 text-center md:flex-row md:items-start md:gap-12 md:text-left">
            <div className="shrink-0">
              <MemberAvatar member={member} size="lg" />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary dark:text-secondary">
                Active Technologies team
              </p>
              <h1 className="mt-3 text-3xl font-bold xxmd:text-4xl md:text-5xl">
                {member.name}
              </h1>
              <p className="mt-2 text-lg font-medium text-primary dark:text-secondary">
                {member.role}
              </p>

              <p className="mt-5 max-w-[36rem] leading-relaxed opacity-90 max-md:mx-auto max-xxmd:text-sm">
                {member.tagline ?? bio[0]}
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-4 md:justify-start">
                <Link
                  href="/hire-a-talent"
                  className="inline-flex h-11 items-center rounded-sm bg-primary px-6 text-sm font-bold text-white transition-transform hover:scale-105 hover:bg-primary/90"
                >
                  Work with our team
                </Link>
                {member.email && (
                  <a
                    href={`mailto:${member.email}`}
                    className="inline-flex h-11 items-center gap-2 rounded-sm border border-black/15 px-5 text-sm font-semibold transition-colors hover:border-primary hover:text-primary dark:border-gray-500 dark:hover:border-secondary dark:hover:text-secondary"
                  >
                    <FiMail aria-hidden="true" className="text-base" />
                    {member.email}
                  </a>
                )}
                {links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold underline underline-offset-4 hover:text-primary dark:hover:text-secondary"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </article>

        <div className="mt-6 grid grid-cols-1 gap-6 laptop:grid-cols-5">
          <section
            aria-labelledby="about-heading"
            className={`${panel} laptop:col-span-3`}
          >
            <h2 id="about-heading" className={panelHeading}>
              About {firstName}
            </h2>
            <div className="mt-4 space-y-4 leading-relaxed opacity-90 max-xxmd:text-sm">
              {bio.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </section>

          <section
            aria-labelledby="expertise-heading"
            className={`${panel} laptop:col-span-2`}
          >
            <h2 id="expertise-heading" className={panelHeading}>
              Expertise
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {member.skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-black/10 bg-white px-3.5 py-1.5 text-sm font-medium text-gray-700 dark:border-white/10 dark:bg-white/5 dark:text-gray-200"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {focusAreas.length > 0 && (
          <section aria-labelledby="focus-heading" className="mt-12">
            <h2 id="focus-heading" className="section-heading">
              What {firstName} does
            </h2>
            <ol className="mt-6 grid grid-cols-1 gap-4 mobile:grid-cols-2">
              {focusAreas.map((area, idx) => (
                <li key={area.title} className={panel}>
                  <span
                    aria-hidden="true"
                    className="text-sm font-bold tracking-widest text-primary dark:text-secondary"
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="card-heading mt-2">{area.title}</h3>
                  <p className="mt-2 leading-relaxed opacity-80 max-xxmd:text-sm">
                    {area.description}
                  </p>
                </li>
              ))}
            </ol>
          </section>
        )}

        {activities.length > 0 && (
          <section aria-labelledby="activities-heading" className="mt-12">
            <h2 id="activities-heading" className="section-heading">
              Activities
            </h2>
            <p className="opacity-80 max-xxmd:text-sm">
              What a typical week at Active Technologies involves for{" "}
              {firstName}.
            </p>
            <ul className={`${panel} mt-6 divide-y divide-black/5 !py-2 dark:divide-white/10`}>
              {activities.map((activity) => (
                <li key={activity} className="flex items-start gap-4 py-4">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary dark:bg-secondary/15 dark:text-secondary"
                  >
                    <FiCheck className="text-sm" />
                  </span>
                  <span className="max-xxmd:text-sm">{activity}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {otherProfiles.length > 0 && (
          <section aria-labelledby="more-heading" className="mt-12">
            <h2 id="more-heading" className="section-heading">
              More from the team
            </h2>
            <ul className="mt-6 grid grid-cols-1 gap-4 xmd:grid-cols-2">
              {otherProfiles.map((other) => (
                <li key={other.slug}>
                  <Link
                    href={`/team/${other.slug}`}
                    className={`${panel} group flex items-center gap-4 !p-4 transition-colors hover:border-primary/40 dark:hover:border-secondary/40`}
                  >
                    <MemberAvatar member={other} size="sm" />
                    <span className="min-w-0 flex-1">
                      <span className="block break-words font-semibold">
                        {other.name}
                      </span>
                      <span className="block break-words text-sm text-primary dark:text-secondary">
                        {other.role}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-1"
                    >
                      &rarr;
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}
