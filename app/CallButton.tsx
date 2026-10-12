import type { ReactNode } from "react";
import { IconPhone } from "./icons";
import { SITE } from "@/lib/site";

type Props = {
  children?: ReactNode;
  variant?: "solid" | "outline";
  size?: "md" | "lg";
  className?: string;
  showIcon?: boolean;
};

// One tap-to-call button used everywhere. Min height 48px for comfortable touch.
export default function CallButton({
  children = "โทรสั่งน้ำแข็ง",
  variant = "solid",
  size = "md",
  className = "",
  showIcon = true,
}: Props) {
  const base =
    "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full font-semibold transition-colors";
  const sizes = size === "lg" ? "px-8 py-3.5 text-lg" : "px-6 py-3 text-base";
  const look =
    variant === "solid"
      ? "bg-brand text-white hover:bg-brand-dark"
      : "border border-brand text-brand hover:bg-brand hover:text-white";
  return (
    <a href={`tel:${SITE.phoneIntl}`} className={`${base} ${sizes} ${look} ${className}`}>
      {showIcon && <IconPhone size={size === "lg" ? 22 : 20} />}
      {children}
    </a>
  );
}
