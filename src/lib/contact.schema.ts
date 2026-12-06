import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100, "Name is too long"),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email")
    .max(255, "Email is too long")
    .email("Please enter a valid email address"),
  subject: z.string().trim().min(1, "Please enter a subject").max(150, "Subject is too long"),
  message: z
    .string()
    .trim()
    .min(1, "Please enter a message")
    .max(2000, "Message must be under 2000 characters"),
  /** Honeypot: real visitors leave this empty. */
  website: z.string().max(200).default(""),
});

export type ContactInput = z.input<typeof contactSchema>;
