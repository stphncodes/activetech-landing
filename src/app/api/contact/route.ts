import { NextResponse } from "next/server";
import { z } from "zod";
import { contactFormSchema } from "../../../constants/validators/Contact.validator";
import { readFormBody, sendFormEmail, singleLine } from "../../../lib/mailer";

export async function POST(request: Request) {
  const form = await readFormBody(request);
  if (!form) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  // Bots that fill the honeypot get a fake success.
  if (form.spam) return NextResponse.json({ ok: true });

  const parsed = contactFormSchema.safeParse(form.body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please check the form and try again.",
        fieldErrors: z.flattenError(parsed.error).fieldErrors,
      },
      { status: 400 }
    );
  }

  const { name, email, telephoneNumber, subject, message } = parsed.data;

  const result = await sendFormEmail({
    to: process.env.CONTACT_TO_EMAIL,
    replyTo: email,
    subject: `Contact form: ${subject}`,
    lines: [
      `Name: ${singleLine(name)}`,
      `Email: ${email}`,
      `Phone: ${singleLine(telephoneNumber)}`,
      "",
      message,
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
