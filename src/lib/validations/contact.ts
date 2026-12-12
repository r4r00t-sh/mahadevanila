import { z } from "zod";

/** Shared by the contact form and the /api/contact route handler. */
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(120),
  email: z.string().trim().max(200).pipe(z.email("Enter a valid email address.")),
  phone: z
    .string()
    .trim()
    .max(20)
    .regex(/^[+\d\s()-]*$/, "Use digits, spaces and + only.")
    .optional()
    .or(z.literal("")),
  message: z.string().trim().min(10, "Tell us a little more (at least 10 characters).").max(4000),
});

export type ContactInput = z.infer<typeof contactSchema>;
