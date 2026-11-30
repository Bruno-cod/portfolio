"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { tactile } from "@/components/motion/tactile";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md";

const base =
  "inline-flex items-center justify-center gap-2 rounded-2xl font-medium select-none disabled:pointer-events-none disabled:opacity-50";

// primary/secondary = botões de fliperama (degrau 3D que afunda no clique)
const variants: Record<Variant, string> = {
  primary:
    "arcade-press [--press-color:var(--accent-depth)] bg-accent text-accent-foreground hover:bg-accent-hover",
  secondary:
    "arcade-press border border-border-strong bg-surface text-foreground hover:bg-surface-raised",
  ghost: "text-muted transition-colors hover:bg-surface-raised hover:text-foreground",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm [--press-depth:3px]",
  md: "h-12 px-6 text-[0.95rem]",
};

export function buttonClasses(variant: Variant = "primary", size: Size = "md") {
  return cn(base, variants[variant], sizes[size]);
}

type ButtonLinkProps = HTMLMotionProps<"a"> & { variant?: Variant; size?: Size };

/** Link com aparência de botão + micro-interação tátil (whileTap scale 0.98). */
export function ButtonLink({ variant = "primary", size = "md", className, ...props }: ButtonLinkProps) {
  return <motion.a {...tactile} className={cn(buttonClasses(variant, size), className)} {...props} />;
}

type ButtonProps = HTMLMotionProps<"button"> & { variant?: Variant; size?: Size };

export function Button({ variant = "primary", size = "md", className, type = "button", ...props }: ButtonProps) {
  return (
    <motion.button
      {...tactile}
      type={type}
      className={cn(buttonClasses(variant, size), className)}
      {...props}
    />
  );
}
