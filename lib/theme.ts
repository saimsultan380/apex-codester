export const THEME_STORAGE_KEY = "apex-theme";
export const THEME_COLORS = { light: "#f6f7fb", dark: "#07080b" } as const;

export type Theme = keyof typeof THEME_COLORS;

export function readTheme(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

export function subscribeToTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

export function getDefaultTheme(): Theme {
  return "light";
}
