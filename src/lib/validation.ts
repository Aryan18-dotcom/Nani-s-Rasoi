import { z } from "zod";

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((v) => (v ? v : undefined));

export const inquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  phone: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s-]/g, ""))
    .refine((v) => /^(\+?91|0)?[6-9]\d{9}$/.test(v), "Please enter a valid Indian mobile number"),
  type: z.enum(["sweets", "bulk", "tiffin", "other"]),
  items: optionalText(200),
  quantity: optionalText(80),
  date: optionalText(40),
  area: optionalText(120),
  message: optionalText(1000),
  lang: z.enum(["en", "hi", "gu"]).optional(),
  // Honeypot: real users never fill this in.
  website: z.string().max(200).optional(),
});

export type InquiryInput = z.infer<typeof inquirySchema>;
