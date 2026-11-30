export function waLink(number: string, text: string) {
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

export type InquiryData = {
  name: string;
  phone: string;
  type: "sweets" | "bulk" | "tiffin" | "other";
  items?: string;
  quantity?: string;
  date?: string;
  area?: string;
  message?: string;
  lang?: "en" | "hi" | "gu";
};

const TYPE_LABEL: Record<InquiryData["type"], string> = {
  sweets: "Sweets order",
  bulk: "Bulk / function order",
  tiffin: "Tiffin service",
  other: "General enquiry",
};
const LANG_LABEL = { en: "English", hi: "Hindi", gu: "Gujarati" } as const;

export function buildInquiryMessage(d: InquiryData, businessName: string) {
  const lines = [
    `Namaste ${businessName}!`,
    `*New enquiry from website*`,
    ``,
    `*Name:* ${d.name}`,
    `*Phone:* ${d.phone}`,
    `*Enquiry for:* ${TYPE_LABEL[d.type]}`,
  ];
  if (d.items) lines.push(`*Items / style:* ${d.items}`);
  if (d.quantity) lines.push(`*Quantity / days:* ${d.quantity}`);
  if (d.date) lines.push(`*Needed on:* ${d.date}`);
  if (d.area) lines.push(`*Delivery area:* ${d.area}`);
  if (d.message) lines.push(``, `*Message:* ${d.message}`);
  if (d.lang) lines.push(``, `_Preferred language: ${LANG_LABEL[d.lang]}_`);
  return lines.join("\n");
}
