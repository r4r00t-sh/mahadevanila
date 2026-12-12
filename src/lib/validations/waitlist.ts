import { z } from "zod";
import { siteConfig } from "@/config/site";
import { nightsBetweenDates, parseDateOnly, todayAtEstate } from "@/lib/booking/dates";
import { dateOnlySchema } from "./booking";

const { maxGuestsPerSearch } = siteConfig.booking;

export const waitlistSchema = z
  .object({
    name: z.string().trim().min(2, "Enter your name.").max(120),
    email: z.string().trim().toLowerCase().max(200).pipe(z.email("Enter a valid email address.")),
    phone: z
      .string()
      .trim()
      .max(20)
      .regex(/^[+\d\s()-]*$/, "Use digits, spaces and + only.")
      .optional()
      .or(z.literal("")),
    checkIn: dateOnlySchema,
    checkOut: dateOnlySchema,
    adults: z.coerce.number().int().min(1).max(maxGuestsPerSearch),
    children: z.coerce.number().int().min(0).max(maxGuestsPerSearch).default(0),
    message: z.string().trim().max(1000).optional().or(z.literal("")),
    turnstileToken: z.string().max(4096).optional(),
  })
  .superRefine((v, ctx) => {
    if (v.checkIn < todayAtEstate()) {
      ctx.addIssue({ code: "custom", path: ["checkIn"], message: "Check-in can't be in the past." });
    }
    const nights = nightsBetweenDates(parseDateOnly(v.checkIn), parseDateOnly(v.checkOut));
    if (nights < 1 || nights > 60) {
      ctx.addIssue({ code: "custom", path: ["checkOut"], message: "Check the dates and try again." });
    }
  });

export type WaitlistInput = z.input<typeof waitlistSchema>;
