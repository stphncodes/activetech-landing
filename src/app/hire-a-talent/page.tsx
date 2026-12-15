import type { Metadata } from "next";

import HireTalentForm from "../../components/forms/HireTalent";
import { hiringMadeEasy } from "../../constants/homepage";
import { pageMetadata } from "../../lib/metadata";

const operationsEmail = "operations@activetechconsult.com";

export const metadata: Metadata = pageMetadata({
  title: "Hire Expert Software Engineers - Active Technologies",
  description:
    "Get in touch with Active Technologies to hire expert software engineers, developers, designers, and project managers. Fill out our form and our team will help you find the perfect talent for your project.",
  path: "/hire-a-talent",
  keywords: [
    "hire software engineers",
    "hire developers",
    "hiring tech talent",
    "software engineer for hire",
    "Nigeria tech services",
  ],
});

export default function HireATalentPage() {
  return (
    <div className="general-padding py-10 md:py-16">
      {/* On small screens the order is intro, form, steps, so the form is
          not buried; on laptop the form sits beside both. */}
      <div className="mx-auto grid max-w-[76rem] items-start gap-10 laptop:grid-cols-2 laptop:gap-x-14">
        {/* Intro */}
        <div className="w-full max-laptop:mx-auto max-laptop:max-w-[40rem] laptop:col-start-1">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary dark:text-secondary">
            Hire a talent
          </p>
          <h1 className="mt-3 text-3xl font-bold leading-tight lgMobile:text-4xl desktop:text-5xl desktop:leading-tight">
            Hire Expert <span className="text-primary">Software Engineers</span>
          </h1>
          <p className="mt-5 leading-relaxed opacity-80 max-xxmd:text-sm">
            Have a project in mind or need more information? Fill out the form,
            and our team will get back to you promptly. We&apos;re here to help
            you turn your ideas into reality with expert support and
            cutting-edge technology.
          </p>
        </div>

        {/* How it works */}
        <div className="w-full max-laptop:order-last max-laptop:mx-auto max-laptop:max-w-[40rem] laptop:col-start-1">
          <h2 className="text-sm font-semibold uppercase tracking-wider opacity-60">
            Hiring made easy
          </h2>
          <ol className="mt-5">
            {hiringMadeEasy.map((step, idx) => (
              <li key={step.title} className="relative flex gap-4 pb-7 last:pb-0">
                {/* Line joining the step numbers */}
                {idx < hiringMadeEasy.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute left-[1.125rem] top-9 h-[calc(100%-2.25rem)] w-px bg-black/10 dark:bg-white/15"
                  />
                )}
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-primary to-secondary text-sm font-bold text-white"
                >
                  {idx + 1}
                </span>
                <div className="pt-1">
                  <h3 className="font-semibold">{step.title}</h3>
                  <p className="mt-1 text-sm opacity-70">{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>

          <p className="mt-10 text-sm opacity-80">
            Prefer email? Write to{" "}
            <a
              href={`mailto:${operationsEmail}`}
              className="font-semibold text-primary underline underline-offset-4 dark:text-secondary"
            >
              {operationsEmail}
            </a>
          </p>
        </div>

        {/* Form card */}
        <div className="relative w-full overflow-hidden rounded-3xl border border-black/5 bg-grey p-6 dark:border-white/10 dark:bg-secondary/10 max-laptop:mx-auto max-laptop:max-w-[40rem] md:p-10 laptop:col-start-2 laptop:row-span-2 laptop:row-start-1">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-primary/15 blur-3xl dark:bg-primary/25"
          />
          <div className="relative">
            <h2 className="text-xl font-bold md:text-2xl">
              Tell us what you need
            </h2>
            <p className="mb-8 mt-2 text-sm opacity-70">
              Share a few details and we&apos;ll match you with the right
              people.
            </p>
            <HireTalentForm />
          </div>
        </div>
      </div>
    </div>
  );
}
