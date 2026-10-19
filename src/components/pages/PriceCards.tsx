import { getContent } from "@/content";
import { dict } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import Reveal from "../Reveal";
import { ArrowUpRight } from "../Icons";

const copy = dict({
  en: {
    popular: "Popular",
    buy: "Buy now",
    buySr: (name: string) => `: ${name} (opens the online shop)`,
    payAtReception: "Pay at reception before class.",
    shopNote: "Online checkout opens our shop on theyogarescue.com.",
  },
  id: {
    popular: "Populer",
    buy: "Beli sekarang",
    buySr: (name: string) => `: ${name} (membuka toko online)`,
    payAtReception: "Bayar di resepsionis sebelum kelas.",
    shopNote: "Pembayaran online akan membuka toko kami di theyogarescue.com.",
  },
});

export default function PriceCards() {
  const lang = getLang();
  const t = copy[lang];
  const { memberCards } = getContent(lang);
  return (
    <>
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {memberCards.map((c, i) => (
        <Reveal
          key={c.name}
          delay={i * 0.06}
          className={`flex flex-col justify-between gap-8 rounded-[22px] p-7 ${
            c.featured ? "bg-navy text-white" : "border border-line bg-white"
          }`}
        >
          <div>
            <div className="flex items-start justify-between gap-3">
              <h3 className={`text-2xl font-medium tracking-[-0.01em] ${c.featured ? "" : "text-navy"}`}>{c.name}</h3>
              {c.featured && <span className="rounded-full bg-teal-deep px-3 py-1 text-[13px] font-medium">{t.popular}</span>}
            </div>
            <p
              className={`mt-5 font-medium leading-none tracking-[-0.02em] ${
                "text-[clamp(1.75rem,2.6vw,2.25rem)]"
              } ${c.featured ? "text-teal" : "text-teal-deep"}`}
            >
              {c.price}
            </p>
            {c.perClass && <p className={`mt-2 text-sm ${c.featured ? "text-white/70" : "text-muted"}`}>{c.perClass}</p>}
            <ul className={`mt-6 grid gap-2.5 border-t pt-5 ${c.featured ? "border-white/15" : "border-line"}`}>
              {c.points.map((p) => (
                <li key={p} className={`flex gap-3 text-[15px] ${c.featured ? "text-white/85" : "text-ink"}`}>
                  <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-teal-deep" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
          {c.url ? (
            <a
              href={c.url}
              className={`group inline-flex h-12 items-center justify-between rounded-full px-6 font-medium transition-colors ${
                c.featured ? "bg-white text-navy hover:bg-teal-tint" : "bg-teal-tint text-navy hover:bg-navy hover:text-white"
              }`}
            >
              <span>
                {t.buy}<span className="sr-only">{t.buySr(c.name)}</span>
              </span>
              <ArrowUpRight className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          ) : (
            <p className="flex min-h-12 items-center text-[15px] text-muted">{t.payAtReception}</p>
          )}
        </Reveal>
      ))}
    </div>
    <p className="mt-3 text-sm text-muted">{t.shopNote}</p>
    </>
  );
}
