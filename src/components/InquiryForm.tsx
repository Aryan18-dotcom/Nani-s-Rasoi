"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { config } from "@/lib/config";
import { localized } from "@/lib/dictionaries";
import { useLang } from "@/lib/i18n";
import { waLink } from "@/lib/whatsapp";
import { SectionHeading, WhatsAppIcon, type PrefillDetail } from "./ui";

type FormType = "sweets" | "bulk" | "tiffin" | "other";
type Status = "idle" | "sending" | "success" | "error" | "rate";

const TYPES: FormType[] = ["sweets", "bulk", "tiffin", "other"];

export default function InquiryForm() {
  const { t, lang } = useLang();
  const formRef = useRef<HTMLFormElement>(null);
  const [type, setType] = useState<FormType>("sweets");
  const [items, setItems] = useState("");
  const [selectedItemIds, setSelectedItemIds] = useState<string[]>([]);
  const [area, setArea] = useState("");
  const [locationStatus, setLocationStatus] = useState<"idle" | "locating" | "success" | "error" | "denied">("idle");
  const [status, setStatus] = useState<Status>("idle");
  const [fieldError, setFieldError] = useState<"" | "name" | "phone">("");
  const [link, setLink] = useState<string | null>(null);
  const [delivered, setDelivered] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      const d = (e as CustomEvent<PrefillDetail>).detail;
      if (d.type) {
        setType(d.type);
        setItems(d.items ?? "");
      } else if (d.items !== undefined) {
        setItems(d.items);
      }
      setSelectedItemIds([]);
      setStatus("idle");
    };
    window.addEventListener("prefill-inquiry", handler);
    return () => window.removeEventListener("prefill-inquiry", handler);
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => String(fd.get(k) ?? "").trim();
    const name = get("name");
    const phone = get("phone").replace(/[\s-]/g, "");

    if (name.length < 2) return setFieldError("name");
    if (!/^(\+?91|0)?[6-9]\d{9}$/.test(phone)) return setFieldError("phone");
    setFieldError("");
    setStatus("sending");

    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          type,
          items: [...selectedItemLabels, get("items")].filter(Boolean).join(", "),
          quantity: get("quantity"),
          date: get("date"),
          area: get("area"),
          message: get("message"),
          website: get("website"), // honeypot
          lang,
        }),
      });
      if (res.status === 429) return setStatus("rate");
      const data = await res.json();
      if (!res.ok || !data.ok) {
        if (res.status === 422) setFieldError(data?.issues?.phone ? "phone" : "name");
        return setStatus(res.status === 422 ? "idle" : "error");
      }
      setLink(data.waLink);
      setDelivered(Boolean(data.delivered));
      setStatus("success");
      if (data.waLink) window.open(data.waLink, "_blank", "noopener,noreferrer");
    } catch {
      setStatus("error");
    }
  }

  function reset() {
    formRef.current?.reset();
    setItems("");
    setSelectedItemIds([]);
    setArea("");
    setLocationStatus("idle");
    setLink(null);
    setStatus("idle");
  }

  function useCurrentLocation() {
    if (!navigator.geolocation) {
      setLocationStatus("error");
      return;
    }

    setLocationStatus("locating");
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setArea(`${coords.latitude.toFixed(5)}, ${coords.longitude.toFixed(5)}`);
        setLocationStatus("success");
      },
      (error) => setLocationStatus(error.code === error.PERMISSION_DENIED ? "denied" : "error"),
      { enableHighAccuracy: false, maximumAge: 60_000, timeout: 10_000 }
    );
  }

  const itemOptions =
    type === "sweets"
      ? config.products.items.filter((item) => item.available).map((item) => ({ id: item.id, label: localized(item, lang) }))
      : type === "bulk"
        ? config.bulkOrders.menuItems.map((item) => ({ id: item.id, label: localized(item, lang) }))
        : type === "tiffin"
          ? [
              ...config.tiffin.foodStyles.map((style) => ({ id: `style:${style}`, label: t.tiffin.styleNames[style] ?? style })),
              ...config.tiffin.specials.map((item) => ({ id: item.id, label: localized(item, lang) })),
            ]
          : [];
  const selectedItemLabels = itemOptions.filter((option) => selectedItemIds.includes(option.id)).map((option) => option.label);
  const itemLabel =
    type === "sweets" ? t.form.sweetsItems : type === "bulk" ? t.form.bulkItems : type === "tiffin" ? t.form.tiffinItems : t.form.otherDetails;
  const directText = t.wa.direct;

  return (
    <section id="inquiry" className="section">
      <div className="container-x">
        <SectionHeading eyebrow={t.form.eyebrow} title={t.form.title} sub={t.form.sub} />

        <div className="card mx-auto max-w-3xl p-6 md:p-10">
          <AnimatePresence mode="wait">
            {status === "success" ? (
              <motion.div key="ok" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="py-6 text-center" role="status">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", delay: 0.1 }}
                  className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-sage text-4xl text-cream"
                  aria-hidden
                >
                  ✓
                </motion.div>
                <h3 className="text-2xl">{t.form.success}</h3>
                <p className="mt-2 text-bark/75">{delivered ? t.form.delivered : t.form.successSub}</p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  {link && (
                    <a href={link} target="_blank" rel="noopener noreferrer" className="btn-primary">
                      <WhatsAppIcon className="h-4 w-4" />
                      {t.form.openWa}
                    </a>
                  )}
                  <button type="button" onClick={reset} className="btn-ghost">
                    {t.form.another}
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.form key="form" ref={formRef} onSubmit={onSubmit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid gap-5">
                <fieldset>
                  <legend className="mb-2 text-sm font-medium">{t.form.type}</legend>
                  <div className="flex flex-wrap gap-2">
                    {TYPES.map((k) => (
                      <button
                        key={k}
                        type="button"
                        aria-pressed={type === k}
                        onClick={() => {
                          setType(k);
                          setItems("");
                          setSelectedItemIds([]);
                          setStatus("idle");
                        }}
                        className={`chip ${type === k ? "!border-clay-dark !bg-clay-dark !text-cream" : ""}`}
                      >
                        {t.form.types[k]}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="grid gap-1.5 text-sm font-medium">
                    {t.form.name}
                    <input name="name" required maxLength={80} autoComplete="name" className={`field ${fieldError === "name" ? "!border-red-700/60" : ""}`} aria-invalid={fieldError === "name"} />
                    {fieldError === "name" && <span className="text-xs font-normal text-red-800">{t.form.errName}</span>}
                  </label>
                  <label className="grid gap-1.5 text-sm font-medium">
                    {t.form.phone}
                    <input name="phone" type="tel" inputMode="tel" required maxLength={16} autoComplete="tel" placeholder="98XXXXXXXX" className={`field ${fieldError === "phone" ? "!border-red-700/60" : ""}`} aria-invalid={fieldError === "phone"} />
                    {fieldError === "phone" && <span className="text-xs font-normal text-red-800">{t.form.errPhone}</span>}
                  </label>
                </div>

                {itemOptions.length > 0 && (
                  <div className="grid gap-1.5 text-sm font-medium">
                    <span>{itemLabel}</span>
                    <details className="group relative">
                      <summary className="field flex cursor-pointer list-none items-center justify-between">
                        <span>{selectedItemIds.length ? `${selectedItemIds.length} ${t.form.selected}` : t.form.selectItems}</span>
                        <span aria-hidden>▾</span>
                      </summary>
                      <div className="absolute z-20 mt-1 max-h-56 w-full overflow-y-auto rounded-xl border border-bark/10 bg-cream p-2 shadow-lift">
                        {itemOptions.map((option) => (
                          <label key={option.id} className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-2 font-normal hover:bg-sand/70">
                            <input
                              type="checkbox"
                              checked={selectedItemIds.includes(option.id)}
                              onChange={() =>
                                setSelectedItemIds((current) =>
                                  current.includes(option.id)
                                    ? current.filter((id) => id !== option.id)
                                    : [...current, option.id]
                                )
                              }
                              className="accent-clay-dark"
                            />
                            {option.label}
                          </label>
                        ))}
                      </div>
                    </details>
                  </div>
                )}

                <label className="grid gap-1.5 text-sm font-medium">
                  {itemOptions.length > 0 ? t.form.otherItems : t.form.otherDetails}
                  <input name="items" value={items} onChange={(e) => setItems(e.target.value)} maxLength={200} className="field" />
                </label>

                <div className="grid gap-5 sm:grid-cols-3">
                  <label className="grid gap-1.5 text-sm font-medium">
                    {t.form.quantity}
                    <input name="quantity" maxLength={80} className="field" />
                  </label>
                  <label className="grid gap-1.5 text-sm font-medium">
                    {t.form.date}
                    <input name="date" type="date" className="field" />
                  </label>
                  <div className="grid gap-1.5 text-sm font-medium">
                    <label htmlFor="area">{t.form.area}</label>
                    <input
                      id="area"
                      name="area"
                      value={area}
                      onChange={(e) => {
                        setArea(e.target.value);
                        setLocationStatus("idle");
                      }}
                      maxLength={120}
                      className="field"
                    />
                    <button type="button" onClick={useCurrentLocation} disabled={locationStatus === "locating"} className="justify-self-start text-xs font-medium text-sage-dark underline-offset-4 hover:underline disabled:opacity-60">
                      {locationStatus === "locating" ? t.form.locating : t.form.currentLocation}
                    </button>
                    {locationStatus !== "idle" && locationStatus !== "locating" && (
                      <span role={locationStatus === "success" ? "status" : "alert"} className={`text-xs font-normal ${locationStatus === "success" ? "text-sage-dark" : "text-red-800"}`}>
                        {locationStatus === "success"
                          ? t.form.locationSuccess
                          : locationStatus === "denied"
                            ? t.form.locationPermissionDenied
                            : t.form.locationError}
                      </span>
                    )}
                  </div>
                </div>

                <label className="grid gap-1.5 text-sm font-medium">
                  {t.form.message}
                  <textarea name="message" rows={4} maxLength={1000} className="field resize-y" />
                </label>

                {/* Honeypot, hidden from people and screen readers */}
                <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                  <label>
                    Website
                    <input name="website" tabIndex={-1} autoComplete="off" />
                  </label>
                </div>

                {(status === "error" || status === "rate") && (
                  <p role="alert" className="rounded-2xl bg-red-800/10 px-4 py-3 text-sm text-red-900">
                    {status === "rate" ? t.form.errRate : t.form.errGeneric}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-4">
                  <button type="submit" disabled={status === "sending"} className="btn-primary disabled:opacity-60">
                    {status === "sending" ? t.form.sending : t.form.send}
                  </button>
                  <a href={waLink(config.contact.whatsapp, directText)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-medium text-sage-dark underline-offset-4 hover:underline">
                    <WhatsAppIcon className="h-4 w-4" />
                    {t.form.direct}
                  </a>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
