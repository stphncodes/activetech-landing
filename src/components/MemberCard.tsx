"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { MemberProps } from "../constants/member";
import MemberAvatar from "./MemberAvatar";

const MAX_SKILLS = 5;

export default function MemberCard({ member }: { member: MemberProps }) {
  const visibleSkills = member.skills.slice(0, MAX_SKILLS);
  const hiddenSkills = member.skills.length - visibleSkills.length;
  const profileHref = member.slug ? `/team/${member.slug}` : null;

  return (
    <motion.article
      className="group relative flex h-full w-full min-w-0 flex-col items-center overflow-hidden rounded-2xl border border-black/5 bg-grey px-5 pb-6 pt-8 text-center transition-colors duration-300 hover:border-primary/40 dark:border-white/10 dark:bg-secondary/10 dark:hover:border-secondary/40"
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
    >
      {/* Soft glow behind the photo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-primary/20 blur-3xl transition-opacity duration-300 group-hover:opacity-100 dark:bg-primary/30 opacity-60"
      />

      <MemberAvatar member={member} />

      {/* Not `relative`: the link's ::after must position against the card. */}
      <h4 className="mt-5 w-full text-balance break-words text-lg font-semibold">
        {profileHref ? (
          // The stretched ::after makes the whole card open the profile.
          <Link
            href={profileHref}
            className="after:absolute after:inset-0 after:z-10 after:content-[''] focus-visible:underline focus-visible:outline-hidden"
          >
            {member.name}
          </Link>
        ) : (
          member.name
        )}
      </h4>
      <p className="relative mt-1 text-sm font-medium text-primary dark:text-secondary">
        {member.role}
      </p>

      <ul
        className="relative mt-5 flex flex-wrap justify-center gap-1.5"
        aria-label={`${member.name}'s skills`}
      >
        {visibleSkills.map((skill) => (
          <li
            key={skill}
            className="rounded-full border border-black/10 bg-white px-2.5 py-1 text-xs font-medium text-gray-700 dark:border-white/10 dark:bg-white/5 dark:text-gray-200"
          >
            {skill}
          </li>
        ))}
        {hiddenSkills > 0 && (
          <li
            className="rounded-full border border-dashed border-black/20 px-2.5 py-1 text-xs font-medium text-gray-500 dark:border-white/20 dark:text-gray-400"
            title={member.skills.slice(MAX_SKILLS).join(", ")}
          >
            +{hiddenSkills}
          </li>
        )}
      </ul>

      {profileHref && (
        <p
          aria-hidden="true"
          className="relative mt-5 text-sm font-semibold text-primary dark:text-secondary"
        >
          View profile{" "}
          <span className="inline-block transition-transform group-hover:translate-x-1">
            &rarr;
          </span>
        </p>
      )}
    </motion.article>
  );
}
