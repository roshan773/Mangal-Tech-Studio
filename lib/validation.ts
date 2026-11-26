import { z } from "zod";

export const orderFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, { message: "Please enter your full name (minimum 2 characters)" }),
  whatsapp: z
    .string()
    .trim()
    .regex(/^(?:\+?91|0)?[6-9]\d{9}$/, {
      message: "Please enter a valid 10-digit Indian WhatsApp number",
    }),
  email: z
    .string()
    .trim()
    .email({ message: "Please provide a valid email address" }),
  service: z.string().min(1, { message: "Please select a service" }),
  plan: z.string().min(1, { message: "Please select a plan" }),
  approxImages: z
    .string()
    .min(1, { message: "Please specify approximate image count" }),
  photoLink: z
    .string()
    .trim()
    .url({ message: "Please provide a valid link (Google Drive / Dropbox / WeTransfer)" }),
  message: z.string().trim().optional(),
  honeypot: z.string().max(0, "Bot detected").optional(),
  consent: z.boolean().refine((val) => val === true, {
    message: "Please confirm that you own or have permission to use these product photos",
  }),
});

export type OrderFormValues = z.infer<typeof orderFormSchema>;
