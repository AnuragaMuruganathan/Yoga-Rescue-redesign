import type { Metadata } from "next";
import { getContent } from "@/content";
import { dict } from "@/lib/i18n";
import { initLang, type LangParams } from "@/lib/lang";
import PageHero from "@/components/ui/PageHero";
import { Heading, Section, accent } from "@/components/ui/Section";
import Reveal from "@/components/Reveal";
import PostCard from "@/components/pages/PostCard";

const copy = dict({
  en: {
    meta: {
      title: "Blog | The Yoga Rescue",
      description: "Yoga styles, tips for your first class and life on the mat in south Bali, from The Yoga Rescue.",
    },
    lead: "Yoga styles, first-class tips and life on the mat in south Bali.",
    count: (n: number) => `${n} articles from our studio in Jimbaran.`,
    heading: ["Latest ", "stories"],
  },
  id: {
    meta: {
      title: "Blog | The Yoga Rescue",
      description: "Gaya yoga, tips untuk kelas pertama Anda, dan kehidupan di atas matras di Bali selatan, dari The Yoga Rescue.",
    },
    lead: "Gaya yoga, tips kelas pertama, dan kehidupan di atas matras di Bali selatan.",
    count: (n: number) => `${n} artikel dari studio kami di Jimbaran.`,
    heading: ["Cerita ", "terbaru"],
  },
});

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const lang = await initLang(params);
  return copy[lang].meta;
}

export default async function BlogPage({ params }: LangParams) {
  const lang = await initLang(params);
  const c = copy[lang];
  const { posts } = getContent(lang);
  const [first, ...rest] = posts;
  return (
    <>
      <PageHero
        size="md"
        title="Blog"
        lead={c.lead}
        img="/img/blog/Ashtanga-at-The-Yoga-Rescue-3.jpg"
              />
      <Section className="pb-14 lg:pb-20">
        <Heading aside={c.count(posts.length)}>{c.heading[0]}{accent(c.heading[1])}</Heading>
        <div className="grid gap-3">
          <Reveal>
            <PostCard p={first} large />
          </Reveal>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 0.05}>
                <PostCard p={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
