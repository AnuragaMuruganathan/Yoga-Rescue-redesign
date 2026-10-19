import type { Metadata } from "next";
import { getContent } from "@/content";
import { dict } from "@/lib/i18n";
import { initLang, type LangParams } from "@/lib/lang";
import { links } from "@/lib/site";
import PageHero from "@/components/ui/PageHero";
import Btn from "@/components/ui/Btn";
import { Heading, Section, accent } from "@/components/ui/Section";
import CtaBand from "@/components/ui/CtaBand";
import PriceCards from "@/components/pages/PriceCards";
import EventCard from "@/components/pages/EventCard";
import Reveal from "@/components/Reveal";

const copy = dict({
  en: {
    meta: {
      title: "Tickets & Reservations | The Yoga Rescue",
      description: "Buy member cards, book events and reserve retreats at The Yoga Rescue in Jimbaran, Bali.",
    },
    title: "Tickets & reservations",
    lead: "Member cards, event tickets and retreat spots, all in one place.",
    memberCards: "Member cards",
    events: "Events",
    cardsAside: "Regular daily classes need no booking. Just drop in.",
    cardsA: "Buy your ",
    cardsB: "member card",
    eventsAside: "Workshops and special sessions need a ticket.",
    eventsA: "Book your spot for an ",
    eventsB: "event",
    ctaA: "Thinking about a ",
    ctaB: "retreat?",
    ctaText: "Dates for the next retreat are not set yet. Message us to hear first.",
    retreats: "Retreats",
    whatsapp: "WhatsApp us",
  },
  id: {
    meta: {
      title: "Tiket & Reservasi | The Yoga Rescue",
      description: "Beli member card, pesan tempat untuk acara, dan reservasi retret di The Yoga Rescue, Jimbaran, Bali.",
    },
    title: "Tiket & reservasi",
    lead: "Member card, tiket acara, dan tempat di retret, semuanya di satu tempat.",
    memberCards: "Member card",
    events: "Acara",
    cardsAside: "Kelas harian reguler tidak perlu reservasi. Langsung saja datang.",
    cardsA: "Beli ",
    cardsB: "member card Anda",
    eventsAside: "Workshop dan sesi khusus memerlukan tiket.",
    eventsA: "Pesan tempat Anda untuk ",
    eventsB: "acara",
    ctaA: "Tertarik ikut ",
    ctaB: "retret?",
    ctaText: "Tanggal retret berikutnya belum ditentukan. Kirim pesan kepada kami agar Anda yang pertama tahu.",
    retreats: "Retret",
    whatsapp: "Hubungi via WhatsApp",
  },
});

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const lang = await initLang(params);
  return copy[lang].meta;
}

export const revalidate = 3600;

export default async function TicketsPage({ params }: LangParams) {
  const lang = await initLang(params);
  const c = copy[lang];
  const { upcomingEvents } = getContent(lang);
  const ev = upcomingEvents().slice(0, 6);
  return (
    <>
      <PageHero
        size="md"
        title={c.title}
        lead={c.lead}
        actions={
          <>
            <Btn href="#cards" arrow={false}>
              {c.memberCards}
            </Btn>
            <Btn href="#events" variant="ghostLight" arrow={false}>
              {c.events}
            </Btn>
          </>
        }
      />

      <Section id="cards">
        <Heading aside={c.cardsAside}>
          {c.cardsA}
          {accent(c.cardsB)}
        </Heading>
        <PriceCards />
      </Section>

      <Section id="events">
        <Heading aside={c.eventsAside}>
          {c.eventsA}
          {accent(c.eventsB)}
        </Heading>
        {/* 2 columns when that fills every row evenly, otherwise 3 */}
        <div className={`grid gap-3 md:grid-cols-2 ${ev.length % 3 !== 0 && ev.length % 2 === 0 ? "" : "lg:grid-cols-3"}`}>
          {ev.map((e, i) => (
            <Reveal key={e.slug} delay={(i % 3) * 0.05}>
              <EventCard e={e} />
            </Reveal>
          ))}
        </div>
      </Section>
      <CtaBand
        title={
          <>
            {c.ctaA}
            <span className="text-teal">{c.ctaB}</span>
          </>
        }
        text={c.ctaText}
        img="/img/blog/melasti-beach.jpg"
        alt=""
        actions={
          <>
            <Btn href={links.retreats}>{c.retreats}</Btn>
            <Btn href={links.whatsapp} variant="ghostLight" arrow={false}>
              {c.whatsapp}
            </Btn>
          </>
        }
      />
    </>
  );
}
