import Image from "next/image";
import { links } from "@/lib/site";
import { dict } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import Link from "./ui/LocalLink";
import Reveal from "./Reveal";
import { ArrowUpRight } from "./Icons";

const copy = dict({
  en: {
    titleA: "Welcome to The Yoga Rescue in ",
    titleB: "Jimbaran, Bali.",
    lead: "A calm escape from the busy coast. Hatha, Vinyasa, Ashtanga, Yin and Aerial Yoga with experienced, caring teachers.",
    tiles: [
      { title: "Class schedule & pricing", text: "Classes throughout the day, no booking needed." },
      { title: "Events & special classes", text: "Sound healing, workshops and full-moon sessions." },
      { title: "Private classes", text: "Personal sessions, tailored to you." },
    ],
  },
  id: {
    titleA: "Selamat datang di The Yoga Rescue di ",
    titleB: "Jimbaran, Bali.",
    lead: "Tempat tenang untuk rehat dari hiruk-pikuk pesisir. Hatha, Vinyasa, Ashtanga, Yin dan Aerial Yoga bersama pengajar yang berpengalaman dan penuh perhatian.",
    tiles: [
      { title: "Jadwal kelas & harga", text: "Kelas sepanjang hari, tanpa perlu reservasi." },
      { title: "Acara & kelas khusus", text: "Sound healing, workshop, dan sesi bulan purnama." },
      { title: "Kelas privat", text: "Sesi pribadi yang disesuaikan untuk Anda." },
    ],
  },
});

const tiles = [
  {
    href: links.schedule,
    img: "/img/shala-sattva.jpg",
    alt: "",
    sizes: "(min-width: 1024px) 58vw, 100vw",
    className: "lg:col-span-7 lg:row-span-2 min-h-[420px] lg:min-h-[600px]",
  },
  {
    href: links.events,
    img: "/img/site/SoundHealing2.jpg",
    alt: "",
    sizes: "(min-width: 1024px) 40vw, 100vw",
    className: "lg:col-span-5 min-h-[290px]",
  },
  {
    href: links.privateYoga,
    img: "/img/site/Sitting-pose_topview_web.jpg",
    alt: "",
    sizes: "(min-width: 1024px) 40vw, 100vw",
    className: "lg:col-span-5 min-h-[290px]",
  },
];

export default function Explore() {
  const c = copy[getLang()];
  return (
    <section className="mx-auto max-w-[1400px] px-4 pb-3 pt-14 sm:px-6 lg:px-10 lg:pt-20">
      <Reveal className="mb-8 grid gap-4 lg:mb-10 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16">
        <h2 className="text-balance text-[clamp(2rem,4.4vw,3.75rem)] font-medium leading-[1.02] tracking-[-0.03em] text-navy">
          {c.titleA}<span className="text-teal-deep">{c.titleB}</span>
        </h2>
        <p className="max-w-md text-lg leading-relaxed text-muted lg:justify-self-end">
          {c.lead}
        </p>
      </Reveal>

      <div className="grid gap-3 lg:grid-cols-12 lg:grid-rows-2">
        {tiles.map((t, i) => (
          <Reveal key={t.href} delay={i * 0.08} className={t.className}>
            <Link
              href={t.href}
              className="group relative flex h-full min-h-[inherit] flex-col justify-end overflow-hidden rounded-[22px] bg-navy p-6 text-white sm:p-8"
            >
              <Image
                src={t.img}
                alt={t.alt}
                fill
                sizes={t.sizes}
                className="object-cover transition-transform duration-[1.2s] ease-calm group-hover:scale-[1.06]"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,30,70,0)_35%,rgba(0,30,70,.82)_100%)]" />
              <div className="relative flex items-end justify-between gap-6">
                <div>
                  <h3 className="text-2xl font-medium tracking-[-0.01em] sm:text-3xl">{c.tiles[i].title}</h3>
                  <p className="mt-1.5 text-white/80">{c.tiles[i].text}</p>
                </div>
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white text-navy transition-[background-color,color,transform] duration-500 ease-calm group-hover:rotate-45 group-hover:bg-teal-deep group-hover:text-white">
                  <ArrowUpRight />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
