import type { Metadata } from "next";

import ContactForm from "../../components/forms/Contact";
import { pageMetadata } from "../../lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us - Active Technologies",
  description:
    "Get in touch with Active Technologies. Fill out our contact form and our team will get back to you promptly. We're here to help you turn your ideas into reality.",
  path: "/contact",
  keywords: [
    "contact Active Technologies",
    "get in touch",
    "contact form",
    "Nigeria tech services",
  ],
});

export default function ContactPage() {
  return (
    <div className="py-12 md:py-20 general-padding">
      <div className="flex max-laptop:flex-col items-center max-laptop:space-y-6 gap-6 lg:gap-10 xl:gap-14">
        <div className="max-w-[35rem] max-laptop:mx-auto max-laptop:text-center">
          <h1 className="text-2xl lgMobile:text-3xl xxmd:text-4xl font-bold mb-3">
            Get in Touch with Us
          </h1>
          <div className="my-3 lgMobile:my-6 max-xxmd:text-sm">
            Have a question or need more information? Fill out the form below,
            and our team will get back to you promptly. We&apos;re here to help
            you turn your ideas into reality with expert support and
            cutting-edge technology.
          </div>
        </div>

        <div className="flex-1 w-full max-w-full min-w-0 overflow-hidden">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
