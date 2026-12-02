import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { config } from "@/lib/config";

export const metadata: Metadata = {
  title: "Cancellation & Refund Policy",
  description: "Find Nani's Rasoi's cancellation, replacement, and refund terms for sweets, bulk orders, and tiffin.",
  alternates: { canonical: "/refund-cancellation-policy" },
};

export default function Page() {
  return (
    <LegalPage
      title="Cancellation & Refund Policy"
      intro={`Because ${config.business.name} prepares fresh food to order, the rules below help us stay fair to both you and the kitchen.`}
      sections={[
        {
          heading: "Cancelling an order",
          body: [
            "Please cancel as early as possible. Standard orders can be cancelled before preparation begins at no charge. Once ingredients are bought or preparation has started, we may retain the cost already incurred.",
            "Bulk and function orders are planned in advance. The cancellation terms and any advance payment treatment are agreed in writing (WhatsApp is fine) when the quotation is confirmed.",
          ],
        },
        {
          heading: "Tiffin subscriptions",
          body: [
            "Please inform us of a pause or stop at least one day before. Meals already prepared for the day are chargeable. Unused prepaid days will be adjusted or refunded as agreed when the tiffin service started.",
          ],
        },
        {
          heading: "Quality issues and refunds",
          body: [
            "Because food is perishable we cannot accept returns. If something is wrong with your order (wrong item, spoiled, or materially different from what was agreed), contact us on WhatsApp or phone within 2 hours of delivery with a photo. We will replace the item or refund the affected amount at our discretion.",
            "Refunds, where approved, are paid to the original payment method or by UPI within 5 to 7 working days.",
          ],
        },
        {
          heading: "Not covered",
          body: ["Issues caused by incorrect storage after delivery, delay in consumption, or taste preference alone are not eligible for refund."],
        },
      ]}
    />
  );
}
