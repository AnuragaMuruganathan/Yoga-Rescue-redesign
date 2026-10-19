import { getContent } from "@/content";
import { formatDate } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import HeaderClient from "./HeaderClient";

/** Picks the next workshop on the server so the announcement bar expires by itself. */
export default function Header() {
  const lang = getLang();
  const ws = getContent(lang).nextWorkshop();
  const fmt = (iso: string) => formatDate(lang, iso);
  const promo = ws
    ? {
        title: ws.title.replace(/^(Two-day|Dua hari)\s+/i, ""),
        when: ws.end ? `${fmt(ws.start!).split(" ")[0]}–${fmt(ws.end)}` : fmt(ws.start!),
        href: `/events/${ws.slug}`,
      }
    : null;
  return <HeaderClient promo={promo} />;
}
