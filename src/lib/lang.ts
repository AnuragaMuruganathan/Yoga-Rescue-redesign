import { cache } from "react";
import { notFound } from "next/navigation";
import { defaultLang, isLang, type Lang } from "./i18n";

/*
 * Per-request language for server components. Layouts and pages render in parallel, so every
 * layout and page calls `initLang(params)` first; nested server components then call `getLang()`.
 */
const store = cache(() => ({ lang: defaultLang as Lang }));

export type LangParams = { params: Promise<{ lang: string }> };

export async function initLang(params: LangParams["params"]): Promise<Lang> {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  store().lang = lang;
  return lang;
}

export const getLang = () => store().lang;
