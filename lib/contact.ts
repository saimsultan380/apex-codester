import { budgetOptions, contactInterests, timelineOptions } from "@/content/home";
import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Add your name.").max(80),
  email: z.string().trim().email("Use a real email address."),
  message: z.string().trim().min(10, "Add a short note, at least a sentence.").max(2000),
  interests: z.array(z.enum(contactInterests)).min(1, "Choose at least one."),
  budget: z.enum(budgetOptions),
  timeline: z.enum(timelineOptions),
  smsConsent: z.boolean().optional(),
  companyWebsite: z.string().optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
