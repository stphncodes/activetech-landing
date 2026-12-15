"use client";

import Link from "next/link";
import Button from "../formComponents/Button";
import MemberCard from "../MemberCard";
import { membersList } from "../../constants/member";
import { FadeInUp, StaggerContainer, StaggerItem } from "../AnimationWrapper";

export default function MeetOurTeamSection() {
  return (
    <div id="team-section" className="general-padding py-12 md:py-20">
      <FadeInUp className="mx-auto max-w-[40rem] text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary dark:text-secondary">
          Exceptional Talents, Exceptional Results
        </p>
        <h3 className="section-heading">Meet Our Team</h3>
        <p className="mt-4 max-xxmd:text-sm opacity-80">
          Get to know the faces behind our success. Our diverse team of software
          engineers, designers, and project managers is committed to delivering
          excellence.
        </p>
      </FadeInUp>

      <div className="mx-auto mt-10 w-full max-w-[70rem] md:mt-14">
        <StaggerContainer className="grid grid-cols-1 gap-4 mobile:grid-cols-2 md:grid-cols-3 laptop:gap-6">
          {membersList.slice(0, 6).map((member, idx) => {
            return (
              <StaggerItem key={idx} className="min-w-0">
                <MemberCard member={member} />
              </StaggerItem>
            );
          })}
        </StaggerContainer>
        <FadeInUp delay={0.3} className="mt-10 flex justify-center">
          <Link href={"/members"}>
            <Button
              variant="outline"
              type="button"
              className="group !px-6 h-11 font-bold transition-transform hover:scale-105"
            >
              Meet the whole team
              <span
                aria-hidden="true"
                className="ml-2 inline-block transition-transform group-hover:translate-x-1"
              >
                &rarr;
              </span>
            </Button>
          </Link>
        </FadeInUp>
      </div>
    </div>
  );
}
