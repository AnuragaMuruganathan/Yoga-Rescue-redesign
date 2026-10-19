import type { Metadata } from "next";
import Image from "next/image";
import { getContent } from "@/content";
import { dict } from "@/lib/i18n";
import { initLang, type LangParams } from "@/lib/lang";
import { links } from "@/lib/site";
import PageHero from "@/components/ui/PageHero";
import Btn from "@/components/ui/Btn";
import { Heading, Section, accent } from "@/components/ui/Section";
import CtaBand from "@/components/ui/CtaBand";
import Reveal from "@/components/Reveal";
import { Calendar, MapPin } from "@/components/Icons";

const copy = dict({
  en: {
    meta: {
      title: "Member Discounts | The Yoga Rescue",
      description: "Your 5-Class, 10-Class or 1-Month Unlimited member card gives 10% off at our partner cafés and spa in south Bali.",
    },
    title: "Your member card has added value",
    lead: "Show your 5-Class, 10-Class or 1-Month Unlimited card for 10% off at our partners.",
    heroAlt: "The Yoga Rescue member cards",
    getCard: "Get a member card",
    aside: "Your card must be valid and have space for at least one more stamp (not required for 1-Month Unlimited).",
    whereA: "Where to ",
    whereB: "use it",
    off: (d: string) => `${d} off`,
    logo: (name: string) => `${name} logo`,
    terms: "* Terms and conditions apply. Discounts cannot be combined with other offers.",
    ctaA: "Lower price per class, ",
    ctaB: "plus perks",
    ctaText: "Member cards from IDR 90.000 per class.",
    seePricing: "See pricing",
  },
  id: {
    meta: {
      title: "Diskon Member Card | The Yoga Rescue",
      description: "Member card 5 Kelas, 10 Kelas, atau 1 Bulan Unlimited Anda memberi diskon 10% di kafe dan spa mitra kami di Bali Selatan.",
    },
    title: "Member card Anda punya nilai tambah",
    lead: "Tunjukkan kartu 5 Kelas, 10 Kelas, atau 1 Bulan Unlimited Anda untuk diskon 10% di mitra kami.",
    heroAlt: "Member card The Yoga Rescue",
    getCard: "Dapatkan member card",
    aside: "Kartu Anda harus masih berlaku dan memiliki ruang untuk setidaknya satu cap lagi (tidak berlaku untuk 1 Bulan Unlimited).",
    whereA: "Tempat ",
    whereB: "menggunakannya",
    off: (d: string) => `Diskon ${d}`,
    logo: (name: string) => `Logo ${name}`,
    terms: "* Syarat dan ketentuan berlaku. Diskon tidak dapat digabungkan dengan penawaran lain.",
    ctaA: "Harga per kelas lebih hemat, ",
    ctaB: "plus keuntungan lain",
    ctaText: "Member card mulai IDR 90.000 per kelas.",
    seePricing: "Lihat harga",
  },
});

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const lang = await initLang(params);
  return copy[lang].meta;
}

export default async function DiscountsPage({ params }: LangParams) {
  const lang = await initLang(params);
  const c = copy[lang];
  const { partners } = getContent(lang);
  return (
    <>
      <PageHero
        size="md"
        title={c.title}
        lead={c.lead}
        img="/img/discount.jpg"
        alt={c.heroAlt}
        actions={<Btn href={links.tickets}>{c.getCard}</Btn>}
      />

      <Section>
        <Heading aside={c.aside}>
          {c.whereA}
          {accent(c.whereB)}
        </Heading>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {partners.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 0.05} className="group flex flex-col overflow-hidden rounded-[22px] border border-line bg-white">
              <div className="relative aspect-[16/10] overflow-hidden bg-teal-tint">
                <Image src={p.img} alt="" fill sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-calm group-hover:scale-105" />
                <span className="absolute right-4 top-4 rounded-full bg-teal-deep px-3 py-1.5 text-sm font-medium text-white">{c.off(p.discount)}</span>
                {p.logo && (
                  <span className="absolute bottom-4 left-4 flex h-16 w-24 items-center justify-center overflow-hidden rounded-xl bg-white p-1.5 shadow-sm">
                    <Image src={p.logo} alt={c.logo(p.name)} width={96} height={64} className="size-full object-contain" />
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                <div>
                  <h3 className="text-2xl font-medium text-navy">{p.name}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{p.what}</p>
                </div>
                {/* Fixed height so the divider lines up whether or not hours are listed */}
                <ul className="grid min-h-[76px] content-start gap-2 border-t border-line pt-4 text-[15px] text-ink">
                  <li className="flex items-center gap-2.5">
                    <MapPin width={16} height={16} className="shrink-0 text-teal-deep" />
                    {p.where}
                  </li>
                  {p.hours && (
                    <li className="flex items-center gap-2.5">
                      <Calendar width={16} height={16} className="shrink-0 text-teal-deep" />
                      {p.hours}
                    </li>
                  )}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted">{c.terms}</p>
      </Section>
      <CtaBand
        title={
          <>
            {c.ctaA}
            <span className="text-teal">{c.ctaB}</span>
          </>
        }
        text={c.ctaText}
        img="/img/partners/IMG_4460.jpg"
        alt=""
        actions={
          <>
            <Btn href={`${links.schedule}#pricing`}>{c.seePricing}</Btn>
            <Btn href={links.breakfast} variant="ghostLight" arrow={false}>
              Breakfast Bar
            </Btn>
          </>
        }
      />
    </>
  );
}
