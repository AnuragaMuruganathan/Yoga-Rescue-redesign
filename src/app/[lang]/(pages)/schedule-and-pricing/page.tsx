import type { Metadata } from "next";
import Link from "@/components/ui/LocalLink";
import { getContent } from "@/content";
import { dict } from "@/lib/i18n";
import { initLang, type LangParams } from "@/lib/lang";
import { links } from "@/lib/site";
import PageHero from "@/components/ui/PageHero";
import Btn from "@/components/ui/Btn";
import { Heading, Section, accent } from "@/components/ui/Section";
import CtaBand from "@/components/ui/CtaBand";
import Timetable from "@/components/pages/Timetable";
import PriceCards from "@/components/pages/PriceCards";
import Faq from "@/components/pages/Faq";
import Reveal from "@/components/Reveal";

const copy = dict({
  en: {
    meta: {
      title: "Schedule & Pricing | The Yoga Rescue",
      description: "Weekly yoga class schedule and pricing at The Yoga Rescue in Jimbaran, Bali. Drop in, no booking needed.",
    },
    facts: ["Drop in, no booking needed", "Mats & props provided", "Arrive 10–15 min early"],
    title: "Schedule & Pricing",
    lead: "Daily classes in Jimbaran, just minutes from Ungasan and Uluwatu.",
    heroAlt: "A class in Shala Sattva",
    viewSchedule: "View schedule",
    pricing: "Pricing",
    scheduleAside: "Occasionally a substitute teacher may lead a class due to last-minute changes.",
    scheduleA: "This week's ",
    scheduleB: "classes",
    pricingAside: "Every member card also gets you 10% off at our partner cafés and spa.",
    pricingA: "Simple ",
    pricingB: "pricing",
    terms: "Member card terms & conditions",
    partnersA: "See all partner offers on",
    partnersLink: "member discounts",
    faqA: "Good to ",
    faqB: "know",
    faqText: "Still unsure? Message us on WhatsApp and we'll help you pick a class.",
    askWa: "Ask on WhatsApp",
    ctaA: "Workshops, sound healing & ",
    ctaB: "special classes",
    ctaText: "Some sessions need a ticket. Book your spot ahead.",
    ctaAlt: "Sound healing session",
    seeEvents: "See events",
    retreats: "Retreats",
  },
  id: {
    meta: {
      title: "Jadwal & Harga | The Yoga Rescue",
      description: "Jadwal mingguan dan harga kelas yoga di The Yoga Rescue, Jimbaran, Bali. Langsung datang, tanpa perlu reservasi.",
    },
    facts: ["Langsung datang, tanpa reservasi", "Mat & alat peraga tersedia", "Datang 10–15 menit lebih awal"],
    title: "Jadwal & Harga",
    lead: "Kelas setiap hari di Jimbaran, hanya beberapa menit dari Ungasan dan Uluwatu.",
    heroAlt: "Kelas di Shala Sattva",
    viewSchedule: "Lihat jadwal",
    pricing: "Harga",
    scheduleAside: "Terkadang guru pengganti dapat memimpin kelas karena perubahan mendadak.",
    scheduleA: "Kelas ",
    scheduleB: "minggu ini",
    pricingAside: "Setiap kartu anggota juga memberi Anda diskon 10% di kafe dan spa mitra kami.",
    pricingA: "Harga yang ",
    pricingB: "sederhana",
    terms: "Syarat & ketentuan Member Card",
    partnersA: "Lihat semua penawaran mitra di halaman",
    partnersLink: "diskon member card",
    faqA: "Perlu ",
    faqB: "diketahui",
    faqText: "Masih ragu? Kirim pesan WhatsApp kepada kami dan kami akan membantu Anda memilih kelas.",
    askWa: "Tanya via WhatsApp",
    ctaA: "Workshop, sound healing & ",
    ctaB: "kelas khusus",
    ctaText: "Beberapa sesi memerlukan tiket. Pesan tempat Anda lebih awal.",
    ctaAlt: "Sesi sound healing",
    seeEvents: "Lihat acara",
    retreats: "Retret",
  },
});

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const lang = await initLang(params);
  return copy[lang].meta;
}

export default async function SchedulePage({ params }: LangParams) {
  const lang = await initLang(params);
  const c = copy[lang];
  const { cardTerms, faqs, schedule, dayNames, teacherSlugFor } = getContent(lang);
  const facts = c.facts;
  const slots = schedule.map((s) => ({ ...s, teacherSlug: teacherSlugFor(s.teacher) }));
  return (
    <>
      <PageHero
        title={c.title}
        lead={c.lead}
        img="/img/shala-sattva.jpg"
        alt={c.heroAlt}
        actions={
          <>
            <Btn href="#schedule" arrow={false}>
              {c.viewSchedule}
            </Btn>
            <Btn href="#pricing" variant="ghostLight" arrow={false}>
              {c.pricing}
            </Btn>
          </>
        }
      >
        <ul className="flex flex-wrap gap-2">
          {facts.map((f) => (
            <li key={f} className="inline-flex h-9 items-center rounded-full border border-white/30 px-4 text-sm text-white/95">
              {f}
            </li>
          ))}
        </ul>
      </PageHero>

      <Section id="schedule">
        <Heading aside={c.scheduleAside}>
          {c.scheduleA}
          {accent(c.scheduleB)}
        </Heading>
        <Timetable schedule={slots} dayNames={dayNames} />
      </Section>

      <Section id="pricing">
        <Heading aside={c.pricingAside}>
          {c.pricingA}
          {accent(c.pricingB)}
        </Heading>
        <PriceCards />
        <Reveal className="mt-3">
          <details className="group rounded-[22px] bg-teal-tint p-6 sm:p-8">
            <summary className="flex cursor-pointer list-none items-center [&::-webkit-details-marker]:hidden justify-between gap-4 text-lg font-medium text-navy">
              {c.terms}
              <span aria-hidden className="text-2xl leading-none text-teal-deep transition-transform group-open:rotate-45">+</span>
            </summary>
            <ul className="mt-5 grid gap-2.5 md:grid-cols-2 md:gap-x-10">
              {cardTerms.map((t) => (
                <li key={t} className="flex gap-3 text-[15px] text-ink">
                  <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-teal-deep" />
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[15px] text-muted">
              {c.partnersA}{" "}
              <Link href={links.discounts} className="font-medium text-teal-deep underline-offset-4 hover:underline">
                {c.partnersLink}
              </Link>
              .
            </p>
          </details>
        </Reveal>
      </Section>

      <Section id="faq">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <Reveal className="lg:sticky lg:top-32 lg:self-start">
            <h2 className="text-balance text-[clamp(2rem,4.4vw,3.75rem)] font-medium leading-[1.02] tracking-[-0.03em] text-navy">
              {c.faqA}
              {accent(c.faqB)}
            </h2>
            <p className="mt-4 max-w-sm text-lg text-muted">{c.faqText}</p>
            <div className="mt-6">
              <Btn href={links.whatsapp} variant="navy">
                {c.askWa}
              </Btn>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <Faq items={faqs} />
          </Reveal>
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
        img="/img/site/SoundHealing2.jpg"
        alt={c.ctaAlt}
        actions={
          <>
            <Btn href={links.events}>{c.seeEvents}</Btn>
            <Btn href={links.retreats} variant="ghostLight" arrow={false}>
              {c.retreats}
            </Btn>
          </>
        }
      />
    </>
  );
}
