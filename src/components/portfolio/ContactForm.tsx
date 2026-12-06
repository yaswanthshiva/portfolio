import { useMutation } from "@tanstack/react-query";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { profile } from "@/data/portfolio";
import { submitContact } from "@/lib/contact.submit";
import { contactSchema } from "@/lib/contact.schema";

const empty = { name: "", email: "", subject: "", message: "", website: "" };
type Field = "name" | "email" | "subject" | "message";

export function ContactForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [sent, setSent] = useState(false);
  const [failed, setFailed] = useState(false);

  const mutation = useMutation({
    mutationFn: submitContact,
    onSuccess: (result) => {
      if (result.ok) {
        setSent(true);
        setFailed(false);
        setValues(empty);
        toast.success("Message sent. Thank you for reaching out!");
      } else {
        setFailed(true);
      }
    },
    onError: () => setFailed(true),
  });

  const update = (field: keyof typeof empty, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setSent(false);
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const next: Partial<Record<Field, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (
          (key === "name" || key === "email" || key === "subject" || key === "message") &&
          !next[key]
        ) {
          next[key] = issue.message;
        }
      }
      setErrors(next);
      return;
    }
    setErrors({});
    setFailed(false);
    mutation.mutate(parsed.data);
  };

  const fieldClass = "mt-2 border-input bg-secondary/40 text-foreground";

  return (
    <form onSubmit={onSubmit} noValidate className="glass rounded-3xl p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="contact-name">Name</Label>
          <Input
            id="contact-name"
            name="name"
            autoComplete="name"
            maxLength={100}
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className={fieldClass}
          />
          {errors.name ? (
            <p id="contact-name-error" className="mt-1.5 text-sm text-destructive">
              {errors.name}
            </p>
          ) : null}
        </div>
        <div>
          <Label htmlFor="contact-email">Email</Label>
          <Input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={255}
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className={fieldClass}
          />
          {errors.email ? (
            <p id="contact-email-error" className="mt-1.5 text-sm text-destructive">
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-5">
        <Label htmlFor="contact-subject">Subject</Label>
        <Input
          id="contact-subject"
          name="subject"
          maxLength={150}
          value={values.subject}
          onChange={(event) => update("subject", event.target.value)}
          aria-invalid={errors.subject ? true : undefined}
          aria-describedby={errors.subject ? "contact-subject-error" : undefined}
          className={fieldClass}
        />
        {errors.subject ? (
          <p id="contact-subject-error" className="mt-1.5 text-sm text-destructive">
            {errors.subject}
          </p>
        ) : null}
      </div>

      <div className="mt-5">
        <Label htmlFor="contact-message">Message</Label>
        <Textarea
          id="contact-message"
          name="message"
          rows={6}
          maxLength={2000}
          value={values.message}
          onChange={(event) => update("message", event.target.value)}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className={fieldClass}
        />
        {errors.message ? (
          <p id="contact-message-error" className="mt-1.5 text-sm text-destructive">
            {errors.message}
          </p>
        ) : null}
      </div>

      {/* Hidden from people; bots that fill it are ignored. */}
      <div aria-hidden className="hidden">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(event) => update("website", event.target.value)}
        />
      </div>

      <Button
        type="submit"
        disabled={mutation.isPending}
        className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-gradient px-7 py-3 text-base font-bold text-primary-foreground shadow-glow transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:scale-100 sm:w-auto"
      >
        {mutation.isPending ? (
          <Loader2 className="size-4 animate-spin" aria-hidden />
        ) : (
          <Send className="size-4" aria-hidden />
        )}
        {mutation.isPending ? "Sending…" : "Send Message"}
      </Button>

      <div aria-live="polite" className="mt-4 text-sm">
        {sent ? (
          <p className="flex items-center gap-2 text-foreground">
            <CheckCircle2 className="size-4 shrink-0 text-brand-2" aria-hidden />
            Message sent. Thank you for reaching out!
          </p>
        ) : null}
        {failed ? (
          <p className="text-destructive">
            Your message could not be sent. Please email me directly at{" "}
            <a href={`mailto:${profile.email}`} className="underline underline-offset-4">
              {profile.email}
            </a>
            .
          </p>
        ) : null}
      </div>
    </form>
  );
}
