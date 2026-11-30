"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Options = {
  /**
   * Linha de leitura, em fração da altura da viewport (0 = topo).
   * A seção ativa é a última cujo topo passou desta linha.
   */
  threshold?: number;
};

/**
 * Scroll spy: retorna o id da seção visível e uma função para "travar"
 * o destaque num alvo enquanto a rolagem suave de um clique acontece
 * (evita a pílula passar por todas as seções intermediárias).
 */
export function useScrollSpy<T extends string>(ids: readonly T[], { threshold = 0.35 }: Options = {}) {
  const [active, setActive] = useState<T>(ids[0]);
  const lockRef = useRef<T | null>(null);
  const unlockTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    let frame = 0;

    const compute = () => {
      frame = 0;
      if (lockRef.current) return;

      const doc = document.documentElement;
      const atBottom = window.innerHeight + window.scrollY >= doc.scrollHeight - 2;
      if (atBottom) {
        setActive(ids[ids.length - 1]);
        return;
      }

      const line = window.innerHeight * threshold;
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(compute);
    };

    const unlock = () => {
      if (!lockRef.current) return;
      lockRef.current = null;
      clearTimeout(unlockTimer.current);
      compute();
    };

    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("scrollend", unlock);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(unlockTimer.current);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("scrollend", unlock);
    };
  }, [ids, threshold]);

  /** Marca `id` como ativo imediatamente e ignora o spy até a rolagem parar. */
  const lockTo = useCallback((id: T) => {
    lockRef.current = id;
    setActive(id);
    clearTimeout(unlockTimer.current);
    // Fallback para navegadores sem o evento `scrollend`
    unlockTimer.current = setTimeout(() => {
      lockRef.current = null;
    }, 1200);
  }, []);

  return { active, lockTo };
}
