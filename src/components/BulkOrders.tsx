"use client";

import { motion } from "framer-motion";
import { config } from "@/lib/config";
import { localized, localizedText, tr } from "@/lib/dictionaries";
import { useLang } from "@/lib/i18n";
import { CheckIcon, DecorativeSquiggle, EventIcon, Reveal, SafeImage, SectionHeading, prefillInquiry } from "./ui";

export default function BulkOrders() {
  const { t, lang } = useLang();
  if (!config.bulkOrders.enabled) return null;

  return (
    <section id="bulk" className="section">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-sage/30 px-6 py-14 md:px-14 md:py-20">
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-clay/15 blur-2xl" aria-hidden />
          <DecorativeSquiggle className="pointer-events-none absolute -left-3 top-32 w-32 -rotate-12 text-clay/25 md:left-5 md:top-40 md:w-40" />
          <SectionHeading eyebrow={t.bulk.eyebrow} title={t.bulk.title} sub={t.bulk.sub} />

          <ul className="mx-auto grid max-w-4xl grid-cols-2 gap-3 md:grid-cols-4">
            {config.bulkOrders.occasions.map((o, i) => (
              <motion.li
                key={o}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                whileHover={{ y: -5, scale: 1.03 }}
              >
                <button
                  type="button"
                  onClick={() => prefillInquiry({ type: "bulk", items: `${t.bulk.prefill}${tr(t.bulk.occasions, o)}` })}
                  className="flex h-full w-full flex-col items-center gap-2 rounded-2xl border border-bark/10 bg-cream/85 px-3 py-5 text-center text-sm shadow-soft transition-colors hover:border-clay"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sage/40 text-sage-dark" aria-hidden>
                    <EventIcon className="h-5 w-5" />
                  </span>
                  {tr(t.bulk.occasions, o)}
                </button>
              </motion.li>
            ))}
          </ul>

          <div className="mx-auto mt-16 max-w-5xl">
            <SectionHeading eyebrow={t.bulk.menuEyebrow} title={t.bulk.menuTitle} sub={t.bulk.menuSub} />
            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {config.bulkOrders.menuItems.map((item, i) => (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  whileHover={{ y: -5 }}
                  className="card group flex flex-col overflow-hidden"
                >
                  <div className="relative aspect-square overflow-hidden sm:aspect-[4/3]">
                    <SafeImage src={item.image} alt={item.imageAlt} className="transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" />
                  </div>
                  <div className="flex flex-1 flex-col p-3 sm:p-4">
                    <h3 className="font-heading text-base sm:text-lg">{localized(item, lang)}</h3>
                    <p className="mt-1 flex-1 text-xs text-bark/70 sm:text-sm">{localizedText(item, "description", lang)}</p>
                    <button
                      type="button"
                      onClick={() => prefillInquiry({ type: "bulk", items: `${t.bulk.prefill}${localized(item, lang)}` })}
                      className="mt-3 self-start text-xs font-medium text-clay-dark underline-offset-4 hover:underline sm:mt-4 sm:text-sm"
                    >
                      {t.bulk.menuOrder} →
                    </button>
                  </div>
                </motion.article>
              ))}
            </div>
            <p className="mt-5 text-center text-sm text-bark/70">{localizedText(config.bulkOrders, "pricing", lang)}</p>
          </div>

          <Reveal delay={0.2} className="mt-10 flex flex-col items-center gap-5">
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-bark/80">
              {[t.bulk.point1, t.bulk.point2, t.bulk.point3].map((p) => (
                <li key={p} className="flex items-center gap-2">
                  <span className="text-clay-dark" aria-hidden>
                    <CheckIcon />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
            <button type="button" onClick={() => prefillInquiry({ type: "bulk" })} className="btn-primary">
              {t.bulk.cta}
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
