"use client";

import { createContext, useContext, type ReactNode } from "react";
import { defaultLang, type Lang } from "@/lib/i18n";

const LangContext = createContext<Lang>(defaultLang);

export default function LangProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>;
}

/** Current language in client components. */
export const useLang = () => useContext(LangContext);
