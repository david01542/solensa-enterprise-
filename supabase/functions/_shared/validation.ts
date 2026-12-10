import { z } from "zod";

export const MAX_CV_BYTES = 5 * 1024 * 1024; // 5 MB

export const ALLOWED_CV_MIME_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
] as const;

export const ALLOWED_CV_EXTENSIONS = ["pdf", "doc", "docx"] as const;

export const INQUIRY_TYPES = [
  "General inquiry",
  "Enterprise partnership",
  "Technology development",
  "Research collaboration",
  "Business proposal",
  "Careers inquiry",
] as const;

const cleanString = (min: number, max: number) =>
  z.string().trim().min(min).max(max);

export const inquiryPayloadSchema = z
  .object({
    inquiryKind: z.enum(["general", "country"]),
    name: cleanString(2, 120),
    email: z.string().trim().email().max(254).transform((v) => v.toLowerCase()),
    company: z.string().trim().max(160).optional().or(z.literal("")),
    phone: z.string().trim().max(40).optional().or(z.literal("")),
    type: z.string().trim().max(80).optional().or(z.literal("")),
    country: z.string().trim().max(64).optional().or(z.literal("")),
    category: z.string().trim().max(120).optional().or(z.literal("")),
    service: z.string().trim().max(120).optional().or(z.literal("")),
    message: cleanString(5, 5000),
    requirements: z.string().trim().max(3000).optional().or(z.literal("")),
    turnstileToken: z.string().trim().optional().or(z.literal("")),
    website: z.string().optional().or(z.literal("")), // Honeypot
  })
  .superRefine((data, ctx) => {
    if (data.inquiryKind === "general" && (!data.type || data.type.trim().length < 2)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["type"],
        message: "Please select an inquiry type.",
      });
    }
    if (data.inquiryKind === "country") {
      if (!data.country) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["country"],
          message: "Please select a country or region.",
        });
      }
      if (!data.category) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["category"],
          message: "Please select a service category.",
        });
      }
      if (!data.service) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["service"],
          message: "Please select a specific service.",
        });
      }
    }
  });

export const newsletterSubscribeSchema = z.object({
  email: z.string().trim().email().max(254).transform((v) => v.toLowerCase()),
  consentGiven: z.literal(true, {
    error: "Explicit consent is required to subscribe.",
  }),
  consentSource: z.string().trim().min(2).max(60).optional().default("modal"),
  turnstileToken: z.string().trim().optional().or(z.literal("")),
  website: z.string().optional().or(z.literal("")), // Honeypot
});

export const newsletterUnsubscribeSchema = z.object({
  token: z
    .string()
    .trim()
    .min(20)
    .max(128)
    .regex(/^[A-Za-z0-9_-]+$/, "Invalid unsubscribe token format."),
});

export const applicationFieldsSchema = z.object({
  name: cleanString(2, 120),
  email: z.string().trim().email().max(254).transform((v) => v.toLowerCase()),
  position: cleanString(2, 160),
  experience: cleanString(10, 5000),
  linkedin: z
    .string()
    .trim()
    .max(300)
    .optional()
    .or(z.literal(""))
    .refine(
      (val) => !val || /^https?:\/\/.+/i.test(val),
      "LinkedIn URL must begin with http:// or https://",
    ),
  turnstileToken: z.string().trim().optional().or(z.literal("")),
  website: z.string().optional().or(z.literal("")), // Honeypot
});

export function validateCvBytes(
  filename: string,
  declaredMime: string,
  bytes: Uint8Array,
): { ok: true; ext: "pdf" | "doc" | "docx"; mime: string } | { ok: false; error: string } {
  const cleanName = filename.trim();
  const extMatch = cleanName.toLowerCase().match(/\.([a-z0-9]+)$/);
  const ext = extMatch?.[1];
  if (ext !== "pdf" && ext !== "doc" && ext !== "docx") {
    return { ok: false, error: "Only PDF, DOC, and DOCX files are permitted." };
  }

  if (bytes.byteLength === 0 || bytes.byteLength > MAX_CV_BYTES) {
    return { ok: false, error: "CV file must be between 1 byte and 5 MB." };
  }

  // Magic-byte verification to prevent MIME/extension spoofing
  const isPdf =
    bytes.byteLength >= 4 &&
    bytes[0] === 0x25 && // %
    bytes[1] === 0x50 && // P
    bytes[2] === 0x44 && // D
    bytes[3] === 0x46; // F

  const isOleDoc =
    bytes.byteLength >= 8 &&
    bytes[0] === 0xd0 &&
    bytes[1] === 0xcf &&
    bytes[2] === 0x11 &&
    bytes[3] === 0xe0 &&
    bytes[4] === 0xa1 &&
    bytes[5] === 0xb1 &&
    bytes[6] === 0x1a &&
    bytes[7] === 0xe1;

  const isZipDocx =
    bytes.byteLength >= 4 &&
    bytes[0] === 0x50 && // P
    bytes[1] === 0x4b && // K
    (bytes[2] === 0x03 || bytes[2] === 0x05 || bytes[2] === 0x07) &&
    (bytes[3] === 0x04 || bytes[3] === 0x06 || bytes[3] === 0x08);

  if (ext === "pdf" && !isPdf) {
    return { ok: false, error: "Uploaded PDF file failed binary header verification." };
  }
  if (ext === "doc" && !isOleDoc) {
    return { ok: false, error: "Uploaded DOC file failed binary header verification." };
  }
  if (ext === "docx" && !isZipDocx) {
    return { ok: false, error: "Uploaded DOCX file failed binary header verification." };
  }

  const canonicalMime =
    ext === "pdf"
      ? "application/pdf"
      : ext === "doc"
        ? "application/msword"
        : "application/vnd.openxmlformats-officedocument.wordprocessingml.document";

  if (
    declaredMime &&
    declaredMime !== "application/octet-stream" &&
    !ALLOWED_CV_MIME_TYPES.includes(declaredMime as (typeof ALLOWED_CV_MIME_TYPES)[number])
  ) {
    return { ok: false, error: "Unsupported CV file MIME type." };
  }

  return { ok: true, ext, mime: canonicalMime };
}
