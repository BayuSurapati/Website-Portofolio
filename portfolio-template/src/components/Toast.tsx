"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CircleAlert, PartyPopper } from "lucide-react";
import { createPortal } from "react-dom";
import { useIsClient } from "@/hooks/useIsClient";
import { offsetShadow } from "@/lib/motion";

export interface ToastState {
  /** ID unik agar toast beranimasi ulang meski pesannya sama. */
  id: number;
  message: string;
  variant: "success" | "error";
}

interface ToastProps {
  toast: ToastState | null;
}

/** Notifikasi toast beranimasi di bagian bawah layar. */
export function Toast({ toast }: ToastProps) {
  const isClient = useIsClient();
  if (!isClient) return null;

  return createPortal(
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-[120] flex justify-center px-4">
      <AnimatePresence mode="popLayout">
        {toast && (
          <motion.div
            key={toast.id}
            role="status"
            className={`flex items-center gap-3 rounded-full border-[2.5px] border-ink px-5 py-3 font-bold ${
              toast.variant === "success" ? "bg-mint" : "bg-pink"
            }`}
            style={{ boxShadow: offsetShadow(5) }}
            initial={{ opacity: 0, y: 60, scale: 0.6, rotate: -6 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, y: 30, scale: 0.8, rotate: 4 }}
            transition={{ type: "spring", stiffness: 420, damping: 22 }}
          >
            <motion.span
              initial={{ rotate: -40, scale: 0 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 500, damping: 12, delay: 0.1 }}
              className="grid size-8 place-items-center rounded-full border-2 border-ink bg-paper"
            >
              {toast.variant === "success" ? (
                <PartyPopper className="size-4" strokeWidth={2.5} aria-hidden="true" />
              ) : (
                <CircleAlert className="size-4" strokeWidth={2.5} aria-hidden="true" />
              )}
            </motion.span>
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>,
    document.body,
  );
}
