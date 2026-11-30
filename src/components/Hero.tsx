"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { config } from "@/lib/config";
import { useLang } from "@/lib/i18n";
import { waLink } from "@/lib/whatsapp";
import { DecorativeSquiggle, DiyaIcon, SafeImage, WhatsAppIcon } from "./ui";

const wordVariants = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { delay: 0.15 + i * 0.07, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } }),
};

export default function Hero() {
  const { t } = useLang();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const words = t.hero.title.split(" ");
  const accentWords = t.hero.accent.split(" ");

  return (
    <section id="home" ref={ref} className="relative overflow-hidden pb-16 pt-28 md:pb-24 md:pt-36">
      <div className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-sage/25 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-clay/15 blur-3xl" aria-hidden />
      <DecorativeSquiggle className="pointer-events-none absolute left-[42%] top-32 hidden w-36 rotate-6 text-clay/30 lg:block" />

      <div className="container-x grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-bark/15 bg-cream/70 px-4 py-1.5 text-xs font-medium text-bark/80"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-sage-dark" aria-hidden />
            {t.hero.eyebrow}
          </motion.p>

          <h1 className="text-4xl leading-[1.1] sm:text-5xl md:text-6xl lg:text-7xl">
            {words.map((w, i) => (
              <motion.span key={`${w}-${i}`} custom={i} variants={wordVariants} initial="hidden" animate="show" className="mr-[0.25em] inline-block">
                {w}
              </motion.span>
            ))}
            <br />
            {accentWords.map((w, i) => (
              <motion.span
                key={`${w}-${i}`}
                custom={words.length + i}
                variants={wordVariants}
                initial="hidden"
                animate="show"
                className="mr-[0.25em] inline-block italic text-clay-dark"
              >
                {w}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="mt-5 font-hindi text-xl text-sage-dark md:text-2xl"
          >
            {config.business.hindiTagline}
          </motion.p>

          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }} className="mt-5 max-w-xl text-base text-bark/80 md:text-lg">
            {t.hero.sub}
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 }} className="mt-8 flex flex-wrap gap-3">
            <a href="#sweets" className="btn-primary">
              {t.hero.orderSweets}
            </a>
            <a href="#tiffin" className="btn-ghost">
              {t.hero.viewTiffin}
            </a>
            <a href={waLink(config.contact.whatsapp, t.wa.direct)} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <WhatsAppIcon className="h-4 w-4 text-sage-dark" />
              {t.hero.whatsapp}
            </a>
          </motion.div>
        </div>

        <motion.div style={{ y: imgY }} className="relative mx-auto w-full max-w-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[2rem] border-8 border-cream shadow-lift"
          >
            <SafeImage src={config.images.hero} alt={config.images.heroAlt} priority sizes="(max-width: 1024px) 90vw, 440px" className="transition-transform duration-[1500ms] hover:scale-105" />
          </motion.div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
            className="absolute -left-4 bottom-10 rounded-2xl bg-cream px-4 py-3 shadow-lift"
          >
            <p className="text-[10px] uppercase tracking-widest text-clay-dark">{t.hero.signature}</p>
            <p className="font-heading text-sm font-semibold">{config.business.speciality}</p>
          </motion.div>

          <div className="absolute -right-5 -top-5 h-28 w-28 md:-right-8 md:-top-8 md:h-32 md:w-32">
            <svg viewBox="0 0 120 120" className="h-full w-full animate-spin-slow" aria-hidden>
              <defs>
                <path id="ring" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
              </defs>
              <circle cx="60" cy="60" r="56" fill="#A3A58A" />
              <text fontSize="9.5" fill="#F5F0E6" letterSpacing="2.2" fontWeight="500">
                <textPath href="#ring">{t.hero.badge.repeat(2)}</textPath>
              </text>
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-cream" aria-hidden>
              <DiyaIcon className="h-7 w-7" />
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
