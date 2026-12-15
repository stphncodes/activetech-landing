import type { Metadata } from "next";

import MemberCard from "../../components/MemberCard";
import { membersList } from "../../constants/member";
import { pageMetadata } from "../../lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Our Team - Active Technologies",
  description:
    "Meet the software engineers, designers, and project managers behind Active Technologies.",
  path: "/members",
});

export default function MembersPage() {
  return (
    <div className="general-padding py-12 md:py-16">
      <div className="mx-auto max-w-[40rem] text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary dark:text-secondary">
          Exceptional Talents, Exceptional Results
        </p>
        <h1 className="text-2xl font-bold xxmd:text-4xl">Team Members</h1>
        <p className="mt-4 max-xxmd:text-sm opacity-80">
          The software engineers, designers, and project managers behind Active
          Technologies.
        </p>
      </div>
      <div className="mx-auto mt-10 grid max-w-[80rem] grid-cols-1 gap-4 mobile:grid-cols-2 md:grid-cols-3 laptop:gap-6 desktop:grid-cols-4">
        {membersList.map((member, idx) => {
          return <MemberCard member={member} key={idx} />;
        })}
      </div>
    </div>
  );
}
