import type { Metadata } from "next";
import Image from "next/image";
import { links } from "@/lib/site";
import { dict } from "@/lib/i18n";
import { initLang, type LangParams } from "@/lib/lang";
import PageHero from "@/components/ui/PageHero";
import Btn from "@/components/ui/Btn";
import { Heading, Section, accent } from "@/components/ui/Section";
import CtaBand from "@/components/ui/CtaBand";
import Reveal from "@/components/Reveal";
import { WhatsApp } from "@/components/Icons";

const placeImgs = [
  "/img/site/anti-gravity-at-the-yoga-rescue.jpg",
  "/img/blog/PadangPadang.jpg",
  "/img/blog/Jimbaran-Beach-400x267-1.jpg",
];

const copy = dict({
  en: {
    meta: {
      title: "Yoga Retreats in Indonesia | The Yoga Rescue",
      description: "Signature yoga retreats across Indonesia with The Yoga Rescue. Reconnect, recharge and realign.",
    },
    places: ["Serene coastal settings", "Peaceful resorts on nearby islands", "Spaces chosen for nature & comfort"],
    forWho: ["All levels & backgrounds", "Solo travelers", "Couples", "Friend groups"],
    title: "Yoga retreats in Indonesia",
    lead: "Reconnect, recharge and realign. Physically, mentally and spiritually.",
    alt: "Melasti beach, south Bali",
    plan: "Plan your retreat",
    whereAside: "We host retreats across Indonesia, from the coast to nearby islands.",
    where: ["Where we ", "go"],
    open: ["Open to ", "everyone"],
    next: "Next retreat",
    tba: "Dates to be announced",
    last: "Our last one was the Surf and Yoga Retreat. Message us to hear about the next retreat first, or to plan one for your group.",
    notify: "Get notified",
    ctaTitle: ["Not joining a ", "retreat?"],
    ctaText: "Our daily classes in Jimbaran are open to everyone.",
    ctaAlt: "Class at The Yoga Rescue",
    schedule: "Class schedule",
    private: "Private sessions",
  },
  id: {
    meta: {
      title: "Retret Yoga di Indonesia | The Yoga Rescue",
      description: "Retret yoga khas The Yoga Rescue di berbagai penjuru Indonesia. Terhubung kembali, isi ulang energi, dan temukan keseimbangan.",
    },
    places: ["Suasana pesisir yang tenang", "Resor damai di pulau-pulau terdekat", "Tempat pilihan yang asri & nyaman"],
    forWho: ["Semua level & latar belakang", "Pelancong solo", "Pasangan", "Rombongan teman"],
    title: "Retret yoga di Indonesia",
    lead: "Terhubung kembali, isi ulang energi, dan temukan keseimbangan. Secara fisik, mental, dan spiritual.",
    alt: "Pantai Melasti, Bali selatan",
    plan: "Rencanakan retret Anda",
    whereAside: "Kami mengadakan retret di berbagai penjuru Indonesia, dari pesisir hingga pulau-pulau terdekat.",
    where: ["Tujuan ", "kami"],
    open: ["Terbuka untuk ", "semua"],
    next: "Retret berikutnya",
    tba: "Tanggal akan diumumkan",
    last: "Retret terakhir kami adalah Surf and Yoga Retreat. Kirim pesan kepada kami agar Anda yang pertama tahu tentang retret berikutnya, atau untuk merencanakan retret bagi grup Anda.",
    notify: "Kabari saya",
    ctaTitle: ["Tidak ikut ", "retret?"],
    ctaText: "Kelas harian kami di Jimbaran terbuka untuk semua orang.",
    ctaAlt: "Kelas di The Yoga Rescue",
    schedule: "Jadwal kelas",
    private: "Sesi privat",
  },
});

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const lang = await initLang(params);
  return copy[lang].meta;
}

export default async function RetreatsPage({ params }: LangParams) {
  const lang = await initLang(params);
  const c = copy[lang];
  const places = c.places.map((t, i) => ({ t, img: placeImgs[i] }));
  const forWho = c.forWho;
  return (
    <>
      <PageHero
        title={c.title}
        lead={c.lead}
        img="/img/blog/melasti-beach.jpg"
        alt={c.alt}
        actions={
          <Btn href={links.whatsapp} icon={<WhatsApp width={18} height={18} />} arrow={false}>
            {c.plan}
          </Btn>
        }
      />

      <Section>
        <Heading aside={c.whereAside}>
          {c.where[0]}{accent(c.where[1])}
        </Heading>
        <div className="grid gap-3 md:grid-cols-3">
          {places.map((p, i) => (
            <Reveal key={p.t} delay={i * 0.06} className="group relative flex min-h-[380px] flex-col justify-end overflow-hidden rounded-[22px] p-7 text-white">
              <Image src={p.img} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-calm group-hover:scale-105" />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(0,30,70,.8))]" />
              <h3 className="relative text-2xl font-medium">{p.t}</h3>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tight>
        <div className="grid gap-3 lg:grid-cols-12">
          <Reveal className="flex flex-col justify-between gap-8 rounded-[22px] bg-teal-tint p-7 sm:p-10 lg:col-span-7">
            <h2 className="text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.02] tracking-[-0.03em] text-navy">
              {c.open[0]}{accent(c.open[1])}
            </h2>
            <ul className="flex flex-wrap gap-2">
              {forWho.map((f) => (
                <li key={f} className="rounded-full bg-white px-5 py-2.5 text-navy">
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.06} className="flex flex-col justify-between gap-8 rounded-[22px] bg-navy p-7 text-white sm:p-10 lg:col-span-5">
            <div>
              <p className="text-sm text-teal">{c.next}</p>
              <h3 className="mt-2 text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-tight">{c.tba}</h3>
              <p className="mt-3 text-white/75">
                {c.last}
              </p>
            </div>
            <div>
              <Btn href={links.whatsapp} icon={<WhatsApp width={18} height={18} />} arrow={false}>
                {c.notify}
              </Btn>
            </div>
          </Reveal>
        </div>
      </Section>
      <CtaBand
        title={
          <>
            {c.ctaTitle[0]}<span className="text-teal">{c.ctaTitle[1]}</span>
          </>
        }
        text={c.ctaText}
        img="/img/site/anti-gravity-at-the-yoga-rescue6.jpg"
        alt={c.ctaAlt}
        actions={
          <>
            <Btn href={links.schedule}>{c.schedule}</Btn>
            <Btn href={links.privateYoga} variant="ghostLight" arrow={false}>
              {c.private}
            </Btn>
          </>
        }
      />
    </>
  );
}
