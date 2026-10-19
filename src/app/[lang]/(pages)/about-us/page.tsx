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
import TeacherCard from "@/components/pages/TeacherCard";

const copy = dict({
  en: {
    meta: {
      title: "About Us | The Yoga Rescue",
      description: "The Yoga Rescue is a peaceful yoga studio in Jimbaran, Bali, where everyone is welcome. Meet our mission and our team.",
    },
    heroLead: "A peaceful studio in Jimbaran, Bali. Everyone is welcome: age, shape and background do not matter.",
    heroAlt: "The Yoga Rescue studio",
    meetTeam: "Meet the team",
    classStyles: "Class styles",
    uniteA: "Yoga means ",
    uniteB: "to unite.",
    uniteText:
      "Yoga originated in India; in Sanskrit, the word means to unite. Our teachers reflect this: some are local, some are from abroad, and we all share the love for yoga. Come and discover.",
    values: ["Sharing with others", "Lifelong learning", "Respect your limits", "Connecting people", "Breath & meditation", "Bring out the best in you"],
    stats: ["teachers & team", "classes every week", "days a week"],
    valuesLabel: "What we stand for",
    peopleAside: "Founded by Nia, run together with Anna and Mariani.",
    peopleA: "The people behind ",
    peopleB: "the studio",
    meetAll: (n: number) => `Meet all ${n} teachers`,
    ctaA: "Come and ",
    ctaB: "practice with us",
    ctaText: "Hatha, Vinyasa, Ashtanga, Yin, Aerial and more. Every day.",
    schedule: "Class schedule",
    findUs: "Find us",
  },
  id: {
    meta: {
      title: "Tentang Kami | The Yoga Rescue",
      description: "The Yoga Rescue adalah studio yoga yang tenang di Jimbaran, Bali, tempat semua orang disambut. Kenali misi dan tim kami.",
    },
    heroLead: "Studio yang tenang di Jimbaran, Bali. Semua orang disambut: usia, bentuk tubuh, dan latar belakang tidak menjadi soal.",
    heroAlt: "Studio The Yoga Rescue",
    meetTeam: "Kenali tim kami",
    classStyles: "Jenis kelas",
    uniteA: "Yoga berarti ",
    uniteB: "menyatukan.",
    uniteText:
      "Yoga berasal dari India; dalam bahasa Sanskerta, kata ini berarti menyatukan. Para pengajar kami mencerminkan hal ini: ada yang berasal dari Bali, ada pula yang datang dari luar negeri, dan kami semua berbagi kecintaan yang sama pada yoga. Datang dan rasakan sendiri.",
    values: ["Berbagi dengan sesama", "Belajar sepanjang hayat", "Hargai batas diri Anda", "Menghubungkan orang", "Napas & meditasi", "Menampilkan versi terbaik diri Anda"],
    stats: ["pengajar & tim", "kelas setiap minggu", "hari dalam seminggu"],
    valuesLabel: "Nilai-nilai kami",
    peopleAside: "Didirikan oleh Nia, dijalankan bersama Anna dan Mariani.",
    peopleA: "Orang-orang di balik ",
    peopleB: "studio",
    meetAll: (n: number) => `Kenali ${n} pengajar kami`,
    ctaA: "Mari ",
    ctaB: "berlatih bersama kami",
    ctaText: "Hatha, Vinyasa, Ashtanga, Yin, Aerial, dan banyak lagi. Setiap hari.",
    schedule: "Jadwal kelas",
    findUs: "Lokasi kami",
  },
});

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const lang = await initLang(params);
  return copy[lang].meta;
}

export default async function AboutPage({ params }: LangParams) {
  const lang = await initLang(params);
  const c = copy[lang];
  const { schedule, teachers } = getContent(lang);
  const values = c.values;
  const stats = [
    { n: `${teachers.length}`, l: c.stats[0] },
    { n: `${schedule.length}`, l: c.stats[1] },
    { n: "7", l: c.stats[2] },
  ];
  const founders = teachers.filter((t) => /owner|pemilik/i.test(t.role));
  return (
    <>
      <PageHero
        title="The Yoga Rescue"
        lead={c.heroLead}
        img="/img/site/header_studio5.jpg"
        alt={c.heroAlt}
        actions={
          <>
            <Btn href="/teacher">{c.meetTeam}</Btn>
            <Btn href={links.styles} variant="ghostLight" arrow={false}>
              {c.classStyles}
            </Btn>
          </>
        }
      />

      <Section>
        <div className="grid gap-3 lg:grid-cols-12">
          <Reveal className="flex flex-col justify-center gap-6 rounded-[22px] bg-teal-tint p-7 sm:p-10 lg:col-span-7 lg:p-14">
            <h2 className="text-[clamp(2rem,4.4vw,3.75rem)] font-medium leading-[1.02] tracking-[-0.03em] text-navy">
              {c.uniteA}
              <span className="text-teal-deep">{c.uniteB}</span>
            </h2>
            <p className="max-w-xl text-lg leading-relaxed text-ink">
              {c.uniteText}
            </p>
          </Reveal>
          <Reveal delay={0.06} className="relative min-h-[280px] overflow-hidden rounded-[22px] lg:col-span-5">
            <Image src="/img/blog/The-Yoga-Rescue-Yin-Yoga-web.jpg" alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </Reveal>
        </div>
        <dl className="mt-3 grid grid-cols-3 divide-x divide-line rounded-[22px] border border-line">
          {stats.map((s) => (
            <div key={s.l} className="flex flex-col-reverse gap-1 p-4 sm:p-7">
              <dt className="text-sm text-muted sm:text-base">{s.l}</dt>
              <dd className="text-[clamp(1.75rem,4vw,3.5rem)] font-medium leading-none tracking-[-0.03em] text-teal-deep tabular-nums">{s.n}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <section aria-label={c.valuesLabel} className="mt-3 bg-navy py-8 text-white lg:py-10">
        <ul className="mx-auto flex max-w-[1400px] flex-wrap gap-x-6 gap-y-2 px-4 text-[clamp(1.25rem,2.4vw,2rem)] font-medium tracking-[-0.02em] sm:px-6 lg:px-10">
          {values.map((v) => (
            <li key={v} className="flex items-center gap-3">
              <span aria-hidden className="size-2 shrink-0 rounded-full bg-teal" />
              {v}
            </li>
          ))}
        </ul>
      </section>

      <Section>
        <Heading aside={c.peopleAside}>
          {c.peopleA}
          {accent(c.peopleB)}
        </Heading>
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          {founders.map((t, i) => (
            <Reveal key={t.slug} delay={i * 0.06}>
              <TeacherCard t={t} />
            </Reveal>
          ))}
        </div>
        <div className="mt-8">
          <Btn href="/teacher" variant="navy">
            {c.meetAll(teachers.length)}
          </Btn>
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
        img="/img/site/anti-gravity-at-the-yoga-rescue5.jpg"
        alt=""
        actions={
          <>
            <Btn href={links.schedule}>{c.schedule}</Btn>
            <Btn href={links.location} variant="ghostLight" arrow={false}>
              {c.findUs}
            </Btn>
          </>
        }
      />
    </>
  );
}
