"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navItems, sectionIds, siteConfig, type SectionId } from "@/config/site";
import { useScrollSpy } from "@/hooks/use-scroll-spy";
import { tactile } from "@/components/motion/tactile";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { active, lockTo } = useScrollSpy(sectionIds);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Barra de XP: progresso da rolagem da página (com mola para suavizar)
  const { scrollYProgress } = useScroll();
  const xp = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 });
  const level = sectionIds.indexOf(active) + 1;

  // Borda/blur ficam mais evidentes depois que o usuário começa a rolar
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Fecha o menu mobile com Esc
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // O <a href="#id"> faz a rolagem suave nativa (CSS scroll-smooth) e
  // atualiza a URL sem recarregar; aqui só sincronizamos o destaque.
  const handleNavigate = (id: SectionId) => {
    lockTo(id);
    setOpen(false);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 h-(--header-height) border-b backdrop-blur-md transition-colors duration-300",
        scrolled || open
          ? "border-border bg-background/80"
          : "border-transparent bg-background/40",
      )}
    >
      <nav aria-label="Navegação principal" className="container-page flex h-full items-center justify-between gap-4">
        {/* Logo */}
        <a
          href="#inicio"
          onClick={() => handleNavigate("inicio")}
          className="group flex items-center gap-2.5"
        >
          <span
            aria-hidden="true"
            className="flex size-9 items-center justify-center rounded-2xl bg-accent font-display text-base font-bold text-accent-foreground shadow-tactile transition-transform duration-300 group-hover:-rotate-6"
          >
            {siteConfig.name.charAt(0)}
          </span>
          <span className="font-display text-lg font-semibold tracking-tight text-foreground">
            {siteConfig.shortName}
            <span className="text-mint">.</span>
          </span>
        </a>

        {/* Desktop */}
        <div className="hidden items-center gap-3 md:flex">
        <ul className="flex items-center gap-1 rounded-2xl border border-border bg-surface/70 p-1 shadow-tactile">
          {navItems.map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id} className="relative">
                {isActive && (
                  // Indicador que desliza entre os itens (layout animation)
                  <motion.span
                    layoutId="nav-active-pill"
                    aria-hidden="true"
                    className="absolute inset-0 rounded-xl bg-accent-soft ring-1 ring-accent/30"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <a
                  href={`#${item.id}`}
                  onClick={() => handleNavigate(item.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "relative block rounded-xl px-4 py-1.5 text-sm font-medium transition-colors",
                    isActive ? "text-accent" : "text-muted hover:text-foreground",
                  )}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
        {/* HUD: nível = seção atual */}
        <span
          title="Seção atual"
          className="label-pixel hidden h-10 min-w-16 items-center justify-center rounded-2xl border border-border px-3 text-mint lg:inline-flex"
        >
          <span className="sr-only">Seção </span>
          LV
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={level}
              initial={{ y: -10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 10, opacity: 0 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
              className="ml-1.5 inline-block text-foreground"
            >
              {String(level).padStart(2, "0")}
            </motion.span>
          </AnimatePresence>
        </span>
        <ThemeToggle />
        </div>

        {/* Mobile: tema + botão do menu */}
        <div className="flex items-center gap-2 md:hidden">
        <ThemeToggle />
        <motion.button
          {...tactile}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          className="surface-card inline-flex size-10 items-center justify-center rounded-2xl! text-muted hover:text-foreground"
        >
          {open ? <X className="size-[18px]" /> : <Menu className="size-[18px]" />}
        </motion.button>
        </div>
      </nav>

      {/* Barra de XP — enche conforme a página é rolada */}
      <div aria-hidden="true" className="absolute inset-x-0 -bottom-px h-[3px] bg-border/60">
        <motion.div
          style={{ scaleX: xp }}
          className="h-full origin-left rounded-r-full bg-linear-to-r from-accent to-mint"
        />
      </div>

      {/* Mobile: painel flutuante (absoluto → não empurra o layout) */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-x-0 top-full px-4 pt-2 md:hidden"
          >
            <ul className="surface-card flex flex-col gap-1 p-2">
              {navItems.map((item) => {
                const isActive = active === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={() => handleNavigate(item.id)}
                      aria-current={isActive ? "location" : undefined}
                      className={cn(
                        "block rounded-2xl px-4 py-3 text-base font-medium transition-colors",
                        isActive
                          ? "bg-accent-soft text-accent"
                          : "text-foreground-body hover:bg-surface-raised",
                      )}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
