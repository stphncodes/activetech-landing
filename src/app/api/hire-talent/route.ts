import { NextResponse } from "next/server";
import { z } from "zod";
import { hireTalentFormSchema } from "../../../constants/validators/HireTalent.validator";
import { readFormBody, sendFormEmail, singleLine } from "../../../lib/mailer";

/** Hiring requests go to operations unless HIRE_TALENT_TO_EMAIL overrides it. */
const DEFAULT_RECIPIENT = "operations@activetechconsult.com";

export async function POST(request: Request) {
  const form = await readFormBody(request);
  if (!form) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  // Bots that fill the honeypot get a fake success.
  if (form.spam) return NextResponse.json({ ok: true });

  const parsed = hireTalentFormSchema.safeParse(form.body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please check the form and try again.",
        fieldErrors: z.flattenError(parsed.error).fieldErrors,
      },
      { status: 400 }
    );
  }

  const { name, email, telephoneNumber, companyName, jobDescription } =
    parsed.data;

  const result = await sendFormEmail({
    to: process.env.HIRE_TALENT_TO_EMAIL || DEFAULT_RECIPIENT,
    replyTo: email,
    subject: `Hire a talent request: ${companyName}`,
    lines: [
      `Name: ${singleLine(name)}`,
      `Company: ${singleLine(companyName)}`,
      `Email: ${email}`,
      `Phone: ${singleLine(telephoneNumber)}`,
      "",
      "What they need:",
      jobDescription,
    ],
  });

  if (!result.ok) {
    return NextResponse.json(
      { error: result.error },
      { status: result.status }
    );
  }
  return NextResponse.json({ ok: true });
}
