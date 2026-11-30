"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";

export default function NotFound() {
  const { t } = useLang();
  return (
    <section className="flex min-h-[80vh] items-center justify-center px-5 pt-24 text-center">
      <div>
        <p className="text-6xl" aria-hidden>
          🍯
        </p>
        <h1 className="mt-4 text-4xl md:text-5xl">{t.notFound.title}</h1>
        <p className="mt-3 text-bark/70">{t.notFound.text}</p>
        <Link href="/" className="btn-primary mt-8">
          {t.notFound.cta}
        </Link>
      </div>
    </section>
  );
}
