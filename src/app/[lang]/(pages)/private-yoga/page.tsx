import type { Metadata } from "next";
import Image from "next/image";
import { links } from "@/lib/site";
import { dict } from "@/lib/i18n";
import { initLang, type LangParams } from "@/lib/lang";
import PageHero from "@/components/ui/PageHero";
import Btn from "@/components/ui/Btn";
import { Heading, Section, accent } from "@/components/ui/Section";
import CtaBand from "@/components/ui/CtaBand";
import Reveal from "@/components/Reveal";
import { WhatsApp } from "@/components/Icons";

const shop = (s: string) => `https://theyogarescue.com/item/${s}/`;

// Images and links per offering, in the same order as the translated text below
const offeringLinks = [
  { img: "/img/site/Sitting-pose_topview_web.jpg", href: links.whatsapp },
  { img: "/img/site/The_Yoga_Rescue_access_bars_treatment.jpg", href: shop("access-bars-session") },
  { img: "/img/site/yin-yoga-sound-bath-The-Yoga-Rescue.jpg", href: links.whatsapp },
  { img: "/img/site/SoundHealing2.jpg", href: links.whatsapp },
  { img: "/img/site/cards-picking-up-tarot.jpg", href: shop("ticket-tarot-reading") },
];

const copy = dict({
  en: {
    meta: {
      title: "Private Yoga & Healing Sessions | The Yoga Rescue",
      description: "Private yoga classes, Access Bars, sound bath, sound healing and tarot reading in Jimbaran, Bali, at our studio or your villa.",
    },
    offerings: [
      {
        title: "Private yoga classes",
        text: "For individuals, couples, small or large groups. Any style, any level, at our studio or your (home) location.",
        points: ["Hatha, Vinyasa, Yin and more", "Beginner to advanced", "We can bring mats if needed"],
        cta: "Ask on WhatsApp",
      },
      {
        title: "Access Bars treatment",
        text: "A gentle, hands-on energy process. 32 points on the head are lightly touched to release limiting thoughts and beliefs.",
        points: ["Deep relaxation", "Mental clarity", "Less stress and overthinking"],
        cta: "Book Access Bars",
      },
      {
        title: "Sound bath",
        text: "Lie back as gongs, bowls and chimes wash over you, guiding you into deep relaxation.",
        points: ["Stress relief and calm", "Passive, nothing to do", "A spacious, dreamy state"],
        cta: "Ask on WhatsApp",
      },
      {
        title: "Sound healing & singing bowl massage",
        text: "Singing bowls, gongs, chimes and vocal tones restore your natural vibrational harmony.",
        points: ["Emotional release", "Better sleep, less stress", "Clears the energy"],
        cta: "Ask on WhatsApp",
      },
      {
        title: "Tarot reading",
        text: "Gain clarity, insight and guidance on love, career or life direction in a personal reading.",
        points: ["Private, one-to-one", "Saturdays at the studio", "IDR 400.000 per session"],
        cta: "Book a reading",
      },
    ],
    ideas: [
      { t: "Yoga for companies", d: "Step away from the screen and de-stress together on the mat." },
      { t: "Yoga for groups", d: "A class with friends, or a moment of rest during a group outing." },
      { t: "Yoga for one or two", d: "Just for you, or with a friend or partner." },
      { t: "Prenatal yoga", d: "Gentle yoga to ease discomfort and prepare body and mind for birth." },
      { t: "Yoga for burn-out", d: "Stress-reducing poses, courage building and relaxation." },
      { t: "Yoga for asthma", d: "Poses that open the throat and chest to ease breathing." },
      { t: "Yoga for the elderly", d: "Better sleep, digestion and joints, and simply fun together." },
    ],
    title: "Private yoga & healing sessions",
    lead: "Tailored to you, at our peaceful studio in Jimbaran or in your villa. By appointment only.",
    book: "Book on WhatsApp",
    sessions: "Sessions",
    chooseAside: "For individuals, couples or small groups who prefer personal attention.",
    choose: ["Choose your ", "session"],
    ideasAside: "Tailor-made classes that target specific needs.",
    ideasTitle: ["Ideas for your ", "private class"],
    else: "Something else in mind?",
    tell: "Tell us on WhatsApp",
    ctaTitle: ["Prefer to join a ", "group class?"],
    ctaText: "Daily classes for every level. Just drop in.",
    ctaAlt: "Class in Shala Shanti",
    schedule: "Class schedule",
  },
  id: {
    meta: {
      title: "Kelas Yoga Privat & Sesi Healing | The Yoga Rescue",
      description: "Kelas yoga privat, Access Bars, sound bath, sound healing, dan tarot reading di Jimbaran, Bali, di studio kami atau di vila Anda.",
    },
    offerings: [
      {
        title: "Kelas yoga privat",
        text: "Untuk perorangan, pasangan, grup kecil maupun besar. Gaya apa pun, level apa pun, di studio kami atau di lokasi (rumah) Anda.",
        points: ["Hatha, Vinyasa, Yin, dan lainnya", "Pemula hingga mahir", "Kami bisa membawakan matras"],
        cta: "Tanya via WhatsApp",
      },
      {
        title: "Terapi Access Bars",
        text: "Proses energi yang lembut dengan sentuhan tangan. 32 titik di kepala disentuh ringan untuk melepaskan pikiran dan keyakinan yang membatasi.",
        points: ["Relaksasi mendalam", "Pikiran lebih jernih", "Berkurangnya stres dan overthinking"],
        cta: "Pesan Access Bars",
      },
      {
        title: "Sound bath",
        text: "Berbaringlah sementara suara gong, singing bowl, dan chimes menyelimuti Anda, membawa Anda ke relaksasi yang mendalam.",
        points: ["Meredakan stres, menenangkan", "Pasif, cukup berbaring", "Suasana lapang dan syahdu"],
        cta: "Tanya via WhatsApp",
      },
      {
        title: "Sound healing & pijat singing bowl",
        text: "Singing bowl, gong, chimes, dan nada vokal memulihkan harmoni getaran alami Anda.",
        points: ["Pelepasan emosi", "Tidur lebih nyenyak, lebih sedikit stres", "Membersihkan energi"],
        cta: "Tanya via WhatsApp",
      },
      {
        title: "Tarot reading",
        text: "Dapatkan kejernihan, wawasan, dan arahan tentang cinta, karier, atau arah hidup dalam sesi pribadi.",
        points: ["Privat, satu lawan satu", "Setiap Sabtu di studio", "IDR 400.000 per sesi"],
        cta: "Pesan sesi tarot",
      },
    ],
    ideas: [
      { t: "Yoga untuk perusahaan", d: "Rehat sejenak dari layar dan lepaskan stres bersama di atas matras." },
      { t: "Yoga untuk grup", d: "Kelas bersama teman, atau momen rehat di tengah acara grup." },
      { t: "Yoga untuk satu atau dua orang", d: "Khusus untuk Anda, atau bersama teman maupun pasangan." },
      { t: "Yoga prenatal", d: "Yoga lembut untuk meredakan ketidaknyamanan serta menyiapkan tubuh dan pikiran untuk persalinan." },
      { t: "Yoga untuk burn-out", d: "Pose yang meredakan stres, menumbuhkan keberanian, dan relaksasi." },
      { t: "Yoga untuk asma", d: "Pose yang membuka tenggorokan dan dada agar napas lebih lega." },
      { t: "Yoga untuk lansia", d: "Tidur, pencernaan, dan persendian yang lebih baik, sekaligus seru bersama." },
    ],
    title: "Yoga privat & sesi healing",
    lead: "Disesuaikan untuk Anda, di studio kami yang tenang di Jimbaran atau di vila Anda. Hanya dengan janji temu.",
    book: "Pesan via WhatsApp",
    sessions: "Sesi",
    chooseAside: "Untuk perorangan, pasangan, atau grup kecil yang menginginkan perhatian personal.",
    choose: ["Pilih ", "sesi Anda"],
    ideasAside: "Kelas yang dirancang khusus untuk kebutuhan tertentu.",
    ideasTitle: ["Ide untuk ", "kelas privat Anda"],
    else: "Punya ide lain?",
    tell: "Ceritakan via WhatsApp",
    ctaTitle: ["Lebih suka ikut ", "kelas grup?"],
    ctaText: "Kelas harian untuk semua level. Datang saja.",
    ctaAlt: "Kelas di Shala Shanti",
    schedule: "Jadwal kelas",
  },
});

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const lang = await initLang(params);
  return copy[lang].meta;
}

