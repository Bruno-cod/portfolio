"use client";

import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";

export const PROJECT_HASH_PREFIX = "#projetos/";
const CHANGE_EVENT = "project-hash-change";

// O hash da URL é um "store" externo: lemos com useSyncExternalStore e
// avisamos os assinantes em hashchange/popstate e em mudanças feitas por nós
// (pushState/replaceState não disparam evento nativo).
function subscribe(callback: () => void) {
  window.addEventListener("hashchange", callback);
  window.addEventListener("popstate", callback);
  window.addEventListener(CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("hashchange", callback);
    window.removeEventListener("popstate", callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

const getSnapshot = () => window.location.hash;
const getServerSnapshot = () => "";

function setHash(url: string, mode: "push" | "replace") {
  // Reaproveita history.state: o App Router do Next guarda seu estado ali.
  if (mode === "push") window.history.pushState(window.history.state, "", url);
  else window.history.replaceState(window.history.state, "", url);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/**
 * Sincroniza o case aberto com a URL (#projetos/<slug>), sem recarregar:
 * - abrir o case atualiza o hash (o botão Voltar do navegador fecha o modal);
 * - acessar a URL já com o hash abre o case automaticamente;
 * - navegar entre cases dentro do modal só substitui o hash.
 */
export function useProjectHash(validSlugs: readonly string[]) {
  const hash = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const raw = hash.startsWith(PROJECT_HASH_PREFIX)
    ? decodeURIComponent(hash.slice(PROJECT_HASH_PREFIX.length))
    : null;
  const slug = raw && validSlugs.includes(raw) ? raw : null;

  // true quando fomos nós que empilhamos a entrada no histórico
  const pushedRef = useRef(false);

  useEffect(() => {
    if (!slug) pushedRef.current = false;
  }, [slug]);

  const open = useCallback((next: string) => {
    const url = `${PROJECT_HASH_PREFIX}${encodeURIComponent(next)}`;
    if (window.location.hash.startsWith(PROJECT_HASH_PREFIX)) {
      setHash(url, "replace");
    } else {
      pushedRef.current = true;
      setHash(url, "push");
    }
  }, []);

  const close = useCallback(() => {
    if (pushedRef.current) {
      pushedRef.current = false;
      window.history.back(); // volta ao estado anterior → popstate fecha o modal
    } else {
      setHash("#projetos", "replace");
    }
  }, []);

  return { slug, open, close };
}
