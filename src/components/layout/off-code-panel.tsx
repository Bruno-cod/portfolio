"use client";

import { motion } from "framer-motion";
import { Gamepad2, Headphones, type LucideIcon } from "lucide-react";
import { tactile } from "@/components/motion/tactile";
import { cn } from "@/lib/utils";

type Activity = {
  icon: LucideIcon;
  verb: string;
  value: string;
  tone: "accent" | "mint";
  equalizer?: boolean;
};

// Edite aqui seu status atual
const activities: Activity[] = [
  { icon: Headphones, verb: "Ouvindo", value: "Lo-fi Beats", tone: "mint", equalizer: true },
  { icon: Gamepad2, verb: "Jogando", value: "Indie Games", tone: "accent" },
];

/** Mini equalizador em CSS — para com "reduzir movimento". */
function Equalizer() {
  return (
    <span aria-hidden="true" className="ml-auto inline-flex h-3 items-end gap-[2px] pl-2">
      {[0, 0.25, 0.5].map((delay) => (
        <span
          key={delay}
          className="h-full w-[3px] origin-bottom rounded-full bg-mint/80"
          style={{ animation: `eq-bounce 1s ease-in-out ${delay}s infinite` }}
        />
      ))}
    </span>
  );
}

/** Mini painel tátil "Fora do Código" — toque pessoal discreto. */
export function OffCodePanel() {
  return (
    <motion.aside
      {...tactile}
      aria-label="Fora do código"
      className="surface-card w-full max-w-64 p-3 hover:border-border-strong hover:shadow-tactile-hover"
    >
      <p className="px-1 font-mono text-[0.7rem] tracking-wider text-muted uppercase">
        Fora do Código <span aria-hidden="true">🎮</span>
      </p>
      <ul className="mt-2 flex flex-col gap-1">
        {activities.map(({ icon: Icon, verb, value, tone, equalizer }) => (
          <li
            key={verb}
            className="flex items-center gap-2.5 rounded-2xl px-1 py-1 text-sm"
          >
            <span
              className={cn(
                "flex size-7 shrink-0 items-center justify-center rounded-xl",
                tone === "mint" ? "bg-mint-soft text-mint" : "bg-accent-soft text-accent",
              )}
            >
              <Icon className="size-3.5" aria-hidden="true" />
            </span>
            <span className="leading-tight">
              <span className="text-muted">{verb}: </span>
              <span className="text-foreground">{value}</span>
            </span>
            {equalizer && <Equalizer />}
          </li>
        ))}
      </ul>
    </motion.aside>
  );
}