export default async function PrivateYogaPage({ params }: LangParams) {
  const lang = await initLang(params);
  const c = copy[lang];
  const offerings = c.offerings.map((o, i) => ({
    ...o,
    img: offeringLinks[i].img,
    cta: { label: o.cta, href: offeringLinks[i].href },
  }));
  const ideas = c.ideas;
  return (
    <>
      <PageHero
        title={c.title}
        lead={c.lead}
        img="/img/blog/The-Yoga-Rescue-Yin-Yoga-web.jpg"
        alt=""
        actions={
          <>
            <Btn href={links.whatsapp} icon={<WhatsApp width={18} height={18} />} arrow={false}>
              {c.book}
            </Btn>
            <Btn href="#sessions" variant="ghostLight" arrow={false}>
              {c.sessions}
            </Btn>
          </>
        }
      />

      <Section id="sessions">
        <Heading aside={c.chooseAside}>
          {c.choose[0]}{accent(c.choose[1])}
        </Heading>
        <div className="grid gap-3 md:grid-cols-2">
          {offerings.map((o, i) => (
            <Reveal
              key={o.title}
              delay={i ? ((i + 1) % 2) * 0.06 : 0}
              className={`grid overflow-hidden rounded-[22px] border border-line bg-white ${i === 0 ? "md:col-span-2 lg:grid-cols-2" : ""}`}
            >
              <div className={`relative aspect-[16/10] ${i === 0 ? "lg:aspect-auto lg:min-h-[420px]" : ""}`}>
                <Image
                  src={o.img}
                  alt=""
                  fill
                  sizes={i === 0 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 768px) 50vw, 100vw"}
                  className="object-cover"
                />
              </div>
              <div className={`flex flex-col justify-between gap-6 p-7 sm:p-9 ${i === 0 ? "lg:p-14" : ""}`}>
                <div>
                  <h3 className="text-[clamp(1.75rem,2.6vw,2.5rem)] font-medium leading-[1.05] tracking-[-0.025em] text-navy">
                    {o.title}
                  </h3>
                  <p className="mt-3 max-w-md text-lg leading-relaxed text-muted">{o.text}</p>
                </div>
                <div>
                  <ul className="mb-6 flex flex-wrap gap-2">
                    {o.points.map((p) => (
                      <li key={p} className="rounded-full bg-teal-tint px-3.5 py-1.5 text-[15px] text-navy">
                        {p}
                      </li>
                    ))}
                  </ul>
                  <Btn href={o.cta.href} variant="navy">
                    {o.cta.label}
                  </Btn>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <Heading aside={c.ideasAside}>{c.ideasTitle[0]}{accent(c.ideasTitle[1])}</Heading>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {ideas.map((x, i) => (
            <Reveal
              key={x.t}
              delay={(i % 4) * 0.05}
              className="flex flex-col gap-3 rounded-[22px] bg-teal-tint p-7"
            >
              <h3 className="text-xl font-medium text-navy">{x.t}</h3>
              <p className="leading-relaxed text-muted">{x.d}</p>
            </Reveal>
          ))}
          <Reveal delay={0.15} className="flex flex-col justify-between gap-3 rounded-[22px] bg-navy p-7 text-white">
            <h3 className="text-xl font-medium">{c.else}</h3>
            <a href={links.whatsapp} className="inline-flex min-h-11 items-center gap-2 font-medium text-teal hover:text-white">
              <WhatsApp width={18} height={18} /> {c.tell}
            </a>
          </Reveal>
        </div>
      </Section>
      <CtaBand
        title={
          <>
            {c.ctaTitle[0]}<span className="text-teal">{c.ctaTitle[1]}</span>
          </>
        }
        text={c.ctaText}
        img="/img/blog/Ashtanga-at-The-Yoga-Rescue-3.jpg"
        alt={c.ctaAlt}
        actions={<Btn href={links.schedule}>{c.schedule}</Btn>}
      />
    </>
  );
}
