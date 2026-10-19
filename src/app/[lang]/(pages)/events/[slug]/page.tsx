import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Link from "@/components/ui/LocalLink";
import { getContent, hasStarted } from "@/content";
import { dict } from "@/lib/i18n";
import { initLang } from "@/lib/lang";
import { links } from "@/lib/site";
import PageHero from "@/components/ui/PageHero";
import Btn from "@/components/ui/Btn";
import { Heading, Section, accent } from "@/components/ui/Section";
import EventCard from "@/components/pages/EventCard";
import Reveal from "@/components/Reveal";
import { Calendar, MapPin, Ticket, User, WhatsApp } from "@/components/Icons";

type Props = { params: Promise<{ lang: string; slug: string }> };

const copy = dict({
  en: {
    when: "When",
    with: "With",
    where: "Where",
    whereValue: "The Yoga Rescue, Jimbaran",
    price: "Price",
    takenPlace: "This event has taken place.",
    book: "Book your spot",
    all: "All events",
    poster: "poster",
    endedNote: ["This event has taken place. See what's coming up on the ", "events page", "."],
    opensShop: " (opens the online shop)",
    whatsapp: "{c.whatsapp}",
    seeAll: "See all events",
    more: ["More ", "events"],
  },
  id: {
    when: "Kapan",
    with: "Bersama",
    where: "Lokasi",
    whereValue: "The Yoga Rescue, Jimbaran",
    price: "Harga",
    takenPlace: "Acara ini sudah berlangsung.",
    book: "Pesan tempat Anda",
    all: "Semua acara",
    poster: "poster",
    endedNote: ["Acara ini sudah berlangsung. Lihat acara mendatang di ", "halaman acara", "."],
    opensShop: " (membuka toko online)",
    whatsapp: "Ada pertanyaan tentang acara ini? Tanyakan kepada kami via WhatsApp.",
    seeAll: "Lihat semua acara",
    more: ["Acara ", "lainnya"],
  },
});

export function generateStaticParams() {
  return getContent("en").events.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await initLang(params);
  const e = getContent(lang).eventBySlug((await params).slug);
  return e ? { title: `${e.title} | The Yoga Rescue`, description: e.body[0] } : {};
}

export default async function EventPage({ params }: Props) {
  const lang = await initLang(params);
  const c = copy[lang];
  const { eventBySlug, upcomingEvents } = getContent(lang);
  const e = eventBySlug((await params).slug);
  if (!e) notFound();

  const ended = hasStarted(e);
  const more = upcomingEvents().filter((x) => x.slug !== e.slug).slice(0, 3);
  // Short, scannable body: headings/bullets kept, long paragraphs trimmed to the first few.
  const intro = e.body.filter((l) => !l.startsWith("- ")).slice(0, 4);
  const bullets = e.body.filter((l) => l.startsWith("- ")).map((l) => l.slice(2));

  const facts = [
    { icon: Calendar, label: c.when, value: `${e.when} · ${e.time}` },
    { icon: User, label: c.with, value: e.teacher },
    { icon: MapPin, label: c.where, value: c.whereValue },
    { icon: Ticket, label: c.price, value: e.price },
  ];

  return (
    <>
      <PageHero
        size="md"
        title={e.title}
        lead={ended ? `${e.when} · ${c.takenPlace}` : `${e.when} · ${e.time}`}
        // A flyer would be cropped as a hero, so poster events get the plain navy band
        img={e.poster ? undefined : e.img}
        actions={
          <>
            {!ended && <Btn href={e.bookUrl}>{c.book}</Btn>}
            <Btn href={links.events} variant="ghostLight" arrow={false}>
              {c.all}
            </Btn>
          </>
        }
      />

      <Section>
        <div className="grid gap-3 lg:grid-cols-12">
          <Reveal className="flex flex-col gap-3 lg:col-span-7">
            <div className="rounded-[22px] border border-line p-7 sm:p-10">
            {intro.map((p, i) => (
              <p key={i} className={`${i === 0 ? "text-xl leading-relaxed text-navy" : "mt-4 text-[17px] leading-relaxed text-ink/90"}`}>
                {p}
              </p>
            ))}
            {bullets.length > 0 && (
              <ul className="mt-6 grid gap-2.5 border-t border-line pt-6">
                {bullets.map((b) => (
                  <li key={b} className="flex gap-3 text-[16px] text-ink">
                    <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-teal-deep" />
                    {b}
                  </li>
                ))}
              </ul>
            )}
            </div>
            {e.poster && (
              <div className="relative aspect-[3/2] overflow-hidden rounded-[22px] bg-[#a9c58a]">
                <Image src={e.img} alt={`${e.title} ${c.poster}`} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-contain" />
              </div>
            )}
          </Reveal>

          <Reveal delay={0.08} className="flex flex-col gap-3 lg:col-span-5 lg:sticky lg:top-32 lg:self-start">
            <div className="rounded-[22px] bg-navy p-7 text-white sm:p-9">
              <ul className="grid gap-5">
                {facts.map(({ icon: Icon, label, value }) => (
                  <li key={label} className="flex gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-teal">
                      <Icon />
                    </span>
                    <span>
                      <span className="block text-sm text-white/60">{label}</span>
                      <span className="block font-medium">{value}</span>
                    </span>
                  </li>
                ))}
              </ul>
              {ended ? (
                <p className="mt-8 rounded-2xl bg-white/10 p-4 text-white/85">
                  {c.endedNote[0]}
                  <Link href={links.events} className="font-medium text-teal underline-offset-4 hover:underline">
                    {c.endedNote[1]}
                  </Link>
                  {c.endedNote[2]}
                </p>
              ) : (
                <a
                  href={e.bookUrl}
                  className="mt-8 flex h-14 items-center justify-center rounded-full bg-teal-deep font-medium transition-colors hover:bg-white hover:text-navy"
                >
                  {c.book}<span className="sr-only">{c.opensShop}</span>
                </a>
              )}
            </div>
            <a
              href={links.whatsapp}
              className="flex items-center gap-4 rounded-[22px] bg-teal-tint p-6 text-navy transition-colors hover:bg-[#d6f3f8]"
            >
              <WhatsApp width={26} height={26} className="shrink-0 text-teal-deep" />
              <span className="font-medium leading-snug">{c.whatsapp}</span>
            </a>
          </Reveal>
        </div>
      </Section>

      {more.length > 0 && (
        <Section className="pb-14 lg:pb-20">
          <Heading aside={<Link href={links.events} className="font-medium text-teal-deep underline-offset-4 hover:underline">{c.seeAll}</Link>}>
            {c.more[0]}{accent(c.more[1])}
          </Heading>
          <div className="grid gap-3 md:grid-cols-3">
            {more.map((x, i) => (
              <Reveal key={x.slug} delay={i * 0.06}>
                <EventCard e={x} />
              </Reveal>
            ))}
          </div>
        </Section>
      )}
      {more.length === 0 && <div className="pb-14 lg:pb-20" />}
    </>
  );
}
