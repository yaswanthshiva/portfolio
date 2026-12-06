import { contact } from "@/data/portfolio";
import { contactSchema, type ContactInput } from "./contact.schema";

/** Formspree is a public form endpoint, not a private API credential. */
export async function submitContact(data: ContactInput): Promise<{ ok: true }> {
  const values = contactSchema.parse(data);
  if (values.website !== "") throw new Error("Invalid submission");

  const response = await fetch(contact.submissionUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      name: values.name,
      email: values.email,
      subject: values.subject,
      message: values.message,
    }),
  });
  const result: unknown = await response.json();
  if (
    !response.ok ||
    typeof result !== "object" ||
    result === null ||
    !("ok" in result) ||
    result.ok !== true
  ) {
    throw new Error("Formspree did not accept the message");
  }
  return { ok: true };
}
