import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { config } from "@/lib/config";

export const metadata: Metadata = {
  title: "Delivery Policy",
  description: "Review delivery areas, distance-based charges, and pickup options for Nani's Rasoi orders in Mulund West and Mumbai.",
  alternates: { canonical: "/delivery-policy" },
};

export default function Page() {
  const km = config.delivery.sweets.freeWithinKm;
  return (
    <LegalPage
      title="Delivery Policy"
      intro={`How sweets and tiffin reach you from ${config.business.name} in ${config.location.area}, ${config.location.city}.`}
      sections={[
        {
          heading: "Sweets delivery",
          body: [
            `Delivery of sweets is free within ${km} km of our kitchen in ${config.location.area}. Beyond ${km} km, a distance-based delivery charge applies. The exact charge is told to you before you confirm the order.`,
            "You can also collect sweets from our home kitchen by arrangement.",
          ],
        },
        {
          heading: "Tiffin delivery and pickup",
          body: [
            "Tiffin can be picked up from our home at no delivery charge. If you prefer delivery to your home or office, a charge based on the distance applies and is confirmed before your tiffin service begins.",
          ],
        },
        {
          heading: "Delivery area and timing",
          body: [
            "We deliver within Mumbai and nearby areas subject to distance and availability. Delivery time is agreed when the order is confirmed. Delays can happen because of traffic, weather or festival rush and we will keep you informed.",
          ],
        },
        {
          heading: "Receiving your order",
          body: ["Please be available at the delivery address or share a contact person. Check the order at delivery and tell us immediately if there is a problem."],
        },
        {
          heading: "Address privacy",
          body: ["For safety and privacy the exact address of our home kitchen is shared only when you confirm an order or pickup."],
        },
      ]}
    />
  );
}
