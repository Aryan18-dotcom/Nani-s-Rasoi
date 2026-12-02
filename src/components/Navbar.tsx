"use client";

import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { config } from "@/lib/config";
import { useLang } from "@/lib/i18n";
import type { Lang } from "@/lib/dictionaries";
import logo from "@/app/logo.svg";

const LANGS: { code: Lang; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "hi", label: "हि" },
  { code: "gu", label: "ગુ" },
];

function LanguageSwitcher() {
  const { lang, setLang, t } = useLang();
  return (
    <div role="group" aria-label={t.lang.label} className="relative flex rounded-full border border-bark/15 bg-cream/70 p-1">
      {LANGS.map((l) => (
        <button
          key={l.code}
          type="button"
          onClick={() => setLang(l.code)}
          aria-pressed={lang === l.code}
          className="relative z-10 min-w-9 rounded-full px-2.5 py-1 text-xs font-medium transition-colors"
        >
          {lang === l.code && (
            <motion.span
              layoutId="lang-pill"
              className="absolute inset-0 -z-10 rounded-full bg-clay-dark"
              transition={{ type: "spring", stiffness: 400, damping: 32 }}
            />
          )}
          <span className={lang === l.code ? "text-cream" : "text-bark"}>{l.label}</span>
        </button>
      ))}
    </div>
  );
}

export default function Navbar() {
  const { t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "/#sweets", label: t.nav.sweets },
    { href: "/#bulk", label: t.nav.bulk },
    { href: "/#tiffin", label: t.nav.tiffin },
    { href: "/#delivery", label: t.nav.delivery },
    { href: "/#about", label: t.nav.about },
    { href: "/#inquiry", label: t.nav.contact },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "border-b border-bark/10 bg-sand/85 shadow-soft backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-full focus:bg-clay-dark focus:px-4 focus:py-2 focus:text-cream"
      >
        {t.nav.skip}
      </a>
      <div className="container-x flex h-16 items-center justify-between gap-4 md:h-20">
        <Link href="/" className="group flex items-center gap-2 leading-none" aria-label={config.business.name}>
          <Image src={logo} alt="" width={48} height={48} priority className="h-10 w-10 md:h-12 md:w-12" />
          <span className="flex flex-col font-heading text-xl font-semibold md:text-2xl">
            <span>
              Nani&apos;s <span className="text-clay transition-colors group-hover:text-clay-dark">Rasoi</span>
            </span>
            <span className="mt-1 font-hindi text-[11px] font-normal text-bark/60">{config.business.hindiTagline}</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="group relative rounded-full px-3 py-2 text-sm text-bark/85 transition-colors hover:text-clay-dark"
            >
              {l.label}
              <span className="absolute inset-x-3 bottom-1 h-px origin-left scale-x-0 bg-clay transition-transform duration-300 group-hover:scale-x-100" />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <button
            type="button"
            className="relative h-10 w-10 rounded-full border border-bark/15 bg-cream/70 lg:hidden"
            aria-label={open ? t.nav.close : t.nav.menu}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className={`absolute left-1/2 top-[15px] h-0.5 w-5 -translate-x-1/2 bg-bark transition ${open ? "translate-y-[5px] rotate-45" : ""}`} />
            <span className={`absolute left-1/2 top-[25px] h-0.5 w-5 -translate-x-1/2 bg-bark transition ${open ? "-translate-y-[5px] -rotate-45" : ""}`} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-bark/10 bg-sand/95 backdrop-blur-md lg:hidden"
          >
            <ul className="container-x flex flex-col py-3">
              {links.map((l, i) => (
                <motion.li key={l.href} initial={{ x: -12, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: i * 0.05 }}>
                  <Link href={l.href} onClick={() => setOpen(false)} className="block border-b border-bark/10 py-3 font-heading text-lg">
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>

      <motion.div style={{ scaleX: progress }} className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-clay" aria-hidden />
    </header>
  );
}
