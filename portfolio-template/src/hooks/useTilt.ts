"use client";

import { useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "framer-motion";
import type { PointerEvent } from "react";

interface TiltResult {
  rotateX: MotionValue<number>;
  rotateY: MotionValue<number>;
  onPointerMove: (event: PointerEvent<HTMLElement>) => void;
  onPointerLeave: () => void;
}

/** Efek kemiringan (tilt) halus mengikuti posisi kursor. */
export function useTilt(maxDegrees = 6): TiltResult {
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const spring = { stiffness: 220, damping: 18, mass: 0.5 };
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [maxDegrees, -maxDegrees]), spring);
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-maxDegrees, maxDegrees]), spring);

  const onPointerMove = (event: PointerEvent<HTMLElement>): void => {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const onPointerLeave = (): void => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return { rotateX, rotateY, onPointerMove, onPointerLeave };
}
