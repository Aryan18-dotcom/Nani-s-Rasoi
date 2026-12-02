"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { config } from "@/lib/config";
import { localized, qty, tr } from "@/lib/dictionaries";
import { useLang } from "@/lib/i18n";
import { DeliveryIcon, HomeIcon, MealIcon, Reveal, SafeImage, SectionHeading, prefillInquiry } from "./ui";

export default function Tiffin() {
  const { t, lang } = useLang();
  const tf = config.tiffin;
  const [style, setStyle] = useState(tf.foodStyles[0]);
  if (!tf.enabled) return null;

  return (
    <section id="tiffin" className="section bg-cream/50">
      <div className="container-x">
        <SectionHeading eyebrow={t.tiffin.eyebrow} title={t.tiffin.title} sub={t.tiffin.sub} />

        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
          {/* Thali card */}
          <Reveal>
            <div className="card relative h-full overflow-hidden p-6 md:p-8">
              <div className="relative mb-6 aspect-[16/7] overflow-hidden rounded-2xl">
                <SafeImage src={tf.image} alt={tf.imageAlt} sizes="(max-width: 1024px) 100vw, 45vw" />
              </div>
              <div className="mb-6 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-widest text-sage-dark">{t.tiffin.from}</p>
                  <p className="font-heading text-5xl font-semibold text-clay-dark">
                    ₹{tf.defaultPricePerDay}
                    <span className="ml-2 text-base font-normal text-bark/60">{t.tiffin.perDay}</span>
                  </p>
                </div>
                <motion.span
                  animate={{ rotate: [0, -6, 6, 0] }}
                  transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                  className="flex h-14 w-14 items-center justify-center rounded-full bg-sage/30 text-sage-dark"
                  aria-hidden
                >
                  <MealIcon className="h-7 w-7" />
                </motion.span>
              </div>

              <p className="mb-3 text-sm font-medium">{t.tiffin.pick}</p>
              <div role="tablist" aria-label={t.tiffin.pick} className="mb-6 flex flex-wrap gap-2">
                {tf.foodStyles.map((s) => (
                  <button
                    key={s}
                    role="tab"
                    aria-selected={style === s}
                    type="button"
                    onClick={() => setStyle(s)}
                    className={`chip ${style === s ? "!border-sage-dark !bg-sage-dark !text-cream" : ""}`}
                  >
                    {tr(t.tiffin.styleNames, s)}
                  </button>
                ))}
              </div>

              <p className="mb-3 text-sm font-medium">{t.tiffin.includes}</p>
              <AnimatePresence mode="wait">
                <motion.ul
                  key={style}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="divide-y divide-bark/10 rounded-2xl border border-bark/10 bg-sand/50"
                >
                  {tf.menu.map((m, i) => (
                    <motion.li
                      key={m.name}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-center justify-between px-4 py-3 text-sm"
                    >
                      <span className="font-medium">{localized(m, lang)}</span>
                      <span className="text-bark/65">{qty(m.quantity, t)}</span>
                    </motion.li>
                  ))}
                </motion.ul>
              </AnimatePresence>
              <p className="mt-3 text-xs text-bark/60">{t.tiffin.editable}</p>

              <button
                type="button"
                onClick={() => prefillInquiry({ type: "tiffin", items: `${t.tiffin.prefill}${tr(t.tiffin.styleNames, style)}` })}
                className="btn-primary mt-6 w-full"
              >
                {t.tiffin.cta}
              </button>
            </div>
          </Reveal>

          {/* Specials + pickup/delivery */}
          <div className="flex flex-col gap-6">
            <Reveal delay={0.1}>
              <h3 className="mb-4 text-2xl">{t.tiffin.specials}</h3>
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {tf.specials.map((s) => (
                  <motion.div key={s.id} whileHover={{ y: -5 }} className="card overflow-hidden">
                    {s.image && (
                      <div className="relative aspect-square overflow-hidden sm:aspect-[4/3]">
                        <SafeImage src={s.image} alt={s.imageAlt ?? localized(s, lang)} sizes="(max-width: 640px) 100vw, 50vw" />
                      </div>
                    )}
                    <div className="p-3 sm:p-5">
                      <h4 className="font-heading text-base leading-snug sm:text-lg">{localized(s, lang)}</h4>
                      <p className="mt-1 text-xs text-clay-dark sm:text-sm">
                        {s.quantity} · {t.tiffin.perPlate}
                      </p>
                      {s.includes.length > 0 && (
                        <div className="mt-2 sm:mt-3">
                          <p className="text-[11px] uppercase tracking-widest text-sage-dark">{t.tiffin.included}</p>
                          <ul className="mt-1 space-y-0.5 text-xs text-bark/75 sm:text-sm">
                            {s.includes.map((x) => (
                              <li key={x.key}>
                                {"qty" in x && x.qty ? `${x.qty} × ` : ""}
                                {tr(t.tiffin.items, x.key)}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {s.optional.length > 0 && (
                        <div className="mt-2 sm:mt-3">
                          <p className="text-[11px] uppercase tracking-widest text-sage-dark">{t.tiffin.optional}</p>
                          <ul className="mt-1 space-y-0.5 text-xs text-bark/75 sm:text-sm">
                            {s.optional.map((x) => (
                              <li key={x.key}>{tr(t.tiffin.items, x.key)}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                      <button
                        type="button"
                        onClick={() => prefillInquiry({ type: "tiffin", items: localized(s, "en") })}
                        className="mt-3 text-xs font-medium text-clay-dark underline-offset-4 hover:underline sm:mt-4 sm:text-sm"
                      >
                        {t.sweets.enquire} →
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.2} className="grid gap-4 sm:grid-cols-2">
              {tf.delivery.pickupAvailable && (
                <div className="card p-5">
                  <p className="text-sage-dark" aria-hidden>
                    <HomeIcon />
                  </p>
                  <h4 className="mt-2 font-heading text-lg">{t.tiffin.pickup}</h4>
                  <p className="mt-1 text-sm text-bark/70">{t.tiffin.pickupSub}</p>
                </div>
              )}
              {tf.delivery.enabled && (
                <div className="card p-5">
                  <p className="text-sage-dark" aria-hidden>
                    <DeliveryIcon />
                  </p>
                  <h4 className="mt-2 font-heading text-lg">{t.tiffin.deliver}</h4>
                  <p className="mt-1 text-sm text-bark/70">{t.tiffin.deliverSub}</p>
                </div>
              )}
            </Reveal>
            <p className="text-xs text-bark/60">{t.tiffin.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
