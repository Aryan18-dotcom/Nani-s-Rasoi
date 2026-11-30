import Link from "next/link";
import { config } from "@/lib/config";

export type LegalSection = { heading: string; body: string[] };

export const LEGAL_UPDATED = "30 November 2026";

export function ContactBlock(): LegalSection {
  return {
    heading: "Contact us",
    body: [
      `${config.business.name} (owner: ${config.business.owner}), ${config.location.area}, ${config.location.city}, ${config.location.state} ${config.location.pincode}, ${config.location.country}.`,
      `Phone / WhatsApp: ${config.contact.phone} · Additional contact: ${config.contact.additionalPhone.name} (${config.contact.additionalPhone.relationship}), ${config.contact.additionalPhone.phone}${config.contact.email ? ` · Email: ${config.contact.email}` : ""}`,
    ],
  };
}

export default function LegalPage({ title, intro, sections }: { title: string; intro: string; sections: LegalSection[] }) {
  return (
    <article className="container-x max-w-3xl pb-20 pt-32 md:pt-40">
      <Link href="/" className="text-sm text-clay-dark underline-offset-4 hover:underline">
        ← {config.business.name}
      </Link>
      <h1 className="mt-4 text-4xl md:text-5xl">{title}</h1>
      <p className="mt-2 text-sm text-bark/60">Last updated: {LEGAL_UPDATED}</p>
      <p className="mt-6 text-lg text-bark/80">{intro}</p>
      <div className="mt-10 space-y-8">
        {[...sections, ContactBlock()].map((s) => (
          <section key={s.heading}>
            <h2 className="text-2xl">{s.heading}</h2>
            <div className="mt-3 space-y-3 text-bark/80">
              {s.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}
