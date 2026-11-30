"use client";

import Image from "next/image";
import { animate, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

/* ---------- Reveal on scroll ---------- */
export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ---------- Image with graceful fallback ---------- */
export function SafeImage({
  src,
  alt,
  className = "",
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
}: {
  src?: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(!src);
  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-cream via-sand to-sage/40"
      >
        <svg viewBox="0 0 64 64" className="h-1/3 w-1/3 text-clay/60" fill="currentColor" aria-hidden>
          <circle cx="32" cy="34" r="20" />
          <circle cx="26" cy="28" r="3" fill="#f5f0e6" opacity=".5" />
          <circle cx="38" cy="38" r="2.5" fill="#f5f0e6" opacity=".4" />
          <circle cx="30" cy="42" r="2" fill="#f5f0e6" opacity=".4" />
        </svg>
      </div>
    );
  }
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={`object-cover ${className}`}
      onError={() => setFailed(true)}
    />
  );
}

/* ---------- Animated counter ---------- */
export function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, { duration: 1.6, ease: "easeOut", onUpdate: (v) => setN(Math.round(v)) });
    return () => controls.stop();
  }, [inView, to]);
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

/* ---------- Section heading ---------- */
export function SectionHeading({
  eyebrow,
  title,
  sub,
  center = true,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  center?: boolean;
}) {
  return (
    <Reveal className={center ? "mx-auto mb-12 max-w-2xl text-center" : "mb-10 max-w-2xl"}>
      <p className="mb-3 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-clay-dark">
        <span className="h-px w-6 bg-clay/60" aria-hidden />
        {eyebrow}
        <span className={`h-px w-6 bg-clay/60 ${center ? "" : "hidden"}`} aria-hidden />
      </p>
      <h2 className="text-3xl leading-tight md:text-5xl">{title}</h2>
      {sub && <p className="mt-4 text-base text-bark/75 md:text-lg">{sub}</p>}
    </Reveal>
  );
}

/* ---------- Helpers for cross-section prefill ---------- */
export type PrefillDetail = { type?: "sweets" | "bulk" | "tiffin" | "other"; items?: string };

export function prefillInquiry(detail: PrefillDetail) {
  window.dispatchEvent(new CustomEvent<PrefillDetail>("prefill-inquiry", { detail }));
  document.getElementById("inquiry")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export const WhatsAppIcon = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
    <path d="M17.5 14.4c-.3-.15-1.7-.85-2-.95-.27-.1-.47-.15-.67.15-.2.3-.77.95-.94 1.15-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.8h-.01a9.9 9.9 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.9 9.9 0 0 1-1.52-5.27c0-5.46 4.45-9.9 9.92-9.9 2.65 0 5.14 1.03 7.01 2.9a9.84 9.84 0 0 1 2.9 7.01c0 5.46-4.45 9.9-9.93 9.9zM20.1 3.9A11.8 11.8 0 0 0 12.05.5C5.5.5.17 5.83.17 12.38c0 2.1.55 4.14 1.59 5.95L.06 23.5l5.3-1.39a11.8 11.8 0 0 0 5.68 1.45h.01c6.55 0 11.88-5.33 11.88-11.88 0-3.17-1.23-6.15-3.48-8.38z" />
  </svg>
);

export function HomeIcon({ className = "h-6 w-6" }: { className?: string }) {
  return <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m3 10 9-7 9 7" /><path d="M5 9v12h14V9M9 21v-7h6v7" /></svg>;
}

export function MealIcon({ className = "h-6 w-6" }: { className?: string }) {
  return <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M4 13h16a8 8 0 0 1-16 0Z" /><path d="M7 9c.4-1.2 1.2-1.8 2.2-1.8M12 8c.3-1.1 1-1.7 2-1.9M17 9c.2-.7.6-1.2 1.2-1.5" /><path d="M3 21h18" /></svg>;
}

export function DeliveryIcon({ className = "h-6 w-6" }: { className?: string }) {
  return <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><circle cx="6" cy="17" r="2.5" /><circle cx="18" cy="17" r="2.5" /><path d="m6 17 4-7h4l4 7M10 10l2 7m-2-7H8m6 0 2-3h3" /><path d="M4 8h3" /></svg>;
}

export function MapPinIcon({ className = "h-4 w-4" }: { className?: string }) {
  return <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>;
}

export function SweetsIcon({ className = "h-6 w-6" }: { className?: string }) {
  return <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 3 21 8v8l-9 5-9-5V8l9-5Z" /><path d="m3.5 8.2 8.5 4.9 8.5-4.9M12 13v8" /><path d="M9 6.3 17.5 11" /></svg>;
}

export function EventIcon({ className = "h-6 w-6" }: { className?: string }) {
  return <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><rect x="3.5" y="5" width="17" height="16" rx="2.5" /><path d="M7.5 3v4M16.5 3v4M3.5 10h17m-12 4 1.5 1.5 3.5-3.5" /></svg>;
}

export function DiyaIcon({ className = "h-7 w-7" }: { className?: string }) {
  return <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 3c2 2.1 2.1 4.2 0 6.2C9.9 7.1 10 5 12 3Z" /><path d="M4 13c1.7 3.6 4.3 5.4 8 5.4s6.3-1.8 8-5.4H4Z" /><path d="M7 21h10" /></svg>;
}

export function CheckIcon({ className = "h-4 w-4" }: { className?: string }) {
  return <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m5 12 4 4L19 6" /></svg>;
}

export function SparkleIcon({ className = "h-4 w-4" }: { className?: string }) {
  return <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m12 2 1.8 7.2L21 12l-7.2 1.8L12 21l-1.8-7.2L3 12l7.2-2.8L12 2Z" /><path d="m19 2 .7 2.3L22 5l-2.3.7L19 8l-.7-2.3L16 5l2.3-.7L19 2Z" /></svg>;
}

export function DecorativeSquiggle({ className = "" }: { className?: string }) {
  return <svg viewBox="0 0 140 40" className={className} fill="none" aria-hidden focusable="false"><path d="M2 25c15-21 25 15 40-3S63 8 75 22s22 12 31-2 19-16 32-1" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>;
}
