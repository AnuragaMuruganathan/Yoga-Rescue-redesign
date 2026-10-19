import type { Metadata } from "next";
import Image from "next/image";
import { getContent, hasStarted } from "@/content";
import { dict } from "@/lib/i18n";
import { initLang, type LangParams } from "@/lib/lang";
import { links } from "@/lib/site";
import PageHero from "@/components/ui/PageHero";
import Btn from "@/components/ui/Btn";
import { Heading, Section, accent } from "@/components/ui/Section";
import CtaBand from "@/components/ui/CtaBand";
import Reveal from "@/components/Reveal";
import { Calendar, Ticket, User } from "@/components/Icons";

const copy = dict({
  en: {
    meta: {
      title: "Yoga Teacher Trainings | The Yoga Rescue",
      description: "Aerial and Anti Gravity yoga teacher trainings at The Yoga Rescue in Jimbaran, Bali.",
    },
    learn: [
      "Safe and effective Low Hammock Yin Yang sequencing",
      "Teaching methodology and class structure",
      "Hammock-assisted adjustments and modifications",
      "Supporting students of different levels and abilities",
      "Creating balanced, engaging class experiences",
      "Bonus: basic singing bowl skills for Aerial Yin",
    ],
    past: [
      { t: "Small groups", d: "Limited to 6 participants for personal attention." },
      { t: "Hands-on practice", d: "Theory put straight into action, pose by pose." },
      { t: "Safety first", d: "Best practices for you and your future students." },
      { t: "Certificate", d: "A certificate of completion to teach aerial yoga." },
    ],
    title: "Yoga teacher trainings",
    lead: "Grow as a teacher. Small, hands-on aerial yoga trainings in Bali.",
    alt: "Anti Gravity yoga training",
    latest: "Latest training",
    current: "Current training",
    ask: "Ask a question",
    held: (when: string) => `Held ${when}. Message us to hear when the next training is scheduled.`,
    forWho: "For 100-hour+ yoga teachers and aerial yoga instructors.",
    learnTitle: "What you'll learn",
    with: (t: string) => `With ${t}`,
    takenPlace: "This training has taken place.",
    installments: "2 payment installments possible. Limited spaces.",
    notify: "Get notified",
    reserve: "Reserve your spot",
    pastAside: "Our 20 hour Anti Gravity training, held in April 2025.",
    pastTitle: "Past training: ",
    ctaTitle: ["Want to hear about the ", "next training?"],
    ctaText: "Message us and we'll let you know when dates are set.",
    ctaAlt: "Aerial yoga hammocks",
    whatsapp: "WhatsApp us",
    all: "All events",
  },
  id: {
    meta: {
      title: "Yoga Teacher Training | The Yoga Rescue",
      description: "Teacher training Aerial Yoga dan Anti Gravity Yoga di The Yoga Rescue, Jimbaran, Bali.",
    },
    learn: [
      "Sequencing Low Hammock Yin Yang yang aman dan efektif",
      "Metodologi mengajar dan struktur kelas",
      "Penyesuaian dan modifikasi dengan bantuan hammock",
      "Mendampingi murid dengan level dan kemampuan berbeda",
      "Menciptakan kelas yang seimbang dan menarik",
      "Bonus: dasar-dasar singing bowl untuk Aerial Yin",
    ],
    past: [
      { t: "Grup kecil", d: "Maksimal 6 peserta agar setiap orang mendapat perhatian personal." },
      { t: "Praktik langsung", d: "Teori langsung dipraktikkan, pose demi pose." },
      { t: "Keamanan utama", d: "Praktik terbaik untuk Anda dan murid-murid Anda nanti." },
      { t: "Sertifikat", d: "Sertifikat kelulusan untuk mengajar aerial yoga." },
    ],
    title: "Yoga teacher training",
    lead: "Berkembang sebagai guru. Training aerial yoga dalam grup kecil dan penuh praktik di Bali.",
    alt: "Training Anti Gravity Yoga",
    latest: "Training terakhir",
    current: "Training saat ini",
    ask: "Ajukan pertanyaan",
    held: (when: string) => `Telah diadakan ${when}. Kirim pesan kepada kami untuk mengetahui jadwal training berikutnya.`,
    forWho: "Untuk guru yoga bersertifikat 100 jam ke atas dan instruktur aerial yoga.",
    learnTitle: "Yang akan Anda pelajari",
    with: (t: string) => `Bersama ${t}`,
    takenPlace: "Training ini sudah berlangsung.",
    installments: "Bisa dibayar 2 kali cicilan. Tempat terbatas.",
    notify: "Kabari saya",
    reserve: "Pesan tempat Anda",
    pastAside: "Training Anti Gravity 20 jam kami, diadakan pada April 2025.",
    pastTitle: "Training sebelumnya: ",
    ctaTitle: ["Ingin tahu kabar ", "training berikutnya?"],
    ctaText: "Kirim pesan kepada kami, nanti kami kabari begitu tanggalnya ditetapkan.",
    ctaAlt: "Hammock aerial yoga",
    whatsapp: "WhatsApp kami",
    all: "Semua acara",
  },
});

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const lang = await initLang(params);
  return copy[lang].meta;
}

