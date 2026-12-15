import { Resend } from "resend";

interface FormEmail {
  /** Recipient(s); several addresses can be separated with commas. */
  to: string | undefined;
  subject: string;
  /** The visitor's address, so replying goes straight to them. */
  replyTo: string;
  /** Plain-text body, one entry per line. */
  lines: string[];
}

type SendResult = { ok: true } | { ok: false; status: number; error: string };

/** Collapse line breaks so user input cannot inject extra email headers. */
export const singleLine = (value: string) =>
  value.replace(/[\r\n]+/g, " ").trim();

/** Sends a website form submission through Resend. Server-side only. */
export async function sendFormEmail({
  to,
  subject,
  replyTo,
  lines,
}: FormEmail): Promise<SendResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !from || !to) {
    console.error(
      "Form email is not configured: set RESEND_API_KEY and CONTACT_FROM_EMAIL (and a recipient)."
    );
    return {
      ok: false,
      status: 500,
      error:
        "This form is not configured yet. Please reach us by email or phone.",
    };
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from,
    to: to.split(",").map((address) => address.trim()),
    replyTo,
    subject: singleLine(subject),
    text: lines.join("\n"),
  });

  if (error) {
    console.error("Resend error:", error);
    return {
      ok: false,
      status: 502,
      error: "We could not send your message. Please try again later.",
    };
  }

  return { ok: true };
}

/**
 * Reads a JSON form body. `spam` is true when the hidden honeypot field
 * ("company") was filled in, which only bots do.
 */
export async function readFormBody(
  request: Request
): Promise<{ body: unknown; spam: boolean } | null> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return null;
  }
  const spam =
    typeof body === "object" &&
    body !== null &&
    "company" in body &&
    Boolean(body.company);
  return { body, spam };
}
