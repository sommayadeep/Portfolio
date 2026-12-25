import { z } from "zod";
export const opportunities = [
  "Internship",
  "Full-time",
  "Freelance",
  "Contract",
  "Collaboration",
  "Other",
] as const;
const line = z
  .string()
  .trim()
  .min(2)
  .max(120)
  .regex(/^[^\r\n]+$/);
export const enquiry = z.object({
  name: line,
  email: z.email().max(200),
  company: line,
  job: line,
  opportunity: z.enum(opportunities),
  message: z.string().trim().min(10).max(4000),
  posting: z
    .union([z.literal(""), z.url({ protocol: /^https?$/ }).max(500)])
    .optional(),
});
export type Info = z.infer<typeof enquiry>;
