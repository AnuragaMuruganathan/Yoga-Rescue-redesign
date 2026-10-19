"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { localize } from "@/lib/i18n";
import { useLang } from "../LangProvider";

/** next/link that keeps visitors in their language: "/events" becomes "/id/events" on the Indonesian site. */
export default function LocalLink({ href, ...rest }: ComponentProps<typeof Link> & { href: string }) {
  const lang = useLang();
  return <Link href={localize(lang, href)} {...rest} />;
}
