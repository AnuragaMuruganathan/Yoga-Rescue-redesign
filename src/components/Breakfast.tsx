import Image from "next/image";
import { links } from "@/lib/site";
import { dict } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import Link from "./ui/LocalLink";
import Reveal from "./Reveal";
import { ArrowUpRight } from "./Icons";

const copy = dict({
  en: {
    pokeAlt: "Vegetarian poke bowl from the Buddha Breakfast Bar",
    lead: "Order at reception. Your food is ready when class ends.",
    menu: "See the menu",
    badge: "10% off with a member card",
    bowlAlt: "Blue smoothie bowl with fruit and granola",
    discounts: "Member discounts",
    onSite: "On site",
    all: "All places, info & terms",
  },
  id: {
    pokeAlt: "Poke bowl vegetarian dari Buddha Breakfast Bar",
    lead: "Pesan di resepsionis. Makanan Anda siap saat kelas selesai.",
    menu: "Lihat menu",
    badge: "Diskon 10% dengan member card",
    bowlAlt: "Smoothie bowl biru dengan buah dan granola",
    discounts: "Diskon member",
    onSite: "Di studio",
    all: "Semua tempat, info & ketentuan",
  },
});

export default function Breakfast() {
  const c = copy[getLang()];
  const partners = [
    { name: "Warung House", place: "Ungasan" },
    { name: "Laniakea Spa", place: "Labuan Sait" },
    { name: "Buddha Breakfast Bar", place: c.onSite },
  ];
  return (
    <section className="mx-auto max-w-[1400px] px-4 pb-14 pt-3 sm:px-6 lg:px-10 lg:pb-20">
      <div className="grid gap-3 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <Link
            href={links.breakfast}
            className="group relative flex h-full min-h-[460px] flex-col justify-end overflow-hidden rounded-[22px] bg-[#e9e2d6] p-7 text-white sm:p-10 lg:min-h-[560px]"
          >
            <Image
              src="/img/poke.jpg"
              alt={c.pokeAlt}
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover transition-transform duration-[1.4s] ease-calm group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_25%,rgba(10,25,45,.55)_55%,rgba(10,25,45,.92))]" />
            <div className="relative flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-md">
                <h2 className="text-[clamp(2.25rem,4.4vw,3.75rem)] font-medium leading-none tracking-[-0.03em]">
                  Buddha Breakfast Bar
                </h2>
                <p className="mt-3 text-lg text-white/85">
                  {c.lead}
                </p>
              </div>
              <span className="inline-flex h-12 items-center gap-2 rounded-full bg-white pl-6 pr-5 font-medium text-navy transition-colors duration-300 group-hover:bg-teal-deep group-hover:text-white">
                {c.menu} <ArrowUpRight />
              </span>
            </div>
            <span className="absolute right-6 top-6 rounded-full bg-teal-deep px-4 py-2 text-sm font-medium sm:right-8 sm:top-8">
              {c.badge}
            </span>
          </Link>
        </Reveal>

        <div className="grid gap-3 lg:col-span-5">
          <Reveal delay={0.06} className="relative min-h-[240px] overflow-hidden rounded-[22px]">
            <Image
              src="/img/breakfast.jpg"
              alt={c.bowlAlt}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover object-center"
            />
          </Reveal>

          <Reveal delay={0.12} className="flex flex-col rounded-[22px] bg-navy p-7 text-white sm:p-9">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="text-3xl font-medium tracking-[-0.02em]">{c.discounts}</h2>
              <span className="whitespace-nowrap text-4xl font-medium text-teal">10%</span>
            </div>
            <ul className="mt-6 divide-y divide-white/15 border-y border-white/15">
              {partners.map((p) => (
                <li key={p.name} className="flex justify-between py-3">
                  <span>{p.name}</span>
                  <span className="text-white/60">{p.place}</span>
                </li>
              ))}
            </ul>
            <Link
              href={links.discounts}
              className="group mt-6 inline-flex items-center gap-2 font-medium text-teal"
            >
              {c.all}
              <ArrowUpRight className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
