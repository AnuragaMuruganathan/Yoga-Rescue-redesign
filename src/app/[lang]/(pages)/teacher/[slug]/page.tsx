import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/ui/LocalLink";
import { notFound } from "next/navigation";
import { getContent } from "@/content";
import { dict } from "@/lib/i18n";
import { initLang } from "@/lib/lang";
import { links } from "@/lib/site";
import Btn from "@/components/ui/Btn";
import { Heading, Section, accent } from "@/components/ui/Section";
import Reveal from "@/components/Reveal";
import TeacherCard from "@/components/pages/TeacherCard";

type Props = { params: Promise<{ lang: string; slug: string }> };

const copy = dict({
  en: {
    metaFallback: (name: string, role: string) => `${name}, ${role} at The Yoga Rescue.`,
    all: "All teachers",
    portrait: (name: string) => `Portrait of ${name}`,
    meet: (name: string) => `Come and meet ${name} in class.`,
    classes: "Classes this week",
    full: "Full schedule",
    moreA: "More ",
    moreB: "teachers",
  },
  id: {
    metaFallback: (name: string, role: string) => `${name}, ${role} di The Yoga Rescue.`,
    all: "Semua pengajar",
    portrait: (name: string) => `Potret ${name}`,
    meet: (name: string) => `Datang dan temui ${name} di kelas.`,
    classes: "Kelas minggu ini",
    full: "Jadwal lengkap",
    moreA: "Pengajar ",
    moreB: "lainnya",
  },
});

export function generateStaticParams() {
  return getContent("en").teachers.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await initLang(params);
  const t = getContent(lang).teacherBySlug((await params).slug);
  return t ? { title: `${t.name} | The Yoga Rescue`, description: t.bio[0] ?? copy[lang].metaFallback(t.name, t.role) } : {};
}

export default async function TeacherPage({ params }: Props) {
  const lang = await initLang(params);
  const c = copy[lang];
  const { classesForTeacher, dayNames, teacherBySlug, teachers } = getContent(lang);
  const t = teacherBySlug((await params).slug);
  if (!t) notFound();
  const classes = classesForTeacher(t.slug);
  const idx = teachers.findIndex((x) => x.slug === t.slug);
  const others = [1, 2, 3, 4].map((k) => teachers[(idx + k) % teachers.length]);

  return (
    <>
      {/* No dark hero here, so the header starts solid */}
      <Section className="pt-36 lg:pt-40">
        <span data-header-solid hidden />
        <Link href="/teacher" className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-teal-deep hover:underline">
          <span aria-hidden>←</span> {c.all}
        </Link>
        <div className="grid gap-3 lg:grid-cols-12">
          {t.img && (
          <Reveal className="relative aspect-[4/5] overflow-hidden rounded-[22px] bg-teal-tint lg:col-span-5 lg:aspect-auto lg:min-h-[620px]">
            <Image src={t.img} alt={c.portrait(t.name)} fill priority sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </Reveal>
          )}
          <div className={`flex flex-col gap-3 ${t.img ? "lg:col-span-7" : "lg:col-span-12"}`}>
            <Reveal delay={0.06} className="rounded-[22px] bg-teal-tint p-7 sm:p-10 lg:p-12">
              <h1 className="text-[clamp(2.75rem,6vw,5.5rem)] font-medium leading-[0.95] tracking-[-0.035em] text-navy">{t.name}</h1>
              <p className="mt-3 text-lg text-teal-deep">{t.role}</p>
              {t.bio.length > 0 ? (
                <div className="mt-6 grid gap-4">
                  {t.bio.map((p, i) => (
                    <p key={i} className="text-[17px] leading-relaxed text-ink/90">
                      {p}
                    </p>
                  ))}
                </div>
              ) : (
                <p className="mt-6 text-[17px] leading-relaxed text-muted">{c.meet(t.name)}</p>
              )}
            </Reveal>
            {classes.length > 0 && (
            <Reveal delay={0.12} className="rounded-[22px] bg-navy p-7 text-white sm:p-10">
              <h2 className="text-2xl font-medium">{c.classes}</h2>
              <ul className="mt-5 divide-y divide-white/15 border-y border-white/15">
                  {classes.map((k) => (
                    <li key={`${k.day}-${k.start}`} className="flex flex-wrap items-center justify-between gap-2 py-3">
                      <span className="font-medium">{k.name}</span>
                      <span className="tabular-nums text-white/70">
                        {dayNames[k.day]} · {k.start} – {k.end}
                      </span>
                    </li>
                  ))}
                </ul>
              <div className="mt-6">
                <Btn href={links.schedule} variant="white">
                  {c.full}
                </Btn>
              </div>
            </Reveal>
            )}
          </div>
        </div>
      </Section>

      <Section className="pb-14 lg:pb-20">
        <Heading>
          {c.moreA}
          {accent(c.moreB)}
        </Heading>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {others.map((o) => (
            <TeacherCard key={o.slug} t={o} />
          ))}
        </div>
      </Section>
    </>
  );
}
