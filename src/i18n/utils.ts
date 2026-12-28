import { defaultLocale, ui, type Locale } from "./ui";

export function getLocaleFromUrl(url: URL): Locale {
  const [, firstSegment] = url.pathname.split("/");
  if (firstSegment === "en") return "en";
  return defaultLocale;
}

export function getTranslations(locale: Locale) {
  return ui[locale] ?? ui[defaultLocale];
}

export function localizedPath(path: string, locale: Locale): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const clean = normalized === "/" ? "/" : normalized.replace(/\/+$/, "");

  if (locale === defaultLocale) {
    return clean;
  }

  return clean === "/" ? "/en" : `/en${clean}`;
}

export function switchLocalePath(pathname: string, targetLocale: Locale): string {
  const withoutLocale = pathname.replace(/^\/en(?=\/|$)/, "") || "/";
  return localizedPath(withoutLocale, targetLocale);
}
