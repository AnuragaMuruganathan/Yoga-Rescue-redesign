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

const copy = dict({
  en: {
    meta: {
      title: "Styles of the Classes | The Yoga Rescue",
      description: "Hatha, Vinyasa, Ashtanga, Yin, Power, Aerial, Sound Healing and more at The Yoga Rescue in Jimbaran, Bali.",
    },
    title: "Styles of the classes",
    lead: "From slow and restorative to strong and dynamic. Find the practice that fits you today.",
    seeSchedule: "See the schedule",
    aside: "Not sure where to start? Morning Yoga, Hatha, Gentle Flow and Yin are great for beginners.",
    waysA: (n: number) => `${n} ways to `,
    waysB: "practice",
    weekly: (n: number) => `${n} class${n > 1 ? "es" : ""} this week`,
    byBooking: "By booking or special event",
    unsureA: "Not sure which style ",
    unsureB: "suits you?",
    unsureText: "Tell us how you like to move and we'll suggest a class.",
    askWa: "Ask on WhatsApp",
    ctaA: "Want it ",
    ctaB: "one-to-one?",
    ctaText: "Any style can be booked as a private class.",
    privateClasses: "Private classes",
    schedule: "Schedule",
  },
  id: {
    meta: {
      title: "Jenis Kelas | The Yoga Rescue",
      description: "Hatha, Vinyasa, Ashtanga, Yin, Power, Aerial, Sound Healing, dan banyak lagi di The Yoga Rescue, Jimbaran, Bali.",
    },
    title: "Jenis kelas",
    lead: "Dari yang lembut dan restoratif hingga yang kuat dan dinamis. Temukan latihan yang cocok untuk Anda hari ini.",
    seeSchedule: "Lihat jadwal",
    aside: "Bingung mau mulai dari mana? Morning Yoga, Hatha, Gentle Flow, dan Yin sangat cocok untuk pemula.",
    waysA: (n: number) => `${n} cara untuk `,
    waysB: "berlatih",
    weekly: (n: number) => `${n} kelas minggu ini`,
    byBooking: "Dengan reservasi atau acara khusus",
    unsureA: "Bingung gaya mana yang ",
    unsureB: "cocok untuk Anda?",
    unsureText: "Ceritakan bagaimana Anda suka bergerak, dan kami akan menyarankan kelas yang tepat.",
    askWa: "Tanya via WhatsApp",
    ctaA: "Ingin ",
    ctaB: "sesi pribadi?",
    ctaText: "Setiap gaya bisa dipesan sebagai kelas privat.",
    privateClasses: "Kelas Privat",
    schedule: "Jadwal",
  },
});

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const lang = await initLang(params);
  return copy[lang].meta;
}

/** First sentences of a description, up to about 230 characters, never cut mid-sentence. */
function summary(text: string) {
  const sentences = text.match(/[^.!?]+[.!?]+(\s|$)/g) ?? [text];
  let out = "";
  for (const sn of sentences) {
    if (out && (out + sn).length > 230) break;
    out += sn;
  }
  return out.trim();
}

export default async function StylesPage({ params }: LangParams) {
  const lang = await initLang(params);
  const c = copy[lang];
  const { classesForStyle, styles } = getContent(lang);
  return (
    <>
      <PageHero
        title={c.title}
        lead={c.lead}
        img="/img/styles/Ashtanga.jpg"
        alt=""
        actions={<Btn href={links.schedule}>{c.seeSchedule}</Btn>}
      />

      <Section>
        <Heading aside={c.aside}>
          {c.waysA(styles.length)}
          {accent(c.waysB)}
        </Heading>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {styles.map((s, i) => {
            const weekly = classesForStyle(s).length;
            return (
              <Reveal key={s.slug} delay={(i % 3) * 0.05}>
                <article id={s.slug} className="group flex h-full scroll-mt-28 flex-col overflow-hidden rounded-[22px] border border-line bg-white">
                  <div className="relative aspect-[16/10] overflow-hidden bg-teal-tint">
                    {s.img && (
                      <Image src={s.img} alt="" fill sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-calm group-hover:scale-105" />
                    )}
                    <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[13px] font-medium text-navy">{s.level}</span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between gap-6 p-6 sm:p-7">
                    <div>
                      <h3 className="text-2xl font-medium tracking-[-0.015em] text-navy">{s.name}</h3>
                      <p className="mt-3 leading-relaxed text-muted">{summary(s.desc[0])}</p>
                    </div>
                    <p className="border-t border-line pt-4 text-sm font-medium text-teal-deep">
                      {weekly > 0 ? c.weekly(weekly) : c.byBooking}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
          <Reveal className="flex flex-col justify-center gap-6 rounded-[22px] bg-navy p-7 text-white sm:p-9">
            <h3 className="text-[clamp(1.75rem,2.6vw,2.5rem)] font-medium leading-[1.05] tracking-[-0.02em]">
              {c.unsureA}
              <span className="text-teal">{c.unsureB}</span>
            </h3>
            <div>
              <p className="mb-6 text-white/75">{c.unsureText}</p>
              <Btn href={links.whatsapp}>{c.askWa}</Btn>
            </div>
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
        img="/img/site/Sitting-pose_topview_web.jpg"
        actions={
          <>
            <Btn href={links.privateYoga}>{c.privateClasses}</Btn>
            <Btn href={links.schedule} variant="ghostLight" arrow={false}>
              {c.schedule}
            </Btn>
          </>
        }
      />
    </>
  );
}
