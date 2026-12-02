import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { config } from "@/lib/config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Learn how Nani's Rasoi collects, uses, and protects information submitted through its website.",
  alternates: { canonical: "/privacy-policy" },
};

export default function Page() {
  const n = config.business.name;
  return (
    <LegalPage
      title="Privacy Policy"
      intro={`${n} respects your privacy. This policy explains what personal information we collect through this website, why we collect it and how we handle it, in line with the Digital Personal Data Protection Act, 2023 and other applicable Indian law.`}
      sections={[
        {
          heading: "Information we collect",
          body: [
            "When you use our enquiry form we collect your name, mobile number, the type of enquiry, and any details you choose to add (items, quantity, date, delivery area, message).",
            "When you tap a WhatsApp button, your message is sent through WhatsApp and is subject to WhatsApp's own privacy policy.",
            "Our hosting provider may keep standard technical logs (such as IP address and browser type) for security and to prevent abuse of the enquiry form.",
          ],
        },
        {
          heading: "How we use it",
          body: [
            "We use your details only to reply to your enquiry, confirm and deliver orders, and manage tiffin service. We do not sell your personal information and we do not send marketing messages unless you ask us to.",
          ],
        },
        {
          heading: "Sharing",
          body: [
            "Your information is shared only with service providers needed to run the website or process your enquiry (for example hosting, WhatsApp, and rate-limiting services), or when required by law.",
          ],
        },
        {
          heading: "Cookies and local storage",
          body: [
            "This website does not use advertising or tracking cookies. Your language choice is stored in your browser's local storage so the site remembers it. Embedded Google Maps may set its own cookies according to Google's policies.",
          ],
        },
        {
          heading: "Retention and your rights",
          body: [
            "We keep enquiry details only as long as needed to serve you and meet legal obligations. You may ask us to access, correct or delete your personal information, or withdraw consent, by contacting us using the details below.",
          ],
        },
        {
          heading: "Children",
          body: ["This website is not directed at children under 18. Please do not submit personal information on behalf of a child."],
        },
        {
          heading: "Changes",
          body: ["We may update this policy from time to time. The date at the top shows when it was last revised."],
        },
      ]}
    />
  );
}
