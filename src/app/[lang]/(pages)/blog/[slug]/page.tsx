import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "@/components/ui/LocalLink";
import { getContent, isoDate } from "@/content";
import { dict, formatDate } from "@/lib/i18n";
import { initLang } from "@/lib/lang";
import { links } from "@/lib/site";
import PageHero from "@/components/ui/PageHero";
import Btn from "@/components/ui/Btn";
import { Heading, Section, accent } from "@/components/ui/Section";
import Prose from "@/components/ui/Prose";
import PostCard from "@/components/pages/PostCard";
import Reveal from "@/components/Reveal";

type Props = { params: Promise<{ lang: string; slug: string }> };

const copy = dict({
  en: {
    all: "All articles",
    tryTitle: "Try it on the mat",
    tryText: "Drop in to any daily class. No booking needed.",
    schedule: "Class schedule",
    questions: "Questions?",
    whatsapp: "Message us on WhatsApp",
    keep: ["Keep ", "reading"],
  },
  id: {
    all: "Semua artikel",
    tryTitle: "Coba langsung di matras",
    tryText: "Datang saja ke kelas harian mana pun. Tanpa reservasi.",
    schedule: "Jadwal kelas",
    questions: "Ada pertanyaan?",
    whatsapp: "Kirim pesan via WhatsApp",
    keep: ["Baca ", "juga"],
  },
});

export function generateStaticParams() {
  return getContent("en").posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await initLang(params);
  const p = getContent(lang).postBySlug((await params).slug);
  return p ? { title: `${p.title} | The Yoga Rescue`, description: p.excerpt.slice(0, 160) } : {};
}

export default async function PostPage({ params }: Props) {
  const lang = await initLang(params);
  const c = copy[lang];
  const { posts, postBySlug } = getContent(lang);
  const p = postBySlug((await params).slug);
  if (!p) notFound();
  // Dates are stored in English ("November 29, 2025"); shown localized on the Indonesian site
  const iso = p.date ? isoDate(p.date) : undefined;
  const date = lang === "id" && iso ? formatDate(lang, iso) : p.date;
  const idx = posts.findIndex((x) => x.slug === p.slug);
  const related = [1, 2, 3].map((k) => posts[(idx + k) % posts.length]);

  return (
    <>
      <PageHero size="md" title={p.title} lead={date || undefined} img={p.img ?? "/img/site/header_studio5.jpg"} />

      <Section>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <article className="lg:col-span-8">
            <Link href="/blog" className="mb-6 inline-flex h-11 items-center gap-2 font-medium text-teal-deep hover:underline">
              <span aria-hidden>←</span> {c.all}
            </Link>
            <Prose blocks={p.body} />
          </article>
          <aside className="lg:col-span-4">
            <div className="grid gap-3 lg:sticky lg:top-32">
              <div className="rounded-[22px] bg-navy p-7 text-white">
                <p className="text-2xl font-medium leading-tight">{c.tryTitle}</p>
                <p className="mt-2 text-white/70">{c.tryText}</p>
                <div className="mt-6">
                  <Btn href={links.schedule}>{c.schedule}</Btn>
                </div>
              </div>
              <div className="rounded-[22px] bg-teal-tint p-7">
                <p className="text-lg font-medium text-navy">{c.questions}</p>
                <a href={links.whatsapp} className="mt-2 inline-block font-medium text-teal-deep hover:underline">
                  {c.whatsapp}
                </a>
              </div>
            </div>
          </aside>
        </div>
      </Section>

      <Section className="pb-14 lg:pb-20">
        <Heading>{c.keep[0]}{accent(c.keep[1])}</Heading>
        <div className="grid gap-3 md:grid-cols-3">
          {related.map((r, i) => (
            <Reveal key={r.slug} delay={i * 0.05}>
              <PostCard p={r} />
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
