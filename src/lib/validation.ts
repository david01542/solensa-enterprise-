import { z } from "zod";

export const MAX_CV_BYTES = 5 * 1024 * 1024;
export const ALLOWED_CV_EXTENSIONS = ["pdf", "doc", "docx"] as const;

export const clientInquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(254),
  company: z.string().trim().max(160).optional(),
  phone: z.string().trim().max(40).optional(),
  type: z.string().trim().min(2, "Please select an inquiry type.").max(80),
  message: z.string().trim().min(5, "Please provide at least 5 characters.").max(5000),
});

export const clientCountryInquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(120),
  email: z.string().trim().email("Please enter a valid business email.").max(254),
  company: z.string().trim().max(160).optional(),
  country: z.string().trim().min(2, "Please select a country or region.").max(64),
  category: z.string().trim().min(2, "Please select a service category.").max(120),
  service: z.string().trim().min(2, "Please select a specific service.").max(120),
  projectDescription: z
    .string()
    .trim()
    .min(5, "Please describe your project (at least 5 characters).")
    .max(5000),
  requirements: z.string().trim().max(3000).optional(),
});

export const clientApplicationSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(254),
  position: z.string().trim().min(2, "Please enter the position of interest.").max(160),
  experience: z
    .string()
    .trim()
    .min(10, "Please summarize your experience (at least 10 characters).")
    .max(5000),
  linkedin: z
    .string()
    .trim()
    .max(300)
    .optional()
    .refine(
      (val) => !val || /^https?:\/\/.+/i.test(val),
      "LinkedIn URL must begin with http:// or https://",
    ),
});

export function validateClientCvFile(file: File | null): string | null {
  if (!file) return "Please attach your CV (PDF, DOC, or DOCX).";
  const ext = file.name.toLowerCase().split(".").pop();
  if (!ext || !ALLOWED_CV_EXTENSIONS.includes(ext as (typeof ALLOWED_CV_EXTENSIONS)[number])) {
    return "Only PDF, DOC, and DOCX files are accepted.";
  }
  if (file.size === 0 || file.size > MAX_CV_BYTES) {
    return "CV file size must be 5 MB or smaller.";
  }
  return null;
}

export const clientNewsletterSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address.").max(254),
  consentGiven: z.literal(true, {
    error: "Please confirm you wish to receive updates.",
  }),
});
