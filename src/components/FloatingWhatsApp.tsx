"use client";

import { motion } from "framer-motion";
import { config } from "@/lib/config";
import { useLang } from "@/lib/i18n";
import { waLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./ui";

export default function FloatingWhatsApp() {
  const { t } = useLang();
  return (
    <motion.a
      href={waLink(config.contact.whatsapp, t.wa.direct)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.hero.whatsapp}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.5, type: "spring" }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-sage-dark px-4 py-3 text-cream shadow-lift"
    >
      <span className="absolute inset-0 -z-10 animate-radar rounded-full bg-sage-dark/60" aria-hidden />
      <WhatsAppIcon className="h-6 w-6" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm transition-all duration-500 group-hover:max-w-[12rem] group-focus-visible:max-w-[12rem]">{t.hero.whatsapp}</span>
    </motion.a>
  );
}
