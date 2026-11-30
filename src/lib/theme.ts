export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "theme";

/** Dark é o padrão absoluto (não segue o tema do sistema). */
export const DEFAULT_THEME: Theme = "dark";

/**
 * Executado de forma síncrona no <head>, antes do primeiro paint:
 * aplica a escolha salva; sem escolha, mantém o dark. Evita "flash" de tema.
 */
export const themeInitScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");document.documentElement.setAttribute("data-theme",t==="light"||t==="dark"?t:"${DEFAULT_THEME}")}catch(e){}})()`;

export function getStoredTheme(): Theme | null {
  try {
    const t = localStorage.getItem(THEME_STORAGE_KEY);
    return t === "light" || t === "dark" ? t : null;
  } catch {
    return null;
  }
}

export function applyTheme(theme: Theme) {
  document.documentElement.setAttribute("data-theme", theme);
}
