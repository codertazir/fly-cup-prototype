export type Lang = "en" | "ar";
export type PageKey = "home" | "menu";
export type Localized = Record<Lang, string>;

/** Every page exists once per language; Arabic lives under /ar. */
export const paths = {
  en: { home: "/", menu: "/menu" },
  ar: { home: "/ar", menu: "/ar/menu" },
} as const;

export function langFromPath(pathname: string): Lang {
  return pathname === "/ar" || pathname.startsWith("/ar/") ? "ar" : "en";
}

export function pageFromPath(pathname: string): PageKey {
  const rest = pathname.replace(/^\/ar(?=\/|$)/, "").replace(/\/+$/, "");
  if (rest === "/menu") return "menu";
  return "home";
}

export const otherLang = (lang: Lang): Lang => (lang === "en" ? "ar" : "en");
export const dirOf = (lang: Lang) => (lang === "ar" ? "rtl" : "ltr");
