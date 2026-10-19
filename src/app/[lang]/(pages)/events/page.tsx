import type { Metadata } from "next";
import { getContent } from "@/content";
import { dict } from "@/lib/i18n";
import { initLang, type LangParams } from "@/lib/lang";
import { links } from "@/lib/site";
import PageHero from "@/components/ui/PageHero";
import Btn from "@/components/ui/Btn";
import { Heading, Section, accent } from "@/components/ui/Section";
import CtaBand from "@/components/ui/CtaBand";
import EventCard from "@/components/pages/EventCard";
import Reveal from "@/components/Reveal";

const copy = dict({
  en: {
    meta: {
      title: "Events & Workshops | The Yoga Rescue",
      description: "Workshops, sound healing, masterclasses and special sessions at The Yoga Rescue in Jimbaran, Bali.",
    },
    title: "Events & workshops",
    lead: "Workshops, masterclasses and themed sessions in Jimbaran, near Ungasan and Uluwatu.",
    alt: "Sound healing with singing bowls",
    upcoming: "Upcoming events",
    daily: "Daily classes",
    comingAside: "Booking required. Tap an event for details and tickets.",
    coming: ["Coming ", "up"],
    weeklyAside: "Book a one-to-one session, every Saturday.",
    weekly: ["Weekly ", "sessions"],
    ctaTitle: ["Prefer a regular ", "class?"],
    ctaText: "Drop in to any daily class. No booking needed.",
    ctaAlt: "Class in Shala Sattva",
    schedule: "Class schedule",
    private: "Private sessions",
  },
  id: {
    meta: {
      title: "Acara & Workshop | The Yoga Rescue",
      description: "Workshop, sound healing, masterclass, dan sesi spesial di The Yoga Rescue, Jimbaran, Bali.",
    },
    title: "Acara & workshop",
    lead: "Workshop, masterclass, dan sesi bertema di Jimbaran, dekat Ungasan dan Uluwatu.",
    alt: "Sound healing dengan singing bowl",
    upcoming: "Acara mendatang",
    daily: "Kelas harian",
    comingAside: "Wajib reservasi. Ketuk acara untuk detail dan tiket.",
    coming: ["Segera ", "hadir"],
    weeklyAside: "Pesan sesi privat satu lawan satu, setiap Sabtu.",
    weekly: ["Sesi ", "mingguan"],
    ctaTitle: ["Lebih suka kelas ", "reguler?"],
    ctaText: "Datang saja ke kelas harian mana pun. Tanpa reservasi.",
    ctaAlt: "Kelas di Shala Sattva",
    schedule: "Jadwal kelas",
    private: "Sesi privat",
  },
});

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const lang = await initLang(params);
  return copy[lang].meta;
}

// Re-check hourly so past events drop off the list.
export const revalidate = 3600;

export default async function EventsPage({ params }: LangParams) {
  const lang = await initLang(params);
  const c = copy[lang];
  const list = getContent(lang).upcomingEvents();
  const dated = list.filter((e) => !e.recurring);
  const recurring = list.filter((e) => e.recurring);
  const [featured, ...rest] = dated;

  return (
    <>
      <PageHero
        title={c.title}
        lead={c.lead}
        img="/img/site/SoundHealing.jpg"
        alt={c.alt}
        actions={
          <>
            <Btn href="#upcoming" arrow={false}>
              {c.upcoming}
            </Btn>
            <Btn href={links.schedule} variant="ghostLight" arrow={false}>
              {c.daily}
            </Btn>
          </>
        }
      />

      <Section id="upcoming">
        <Heading aside={c.comingAside}>{c.coming[0]}{accent(c.coming[1])}</Heading>
        <div className="grid gap-3">
          {featured && (
            <Reveal>
              <EventCard e={featured} large />
            </Reveal>
          )}
          {/* 2 columns when that fills every row evenly, otherwise 3 */}
          <div className={`grid gap-3 md:grid-cols-2 ${rest.length % 3 !== 0 && rest.length % 2 === 0 ? "" : "lg:grid-cols-3"}`}>
            {rest.map((e, i) => (
              <Reveal key={e.slug} delay={i * 0.06}>
                <EventCard e={e} />
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {recurring.length > 0 && (
        <Section>
          <Heading aside={c.weeklyAside}>{c.weekly[0]}{accent(c.weekly[1])}</Heading>
          <div className="grid gap-3 md:grid-cols-2">
            {recurring.map((e, i) => (
              <Reveal key={e.slug} delay={i * 0.06}>
                <EventCard e={e} />
              </Reveal>
            ))}
          </div>
        </Section>
      )}
      <CtaBand
        title={
          <>
            {c.ctaTitle[0]}<span className="text-teal">{c.ctaTitle[1]}</span>
          </>
        }
        text={c.ctaText}
        img="/img/styles/Wheel-Yoga.jpg"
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
