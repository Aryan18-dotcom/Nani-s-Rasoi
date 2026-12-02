import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { config } from "@/lib/config";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Read the ordering, pricing, allergen, and website-use terms for Nani's Rasoi homemade sweets and tiffin.",
  alternates: { canonical: "/terms-and-conditions" },
};

export default function Page() {
  const n = config.business.name;
  return (
    <LegalPage
      title="Terms & Conditions"
      intro={`By using this website or placing an order with ${n}, you agree to these terms. Please read them along with our Delivery Policy and Cancellation & Refund Policy.`}
      sections={[
        {
          heading: "About our food",
          body: [
            `${n} prepares homemade, pure vegetarian sweets and tiffin in a home kitchen. Products are made in small quantities and may vary slightly in size, colour and taste from batch to batch.`,
            "Our kitchen handles ingredients such as besan, wheat, milk products, nuts, dry fruits and sesame. If you or a guest has an allergy or dietary restriction (including Jain dietary requirements), please tell us before ordering. We cannot guarantee a completely allergen-free environment.",
          ],
        },
        {
          heading: "Orders and pricing",
          body: [
            "Sweets are sold in 250 g, 500 g and 1 kg packs at fixed prices, confirmed on WhatsApp or phone. Bulk and function orders are priced by a custom quotation based on the sweets selected and quantity.",
            "Tiffin service starts at the listed daily price; the menu can vary but the price stays as confirmed with you. An order is confirmed only after we reply to confirm it.",
            "Prices, availability and menu may change without notice. The enquiry form is a request and not a confirmed order.",
          ],
        },
        {
          heading: "Advance notice",
          body: ["For weddings, poojas, festivals and other functions, please enquire as early as possible so we can plan ingredients and preparation. We may decline orders we cannot fulfil with the quality we expect."],
        },
        {
          heading: "Shelf life and storage",
          body: ["Homemade sweets contain no artificial preservatives. Store in a cool, dry place in an airtight container and consume within the time we advise at delivery. Tiffin is best eaten the same day."],
        },
        {
          heading: "Website use",
          body: [
            "Please use the enquiry form honestly and do not misuse it (for example spam or automated submissions). We may limit access to protect the service.",
            "Photos on this website are for illustration. Actual products may look slightly different.",
          ],
        },
        {
          heading: "Liability",
          body: ["To the extent permitted by law, our liability is limited to the value of the order concerned. Nothing here limits any rights you have under the Consumer Protection Act, 2019."],
        },
        {
          heading: "Governing law",
          body: ["These terms are governed by the laws of India. Courts at Mumbai, Maharashtra have jurisdiction, subject to applicable consumer law."],
        },
      ]}
    />
  );
}