const gallery = [
  "/img/site/anti-gravity-at-the-yoga-rescue5.jpg",
  "/img/site/anti-gravity-at-the-yoga-rescue2.jpg",
  "/img/site/anti-gravity-at-the-yoga-rescue6.jpg",
  "/img/site/anti-gravity-at-the-yoga-rescue3.jpg",
  "/img/site/anti-gravity-at-the-yoga-rescue7.jpg",
];

export default async function YttPage({ params }: LangParams) {
  const lang = await initLang(params);
  const c = copy[lang];
  const { learn, past } = c;
  const tt = getContent(lang).eventBySlug("teacher-training-aerial-yoga-low-hammock-yin-yang-30hr-yacep-202610")!;
  // Once the training has started it can't be booked, so the page points to the next one instead
  const ended = hasStarted(tt);
  return (
    <>
      <PageHero
        title={c.title}
        lead={c.lead}
        img="/img/site/anti-gravity-at-the-yoga-rescue.jpg"
        alt={c.alt}
        actions={
          <>
            <Btn href="#training" arrow={false}>
              {ended ? c.latest : c.current}
            </Btn>
            <Btn href={links.whatsapp} variant="ghostLight" arrow={false}>
              {c.ask}
            </Btn>
          </>
        }
      />

      <Section id="training">
        <Heading
          aside={
            ended
              ? c.held(tt.when)
              : c.forWho
          }
        >
          Aerial Yoga Low Hammock, {accent("Yin Yang")}
        </Heading>
        <div className="grid gap-3 lg:grid-cols-12">
          <Reveal className="relative min-h-[340px] overflow-hidden rounded-[22px] lg:col-span-5">
            <Image src="/img/site/Aerial-Yoga-at-The-Yoga-Rescue.jpg" alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            <span className="absolute left-5 top-5 rounded-full bg-teal-deep px-4 py-2 text-sm font-medium text-white">30hr YACEP</span>
          </Reveal>
          <Reveal delay={0.06} className="rounded-[22px] border border-line p-7 sm:p-10 lg:col-span-7">
            <h3 className="text-2xl font-medium text-navy">{c.learnTitle}</h3>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 sm:gap-x-8">
              {learn.map((l) => (
                <li key={l} className="flex gap-3 text-[16px] text-ink">
                  <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-teal-deep" />
                  {l}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal
            delay={0.12}
            className="flex flex-col gap-6 rounded-[22px] bg-navy p-7 text-white sm:p-9 lg:col-span-12 lg:flex-row lg:items-center lg:justify-between"
          >
            <ul className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:gap-x-10">
              {[
                { icon: Calendar, v: `${tt.when}` },
                { icon: User, v: c.with(tt.teacher) },
                { icon: Ticket, v: tt.price },
              ].map(({ icon: Icon, v }) => (
                <li key={v} className="flex items-center gap-3">
                  <Icon className="shrink-0 text-teal" />
                  <span className="font-medium">{v}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
              <p className="text-sm text-white/75">
                {ended ? c.takenPlace : c.installments}
              </p>
              {ended ? (
                <Btn href={links.whatsapp} arrow={false}>
                  {c.notify}
                </Btn>
              ) : (
                <Btn href={tt.bookUrl}>{c.reserve}</Btn>
              )}
            </div>
          </Reveal>
        </div>
      </Section>

      <Section>
        <Heading aside={c.pastAside}>
          {c.pastTitle}{accent("Anti Gravity")}
        </Heading>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-6 lg:grid-rows-2">
          {gallery.map((g, i) => (
            <Reveal
              key={g}
              delay={i * 0.05}
              className={`relative overflow-hidden rounded-[22px] ${
                i === 0 ? "col-span-2 row-span-2 min-h-[320px] lg:col-span-2" : "min-h-[180px] lg:col-span-1"
              }`}
            >
              <Image src={g} alt="" fill sizes="(min-width: 1024px) 33vw, 50vw" className="object-cover" />
            </Reveal>
          ))}
          {past.map((p, i) => (
            <Reveal
              key={p.t}
              delay={0.1 + i * 0.05}
              className="flex flex-col gap-3 rounded-[22px] bg-teal-tint p-6"
            >
              <h3 className="text-xl font-medium text-navy">{p.t}</h3>
              <p className="text-[15px] leading-relaxed text-muted">{p.d}</p>
            </Reveal>
          ))}
        </div>
      </Section>
      <CtaBand
        title={
          <>
            {c.ctaTitle[0]}<span className="text-teal">{c.ctaTitle[1]}</span>
          </>
        }
        text={c.ctaText}
        img="/img/site/anti-gravity-at-the-yoga-rescue7.jpg"
        alt={c.ctaAlt}
        actions={
          <>
            <Btn href={links.whatsapp}>{c.whatsapp}</Btn>
            <Btn href={links.events} variant="ghostLight" arrow={false}>
              {c.all}
            </Btn>
          </>
        }
      />
    </>
  );
}
