/* Shared by server and client code: language list, URL helpers and a typed bilingual dictionary. */

export const langs = ["en", "id"] as const;
export type Lang = (typeof langs)[number];
export const defaultLang: Lang = "en";

export const isLang = (v: string | undefined): v is Lang => !!v && (langs as readonly string[]).includes(v);

/** BCP 47 tag for dates and numbers. */
export const locale: Record<Lang, string> = { en: "en-GB", id: "id-ID" };

/**
 * English lives at the root ("/events"), Indonesian under "/id" ("/id/events").
 * Only internal paths ("/...") are prefixed; external URLs, anchors and mailto: pass through.
 */
export function localize(lang: Lang, href: string) {
  if (lang === defaultLang || !href.startsWith("/") || href.startsWith("//")) return href;
  if (href === "/id" || href.startsWith("/id/") || href.startsWith("/id#") || href.startsWith("/id?")) return href;
  return href === "/" ? "/id" : `/id${href}`;
}

/**
 * Removes the language prefix: "/id/events" → "/events". Also strips "/en", which
 * usePathname can report during server rendering because of the middleware rewrite.
 */
export function stripLang(pathname: string) {
  const p = pathname.replace(/^\/(id|en)(?=\/|$)/, "");
  return p || "/";
}

/** The same page in another language. */
export const switchLang = (pathname: string, to: Lang) => localize(to, stripLang(pathname));

/**
 * A bilingual dictionary. TypeScript infers the shape from `en` and requires `id` to match,
 * so a missing or extra Indonesian string is a type error.
 */
export function dict<T>(d: { en: T; id: NoInfer<T> }) {
  return d;
}

/** Inline pair, for one-off strings: tr(lang, "Book now", "Pesan sekarang"). */
export const tr = (lang: Lang, en: string, id: string) => (lang === "id" ? id : en);

/** "18 October 2026" / "18 Oktober 2026". `iso` is a yyyy-mm-dd date. */
export const formatDate = (lang: Lang, iso: string, opts: Intl.DateTimeFormatOptions = { day: "numeric", month: "long", year: "numeric" }) =>
  new Date(iso + "T00:00:00").toLocaleDateString(locale[lang], opts);
