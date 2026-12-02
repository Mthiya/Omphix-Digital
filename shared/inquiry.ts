import { z } from "zod";

export const AREAS_OF_INTEREST = [
  { value: "it-managed-services", label: "IT Managed Services" },
  { value: "cloud-services", label: "Cloud Services" },
  { value: "ai-data", label: "AI & Data" },
  { value: "not-sure", label: "Not sure yet — help me decide" },
] as const;

export type AreaOfInterest = (typeof AREAS_OF_INTEREST)[number]["value"];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const inquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(120, "Please keep your name under 120 characters."),
  company: z
    .string()
    .trim()
    .min(2, "Please enter your company name.")
    .max(160, "Please keep your company name under 160 characters."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your work email address.")
    .max(320, "Please keep your email under 320 characters.")
    .regex(EMAIL_PATTERN, "Please enter a valid email address."),
  areaOfInterest: z.enum([
    "it-managed-services",
    "cloud-services",
    "ai-data",
    "not-sure",
  ]),
  message: z
    .string()
    .trim()
    .min(10, "Tell us a little more — at least 10 characters.")
    .max(4000, "Please keep your message under 4,000 characters."),
  // Hidden honeypot field. Real visitors never fill this in.
  website: z.string().trim().max(200).optional(),
});

export type InquiryInput = z.infer<typeof inquirySchema>;

export function areaLabel(value: AreaOfInterest): string {
  return (
    AREAS_OF_INTEREST.find(option => option.value === value)?.label ?? "General inquiry"
  );
}
