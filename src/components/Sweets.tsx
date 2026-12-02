"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { config, type Product } from "@/lib/config";
import { localized, localizedText, tr } from "@/lib/dictionaries";
import { useLang } from "@/lib/i18n";
import { waLink } from "@/lib/whatsapp";
import { Reveal, SafeImage, SectionHeading, SparkleIcon, WhatsAppIcon, prefillInquiry } from "./ui";

function ProductCard({ item }: { item: Product }) {
  const { t, lang } = useLang();
  const name = localized(item, lang);
  const description = localizedText(item, "description", lang);
  const prices = item.prices as Record<string, number | null>;
  const text = `${t.sweets.orderText} ${name}`;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      whileHover={{ y: -6, rotate: -0.4 }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
      className={`card group flex flex-col overflow-hidden ${item.featured ? "sm:col-span-2 lg:col-span-1" : ""}`}
    >
      <div className="relative aspect-square overflow-hidden sm:aspect-[4/3]">
        <SafeImage src={item.image} alt={item.imageAlt} className="transition-transform duration-700 group-hover:scale-110" sizes="(max-width: 768px) 100vw, 33vw" />
        {item.featured && (
          <span className="absolute left-3 top-3 rounded-full bg-clay-dark px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-cream shadow-soft">
            <span className="inline-flex items-center gap-1">
              <SparkleIcon className="h-3 w-3" />
              {t.hero.signature}
            </span>
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-3 sm:p-5">
        <p className="text-[9px] font-medium uppercase tracking-[0.12em] text-sage-dark sm:text-[11px] sm:tracking-[0.18em]">{tr(t.sweets.categories, item.category)}</p>
        <h3 className="mt-1 text-base leading-snug sm:text-xl">{name}</h3>
        <p className="mt-2 line-clamp-3 flex-1 text-xs text-bark/70 sm:text-sm">{description}</p>

        <ul className="mt-3 grid grid-cols-3 gap-1 sm:mt-4 sm:gap-2" aria-label={t.sweets.packSizesLabel}>
          {Object.entries(prices).map(([size, price]) => {
            const packSize = tr(t.sweets.packSizes, size);
            const contents = (
              <>
                <span className="block text-[10px] text-bark/60 sm:text-xs">{packSize}</span>
                <span className="block text-[11px] font-semibold text-clay-dark sm:text-sm">
                  {price !== null ? `₹${price}` : t.sweets.askPrice}
                </span>
              </>
            );
            return (
              <li key={size} className="rounded-lg border border-bark/10 bg-sand/60 text-center transition-colors group-hover:border-clay/40 sm:rounded-xl">
                {price === null ? (
                  <a
                    href={waLink(config.contact.whatsapp, `${t.sweets.priceRequest} ${name} (${packSize})`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block px-1 py-2 sm:px-2"
                  >
                    {contents}
                  </a>
                ) : (
                  <div className="px-1 py-2 sm:px-2">{contents}</div>
                )}
              </li>
            );
          })}
        </ul>

        <div className="mt-3 flex flex-col gap-2 sm:mt-4 sm:flex-row">
          <a href={waLink(config.contact.whatsapp, text)} target="_blank" rel="noopener noreferrer" className="btn-primary w-full !px-2 !py-2.5 text-[10px] sm:flex-1 sm:!px-4 sm:text-xs">
            <WhatsAppIcon className="h-4 w-4" />
            {t.sweets.order}
          </a>
          <button type="button" onClick={() => prefillInquiry({ type: "sweets", items: name })} className="btn-ghost w-full !px-2 !py-2.5 text-[10px] sm:w-auto sm:!px-4 sm:text-xs">
            {t.sweets.enquire}
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export default function Sweets() {
  const { t } = useLang();
  const [cat, setCat] = useState<string>("all");
  const items = config.products.items.filter((i) => i.available && (cat === "all" || i.category === cat));
  const cats = ["all", ...config.products.categories];

  return (
    <section id="sweets" className="section">
      <div className="container-x">
        <SectionHeading eyebrow={t.sweets.eyebrow} title={t.sweets.title} sub={t.sweets.sub} />

        <Reveal className="mb-10 flex flex-wrap justify-center gap-2">
          {cats.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              aria-pressed={cat === c}
              className={`chip relative ${cat === c ? "!border-clay-dark !bg-clay-dark !text-cream" : ""}`}
            >
              {c === "all" ? t.sweets.all : tr(t.sweets.categories, c)}
            </button>
          ))}
        </Reveal>

        <motion.div layout className="grid grid-cols-2 gap-3 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <ProductCard key={item.id} item={item} />
            ))}
          </AnimatePresence>
        </motion.div>

        <Reveal className="mt-8 text-center text-sm text-bark/60">{t.sweets.pricesNote}</Reveal>
      </div>
    </section>
  );
}
