"use client";

import { config, mapsEmbedUrl, mapsLink } from "@/lib/config";
import { useLang } from "@/lib/i18n";
import { MapPinIcon, Reveal, SectionHeading } from "./ui";

export default function Location() {
  const { t } = useLang();
  const loc = config.location;
  const exact = loc.showExactAddress && loc.fullAddress;

  return (
    <section id="location" className="section bg-cream/50">
      <div className="container-x grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <SectionHeading center={false} eyebrow={t.location.eyebrow} title={t.location.title} sub={t.location.sub} />
          <Reveal delay={0.1} className="space-y-3 text-bark/80">
            <p className="font-heading text-xl">
              {loc.area}, {loc.city}
            </p>
            <p>
              {loc.state} · {loc.pincode}
            </p>
            {exact && (
              <p>
                <span className="font-medium">{t.location.exact}: </span>
                {loc.fullAddress}
              </p>
            )}
            <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="btn-primary mt-2">
              <MapPinIcon />
              {t.location.directions}
            </a>
          </Reveal>
        </div>
        <Reveal delay={0.15}>
          <div className="overflow-hidden rounded-[2rem] border-8 border-cream shadow-lift">
            <iframe
              title={`${config.business.name} - ${loc.area}, ${loc.city}`}
              src={mapsEmbedUrl}
              className="h-[340px] w-full md:h-[420px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
