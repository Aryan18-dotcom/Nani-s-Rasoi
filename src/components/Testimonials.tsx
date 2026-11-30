"use client";

import { config } from "@/lib/config";
import { useLang } from "@/lib/i18n";
import { Reveal, SectionHeading } from "./ui";

type Testimonial = { name: string; text: string; place?: string };

export default function Testimonials() {
  const { t } = useLang();
  const list = config.testimonials as unknown as Testimonial[];
  if (!list || list.length === 0) return null;

  return (
    <section className="section bg-cream/50">
      <div className="container-x">
        <SectionHeading eyebrow={t.testimonials.eyebrow} title={t.testimonials.title} />
        <div className="grid gap-6 md:grid-cols-3">
          {list.map((x, i) => (
            <Reveal key={`${x.name}-${i}`} delay={i * 0.08} className="card p-6">
              <p className="text-3xl text-clay" aria-hidden>
                “
              </p>
              <p className="text-bark/80">{x.text}</p>
              <p className="mt-4 text-sm font-medium">
                {x.name}
                {x.place ? <span className="font-normal text-bark/60"> · {x.place}</span> : null}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
