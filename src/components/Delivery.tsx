"use client";

import { motion } from "framer-motion";
import { config } from "@/lib/config";
import { useLang } from "@/lib/i18n";
import { HomeIcon, MealIcon, Reveal, SectionHeading, SweetsIcon } from "./ui";

export default function Delivery() {
  const { t } = useLang();
  const km = config.delivery.sweets.freeWithinKm;

  return (
    <section id="delivery" className="section">
      <div className="container-x">
        <SectionHeading eyebrow={t.delivery.eyebrow} title={t.delivery.title} />

        <div className="grid items-center gap-10 lg:grid-cols-2">
          {/* Radar */}
          <Reveal className="relative mx-auto flex aspect-square w-full max-w-sm items-center justify-center" >
            <div aria-hidden className="absolute inset-0 rounded-full border border-dashed border-sage-dark/50" />
            <div aria-hidden className="absolute inset-[18%] rounded-full bg-sage/20" />
            {[0, 1.1, 2.2].map((d) => (
              <span key={d} aria-hidden className="absolute inset-[30%] animate-radar rounded-full border-2 border-clay/50" style={{ animationDelay: `${d}s` }} />
            ))}
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", delay: 0.3 }}
              className="relative z-10 flex h-24 w-24 flex-col items-center justify-center rounded-full bg-clay-dark text-center text-cream shadow-lift"
            >
              <span aria-hidden>
                <HomeIcon />
              </span>
              <span className="px-2 text-[10px] leading-tight">{t.delivery.you}</span>
            </motion.div>
            <span className="absolute bottom-2 right-3 rounded-full bg-cream px-3 py-1 text-xs font-medium shadow-soft">
              {km} km
            </span>
          </Reveal>

          <div className="grid gap-5">
            <Reveal delay={0.1} className="card p-6">
              <p className="text-clay-dark" aria-hidden>
                <SweetsIcon className="h-8 w-8" />
              </p>
              <h3 className="mt-2 text-2xl">{t.delivery.sweetsTitle}</h3>
              <p className="mt-2 text-lg">
                {t.delivery.freeWithin} <strong className="font-heading text-clay-dark">{km} {t.delivery.km}</strong>
              </p>
              <p className="mt-1 text-sm text-bark/70">{t.delivery.beyond}</p>
            </Reveal>
            <Reveal delay={0.2} className="card p-6">
              <p className="text-sage-dark" aria-hidden>
                <MealIcon className="h-8 w-8" />
              </p>
              <h3 className="mt-2 text-2xl">{t.delivery.tiffinTitle}</h3>
              <p className="mt-2 text-sm text-bark/75">{t.delivery.tiffinText}</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
