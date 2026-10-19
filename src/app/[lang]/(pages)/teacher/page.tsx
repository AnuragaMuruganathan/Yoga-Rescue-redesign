import type { Metadata } from "next";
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
      title: "Our Teachers | The Yoga Rescue",
      description: "Meet the teachers and team of The Yoga Rescue in Jimbaran, Bali.",
    },
    title: "Our teachers",
    lead: "Locals and yogis from abroad, sharing one love for yoga. Teaching in English and Bahasa Indonesia.",
    whoWhen: "Who teaches when",
    aside: "Tap a teacher to read their story and see their classes this week.",
    headA: "Meet the ",
    headB: "team",
    ctaA: "Practice with them ",
    ctaB: "this week",
    schedule: "Class schedule",
  },
  id: {
    meta: {
      title: "Tim Kami | The Yoga Rescue",
      description: "Kenali para pengajar dan tim The Yoga Rescue di Jimbaran, Bali.",
    },
    title: "Para pengajar kami",
    lead: "Warga lokal dan yogi dari mancanegara, dengan satu kecintaan pada yoga. Mengajar dalam bahasa Inggris dan Bahasa Indonesia.",
    whoWhen: "Siapa mengajar kapan",
    aside: "Ketuk nama pengajar untuk membaca kisahnya dan melihat kelasnya minggu ini.",
    headA: "Kenali ",
    headB: "tim kami",
    ctaA: "Berlatih bersama mereka ",
    ctaB: "minggu ini",
    schedule: "Jadwal kelas",
  },
});

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const lang = await initLang(params);
  return copy[lang].meta;
}

export default async function TeachersPage({ params }: LangParams) {
  const lang = await initLang(params);
  const c = copy[lang];
  const { teachers } = getContent(lang);
  return (
    <>
      <PageHero
        size="md"
        title={c.title}
        lead={c.lead}
        img="/img/site/Aerial-Yoga-at-The-Yoga-Rescue.jpg"
        alt=""
        actions={<Btn href={links.schedule}>{c.whoWhen}</Btn>}
      />
      <Section>
        <Heading aside={c.aside}>
          {c.headA}
          {accent(c.headB)}
        </Heading>
        <div className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
          {teachers.map((t, i) => (
            <Reveal key={t.slug} delay={(i % 4) * 0.04}>
              <TeacherCard t={t} />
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
        img="/img/shala-shanti.jpg"
        actions={<Btn href={links.schedule}>{c.schedule}</Btn>}
      />
    </>
  );
}
