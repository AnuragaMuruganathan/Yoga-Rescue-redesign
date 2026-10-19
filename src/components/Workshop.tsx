import Image from "next/image";
import Link from "./ui/LocalLink";
import { getContent } from "@/content";
import { links } from "@/lib/site";
import { dict } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import Reveal from "./Reveal";
import { ArrowUpRight, Calendar, Globe, User } from "./Icons";

const copy = dict({
  en: { poster: (title: string) => `${title} poster`, info: "Info & registration", all: "All events" },
  id: { poster: (title: string) => `Poster ${title}`, info: "Info & pendaftaran", all: "Semua acara" },
});

/** Home-page promo for the next workshop or training. Hidden when none is upcoming. */
export default function Workshop() {
  const lang = getLang();
  const c = copy[lang];
  const ws = getContent(lang).nextWorkshop();
  if (!ws) return null;

  const facts = [
    { icon: Calendar, text: `${ws.when} · ${ws.time}` },
    { icon: User, text: ws.teacher },
    ...(ws.note ? [{ icon: Globe, text: ws.note }] : []),
  ];

  return (
    <section className="mx-auto max-w-[1400px] px-4 pt-3 sm:px-6 lg:px-10">
      <Reveal className="grid gap-3 lg:grid-cols-2">
        <div
          className={`relative aspect-[3/2] overflow-hidden rounded-[22px] lg:aspect-auto lg:min-h-[480px] ${
            ws.poster ? "bg-[#a9c58a]" : "bg-teal-tint"
          }`}
        >
          <Image
            src={ws.img}
            alt={ws.poster ? c.poster(ws.title) : ""}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className={ws.poster ? "object-contain" : "object-cover"}
          />
        </div>

        <div className="flex flex-col justify-between gap-10 rounded-[22px] bg-teal-tint p-7 sm:p-10 lg:p-12">
          <div>
            <p className="text-sm font-medium text-teal-deep">{ws.tag}</p>
            <h2 className="mt-2 text-balance text-[clamp(2.25rem,4.2vw,3.5rem)] font-medium leading-[1] tracking-[-0.03em] text-navy">
              {ws.title.replace(/^(Two-day|Dua hari)\s+/i, "")}
            </h2>
            {ws.summary && <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">{ws.summary}</p>}
          </div>

          <ul className="divide-y divide-[#c6e9f0] border-y border-[#c6e9f0]">
            {facts.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-4 py-4 text-ink">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white text-teal-deep">
                  <Icon />
                </span>
                {text}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              href={`/events/${ws.slug}`}
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-navy pl-6 pr-5 font-medium text-white transition-[background-color,transform] duration-300 hover:bg-teal-dark active:scale-[0.97]"
            >
              {c.info}
              <ArrowUpRight className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <Link href={links.events} className="inline-flex h-11 items-center font-medium text-navy underline-offset-4 hover:underline">
              {c.all}
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
