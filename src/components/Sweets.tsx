"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { config, type Product } from "@/lib/config";
import { localized, tr } from "@/lib/dictionaries";
import { useLang } from "@/lib/i18n";
import { waLink } from "@/lib/whatsapp";
import { Reveal, SafeImage, SectionHeading, SparkleIcon, WhatsAppIcon, prefillInquiry } from "./ui";

function ProductCard({ item }: { item: Product }) {
  const { t, lang } = useLang();
  const name = localized(item, lang);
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
      <div className="relative aspect-[4/3] overflow-hidden">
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
      <div className="flex flex-1 flex-col p-5">
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-sage-dark">{tr(t.sweets.categories, item.category)}</p>
        <h3 className="mt-1 text-xl leading-snug">{name}</h3>
        <p className="mt-2 flex-1 text-sm text-bark/70">{item.description}</p>

        <ul className="mt-4 grid grid-cols-3 gap-2" aria-label="Pack sizes and prices">
          {Object.entries(prices).map(([size, price]) => (
            <li key={size} className="rounded-xl border border-bark/10 bg-sand/60 px-2 py-2 text-center transition-colors group-hover:border-clay/40">
              <span className="block text-xs text-bark/60">{size.replace("g", " g").replace("kg", " kg")}</span>
              <span className="block text-sm font-semibold text-clay-dark">{price ? `₹${price}` : t.sweets.askPrice}</span>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex flex-wrap gap-2">
          <a href={waLink(config.contact.whatsapp, text)} target="_blank" rel="noopener noreferrer" className="btn-primary flex-1 !px-4 !py-2.5 text-xs">
            <WhatsAppIcon className="h-4 w-4" />
            {t.sweets.order}
          </a>
          <button type="button" onClick={() => prefillInquiry({ type: "sweets", items: name })} className="btn-ghost !px-4 !py-2.5 text-xs">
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

        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
