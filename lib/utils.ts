import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function buildWhatsAppOrderMessage(values: {
  fullName: string;
  whatsapp: string;
  service: string;
  plan: string;
  approxImages: string;
  photoLink: string;
  message?: string;
}): string {
  const lines = [
    `*NEW PROJECT ORDER - MANGALA TECH STUDIO*`,
    `--------------------------------------`,
    `*Name:* ${values.fullName}`,
    `*WhatsApp:* ${values.whatsapp}`,
    `*Service:* ${values.service}`,
    `*Plan:* ${values.plan}`,
    `*Approx Images:* ${values.approxImages}`,
    `*Photo Link:* ${values.photoLink}`,
  ];

  if (values.message) {
    lines.push(`*Notes:* ${values.message}`);
  }

  lines.push(`--------------------------------------`);
  lines.push(`Sent from mangaltechstudio.vercel.app`);

  return encodeURIComponent(lines.join("\n"));
}
