import { createElement } from "react";
import { ICONS } from "@/lib/icons";
import type { IconName } from "@/types/portfolio";

interface DynamicIconProps {
  name: IconName;
  className?: string;
  strokeWidth?: number;
}

/** Merender ikon Lucide berdasarkan nama yang ditulis di `portfolioData.ts`. */
export function DynamicIcon({ name, className = "size-5", strokeWidth = 2.25 }: DynamicIconProps) {
  return createElement(ICONS[name], { className, strokeWidth, "aria-hidden": true });
}
