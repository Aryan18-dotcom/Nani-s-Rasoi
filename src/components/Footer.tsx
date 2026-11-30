"use client";

import Link from "next/link";
import { config, telHref, telHrefFor } from "@/lib/config";
import { useLang } from "@/lib/i18n";

export default function Footer() {
  const { t } = useLang();
  const year = new Date().getFullYear();
  const ig = config.contact.instagram;
  const fssai = config.business.fssaiNumber;

  return (
    <footer className="border-t border-bark/10 bg-bark text-cream/85">
      <div className="container-x grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-heading text-3xl text-cream">{config.business.name}</p>
          <p className="mt-1 font-hindi text-lg text-sage">{config.business.hindiTagline}</p>
          <p className="mt-3 max-w-sm text-sm text-cream/70">{t.footer.tag}</p>
        </div>

        <nav aria-label={t.footer.explore}>
          <p className="mb-3 text-xs uppercase tracking-[0.2em] text-sage">{t.footer.explore}</p>
          <ul className="space-y-2 text-sm">
            {[
              ["/#sweets", t.nav.sweets],
              ["/#bulk", t.nav.bulk],
              ["/#tiffin", t.nav.tiffin],
              ["/#delivery", t.nav.delivery],
              ["/#about", t.nav.about],
              ["/#inquiry", t.nav.contact],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="transition-colors hover:text-clay">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="mb-3 text-xs uppercase tracking-[0.2em] text-sage">{t.footer.contact}</p>
          <ul className="space-y-2 text-sm">
            <li>
              <a href={telHref} className="hover:text-clay">
                {config.contact.phone}
              </a>
            </li>
            <li>
              <span className="block text-xs text-cream/60">
                {config.contact.additionalPhone.name} · {config.contact.additionalPhone.relationship}
              </span>
              <a href={telHrefFor(config.contact.additionalPhone.phone)} className="hover:text-clay">
                {config.contact.additionalPhone.phone}
              </a>
            </li>
            {config.contact.email && (
              <li>
                <a href={`mailto:${config.contact.email}`} className="break-all hover:text-clay">
                  {config.contact.email}
                </a>
              </li>
            )}
            {ig && (
              <li>
                <a href={`https://instagram.com/${ig}`} target="_blank" rel="noopener noreferrer" className="hover:text-clay">
                  Instagram @{ig}
                </a>
              </li>
            )}
            <li className="text-cream/60">
              {config.location.area}, {config.location.city} {config.location.pincode}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="container-x flex flex-col gap-3 py-5 text-xs text-cream/60 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {config.business.name}. {t.footer.rights}
            {fssai ? ` ${t.footer.fssai} ${fssai}` : ""}
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            <li><Link href="/privacy-policy" className="hover:text-clay">{t.footer.privacy}</Link></li>
            <li><Link href="/terms-and-conditions" className="hover:text-clay">{t.footer.terms}</Link></li>
            <li><Link href="/delivery-policy" className="hover:text-clay">{t.footer.deliveryPolicy}</Link></li>
            <li><Link href="/refund-cancellation-policy" className="hover:text-clay">{t.footer.refund}</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
