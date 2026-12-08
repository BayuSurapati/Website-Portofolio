"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, Mail } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Toast, type ToastState } from "@/components/Toast";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { usePortfolio } from "@/context/LanguageContext";
import { offsetShadow, pressable, revealViewport, springUp, staggerContainer } from "@/lib/motion";

const TOAST_DURATION_MS = 2600;

/** Menyalin teks ke clipboard, dengan cadangan untuk browser lama / konteks non-HTTPS. */
async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Lanjut ke metode cadangan di bawah.
  }

  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const succeeded = document.execCommand("copy");
    document.body.removeChild(textarea);
    return succeeded;
  } catch {
    return false;
  }
}

export function Contact() {
  const { content } = usePortfolio();
  const contact = content.contact;
  const [toast, setToast] = useState<ToastState | null>(null);
  const [copied, setCopied] = useState(false);
  const toastCounter = useRef(0);

  // Sembunyikan toast & status "tersalin" setelah beberapa detik.
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => {
      setToast(null);
      setCopied(false);
    }, TOAST_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const handleCopy = async () => {
    const success = await copyToClipboard(contact.email);
    toastCounter.current += 1;
    setCopied(success);
    setToast({
      id: toastCounter.current,
      message: success ? contact.toastCopied : contact.toastCopyFailed,
      variant: success ? "success" : "error",
    });
  };

  return (
    <Section id="contact">
      <SectionHeading heading={contact.heading} />

      <Reveal>
        <div
          className="card-brutal relative mx-auto max-w-4xl overflow-hidden bg-sun p-6 sm:p-10 md:p-14"
          style={{ boxShadow: offsetShadow(10) }}
        >
          <div aria-hidden="true" className="pointer-events-none absolute -top-16 -right-16 size-56 rounded-full border-[2.5px] border-ink bg-pink" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-12 -left-10 size-40 rotate-12 rounded-[2rem] border-[2.5px] border-ink bg-sky" />

          <motion.div
            className="relative flex flex-col items-center gap-8 text-center"
            variants={staggerContainer(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={revealViewport}
          >
            <motion.div variants={springUp} className="flex w-full flex-col items-center gap-3">
              <span className="text-sm font-extrabold tracking-[0.16em] uppercase">{contact.emailCaption}</span>
              <p className="w-full rounded-2xl border-[2.5px] border-ink bg-paper px-5 py-4 font-display text-xl font-extrabold break-all shadow-brutal-sm sm:w-auto md:text-3xl">
                {contact.email}
              </p>
            </motion.div>

            <motion.div variants={springUp} className="flex flex-wrap justify-center gap-4">
              <motion.button
                type="button"
                onClick={() => void handleCopy()}
                className="inline-flex min-w-44 cursor-pointer items-center justify-center gap-2 rounded-full border-[2.5px] border-ink bg-ink px-6 py-3.5 font-bold text-cream"
                style={{ boxShadow: offsetShadow(4) }}
                {...pressable(4)}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={copied ? "copied" : "copy"}
                    className="inline-flex items-center gap-2"
                    initial={{ y: 12, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -12, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    {copied ? (
                      <Check className="size-5" strokeWidth={3} aria-hidden="true" />
                    ) : (
                      <Copy className="size-5" strokeWidth={2.5} aria-hidden="true" />
                    )}
                    {copied ? contact.copiedLabel : contact.copyEmailLabel}
                  </motion.span>
                </AnimatePresence>
              </motion.button>

              <motion.a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-2 rounded-full border-[2.5px] border-ink bg-paper px-6 py-3.5 font-bold"
                style={{ boxShadow: offsetShadow(4) }}
                {...pressable(4)}
              >
                <Mail className="size-5" strokeWidth={2.5} aria-hidden="true" />
                {contact.sendEmailLabel}
              </motion.a>
            </motion.div>

            <motion.div variants={springUp} className="flex flex-col items-center gap-4">
              <span className="text-sm font-extrabold tracking-[0.16em] uppercase">{contact.socialTitle}</span>
              <ul className="flex flex-wrap justify-center gap-3">
                {contact.socials.map((social, index) => (
                  <li key={`item-${index}`}>
                    <motion.a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border-[2.5px] border-ink bg-paper px-4 py-2.5 text-sm font-extrabold"
                      style={{ boxShadow: offsetShadow(3) }}
                      {...pressable(3)}
                    >
                      <DynamicIcon name={social.icon} className="size-4" strokeWidth={2.5} />
                      {social.label}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </Reveal>

      <Toast toast={toast} />
    </Section>
  );
}
