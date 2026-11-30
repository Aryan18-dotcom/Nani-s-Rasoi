"use client";

import { config } from "@/lib/config";
import { useLang } from "@/lib/i18n";
import { tr } from "@/lib/dictionaries";
import { SparkleIcon } from "./ui";

export default function OccasionsMarquee() {
  const { t } = useLang();
  const items = config.bulkOrders.occasions.map((o) => tr(t.bulk.occasions, o));
  const loop = [...items, ...items];
  return (
    <div className="border-y border-bark/10 bg-cream/60 py-4" aria-label={t.occasionsStrip}>
      <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]">
        <ul className="flex w-max animate-marquee gap-10 whitespace-nowrap font-heading text-lg italic text-bark/70">
          {loop.map((o, i) => (
            <li key={`${o}-${i}`} className="flex items-center gap-10" aria-hidden={i >= items.length}>
              {o}
              <SparkleIcon className="h-4 w-4 text-clay" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
