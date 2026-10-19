import type { Metadata } from "next";
import Image from "next/image";
import { links } from "@/lib/site";
import { dict } from "@/lib/i18n";
import { initLang, type LangParams } from "@/lib/lang";
import PageHero from "@/components/ui/PageHero";
import Btn from "@/components/ui/Btn";
import { Heading, Section, accent } from "@/components/ui/Section";
import Reveal from "@/components/Reveal";
import Menu from "@/components/pages/Menu";

const copy = dict({
  en: {
    meta: {
      title: "Buddha Breakfast Bar | The Yoga Rescue",
      description: "Healthy takeaway breakfast and lunch at The Yoga Rescue in Jimbaran. Smoothie bowls, poke bowls, Indonesian classics and more.",
    },
    info: [
      { k: "Mon – Fri", v: "08:00 – 15:00" },
      { k: "Last orders", v: "14:30" },
      { k: "Weekends", v: "Closed" },
      { k: "Delivery", v: "GoFood & GrabFood" },
    ],
    lead: "Takeaway only. Order at reception before class, and your food is ready when you finish.",
    alt: "Vegetarian poke bowl from the Buddha Breakfast Bar",
    seeMenu: "See the menu",
    discount: "10% member discount",
    menuAside: "Prices in IDR. Member card holders get 10% off (excluding Ready to Go items).",
    menu: ["The ", "menu"],
    bowlAlt: "Takeaway bowl from the Buddha Breakfast Bar",
    smoothieAlt: "Blue Ocean smoothie bowl",
    off: "off with your member card",
    hungry: "Hungry at home? Order us on GoFood or GrabFood.",
    search: "Search for \u201cBuddha Breakfast Bar\u201d in either app.",
  },
  id: {
    meta: {
      title: "Buddha Breakfast Bar | The Yoga Rescue",
      description: "Sarapan dan makan siang sehat untuk dibawa pulang di The Yoga Rescue, Jimbaran. Smoothie bowl, poke bowl, hidangan khas Indonesia, dan lainnya.",
    },
    info: [
      { k: "Sen – Jum", v: "08:00 – 15:00" },
      { k: "Pesanan terakhir", v: "14:30" },
      { k: "Akhir pekan", v: "Tutup" },
      { k: "Pesan antar", v: "GoFood & GrabFood" },
    ],
    lead: "Khusus dibawa pulang. Pesan di resepsionis sebelum kelas, dan makanan Anda siap saat kelas selesai.",
    alt: "Poke bowl vegetarian dari Buddha Breakfast Bar",
    seeMenu: "Lihat menu",
    discount: "Diskon member 10%",
    menuAside: "Harga dalam IDR. Pemegang member card mendapat diskon 10% (tidak berlaku untuk produk Ready to Go).",
    menu: ["", "Menu kami"],
    bowlAlt: "Bowl untuk dibawa pulang dari Buddha Breakfast Bar",
    smoothieAlt: "Smoothie bowl Blue Ocean",
    off: "diskon dengan member card Anda",
    hungry: "Lapar di rumah? Pesan kami lewat GoFood atau GrabFood.",
    search: "Cari \u201cBuddha Breakfast Bar\u201d di salah satu aplikasi.",
  },
});

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const lang = await initLang(params);
  return copy[lang].meta;
}

export default async function BreakfastPage({ params }: LangParams) {
  const lang = await initLang(params);
  const c = copy[lang];
  const info = c.info;
  return (
    <>
      <PageHero
        title="Buddha Breakfast Bar"
        lead={c.lead}
        img="/img/poke.jpg"
        alt={c.alt}
        actions={
          <>
            <Btn href="#menu" arrow={false}>
              {c.seeMenu}
            </Btn>
            <Btn href={links.discounts} variant="ghostLight" arrow={false}>
              {c.discount}
            </Btn>
          </>
        }
      >
        <ul className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-4">
          {info.map((i) => (
            <li key={i.k}>
              <span className="block text-sm text-white/60">{i.k}</span>
              <span className="font-medium">{i.v}</span>
            </li>
          ))}
        </ul>
      </PageHero>

      <Section id="menu">
        <Heading aside={c.menuAside}>
          {c.menu[0]}{accent(c.menu[1])}
        </Heading>
        <Menu />
      </Section>

      <Section className="pb-14 lg:pb-20">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <Reveal className="relative col-span-2 min-h-[320px] overflow-hidden rounded-[22px] lg:row-span-2">
            <Image src="/img/partners/IMG_4460.jpg" alt={c.bowlAlt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </Reveal>
          <Reveal delay={0.05} className="relative min-h-[200px] overflow-hidden rounded-[22px]">
            <Image src="/img/breakfast.jpg" alt={c.smoothieAlt} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col justify-center gap-2 rounded-[22px] bg-teal-deep p-6 text-white">
            <p className="text-[clamp(2.5rem,4vw,3.5rem)] font-medium leading-none">10%</p>
            <p className="font-medium">{c.off}</p>
          </Reveal>
          <Reveal delay={0.15} className="col-span-2 flex flex-col justify-between gap-6 rounded-[22px] bg-navy p-7 text-white">
            <div>
              <p className="text-2xl font-medium leading-snug">{c.hungry}</p>
              <p className="mt-2 text-white/75">{c.search}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Btn href="https://gofood.co.id" variant="white">
                GoFood
              </Btn>
              <Btn href="https://food.grab.com/id/en/" variant="ghostLight">
                GrabFood
              </Btn>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
