"use client";

import { motion } from "framer-motion";
import { config } from "@/lib/config";
import { useLang } from "@/lib/i18n";
import { CheckIcon, Counter, Reveal, SafeImage, SectionHeading } from "./ui";

export default function About() {
  const { t } = useLang();
  const years = config.business.experience.minimumYears;
  const since = config.business.establishedYear;
  const highlights = [t.about.h1, t.about.h2, t.about.h3];

  return (
    <section id="about" className="section bg-cream/50">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2">
        <Reveal className="relative mx-auto w-full max-w-md">
          <div className="relative aspect-square overflow-hidden rounded-[2.5rem] border-8 border-cream shadow-lift [transform:rotate(-2deg)] transition-transform duration-500 hover:[transform:rotate(0deg)]">
            <SafeImage src={config.images.about} alt={config.images.aboutAlt} sizes="(max-width: 1024px) 90vw, 440px" />
          </div>
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", delay: 0.3 }}
            className="absolute -bottom-6 -right-2 flex h-32 w-32 flex-col items-center justify-center rounded-full bg-clay-dark text-center text-cream shadow-lift md:-right-8"
          >
            <span className="font-heading text-4xl font-semibold leading-none">
              <Counter to={years} suffix="+" />
            </span>
            <span className="mt-1 px-3 text-[10px] leading-tight">{t.about.yearsLabel}</span>
          </motion.div>
        </Reveal>

        <div>
          <SectionHeading center={false} eyebrow={t.about.eyebrow} title={t.about.title} />
          <Reveal delay={0.1} className="space-y-4 text-base text-bark/80 md:text-lg">
            <p>{t.about.p1}</p>
            <p>{t.about.p2}</p>
            <p>{t.about.p3}</p>
          </Reveal>
          <Reveal delay={0.2} className="mt-6">
            <p className="font-hindi text-2xl text-sage-dark">{config.business.hindiTagline}</p>
            <p className="mt-1 text-sm text-bark/60">
              — {config.business.owner}
              {since ? ` · ${t.about.since} ${since}` : ""}
            </p>
          </Reveal>
          <ul className="mt-8 flex flex-wrap gap-3">
            {highlights.map((h, i) => (
              <motion.li
                key={h}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.25 + i * 0.1 }}
                className="chip gap-2"
              >
                <span className="text-sage-dark" aria-hidden>
                  <CheckIcon />
                </span>
                {h}
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
