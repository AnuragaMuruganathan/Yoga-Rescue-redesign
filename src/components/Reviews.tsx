import Image from "next/image";
import { links, reviews } from "@/lib/site";
import { dict } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import Reveal from "./Reveal";
import { ArrowUpRight } from "./Icons";

type R = (typeof reviews)[number];

function Card({ r }: { r: R }) {
  return (
    <figure className="flex h-full flex-col justify-between rounded-[22px] bg-white p-6 sm:p-7">
      <blockquote className="text-[17px] leading-relaxed text-ink">
        <span aria-hidden className="mb-2 block h-7 text-5xl leading-none text-teal-deep">
          “
        </span>
        {r.text}
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-3">
        {r.img ? (
          <Image src={r.img} alt="" width={40} height={40} className="size-10 rounded-full object-cover" />
        ) : (
          <span aria-hidden className="flex size-10 items-center justify-center rounded-full bg-teal-tint font-medium text-teal-deep">
            {r.name[0]}
          </span>
        )}
        <span className="font-medium text-navy">{r.name}</span>
      </figcaption>
    </figure>
  );
}

const copy = dict({
  en: {
    titleA: "How did others experience ",
    sources: "Reviews from Google Maps, TripAdvisor and Facebook.",
    all: "Read all reviews on Google",
  },
  id: {
    titleA: "Bagaimana pengalaman orang lain di ",
    sources: "Ulasan dari Google Maps, TripAdvisor dan Facebook.",
    all: "Baca semua ulasan di Google",
  },
});

/** Static review grid: readable at your own pace, unlike the old auto-scrolling marquee. */
export default function Reviews() {
  const c = copy[getLang()];
  return (
    <section className="bg-teal-tint py-14 lg:py-20">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <Reveal className="mb-8 grid gap-4 lg:mb-10 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16">
          <div>
            <h2 className="text-balance text-[clamp(2rem,4.4vw,3.75rem)] font-medium leading-[1.02] tracking-[-0.03em] text-navy">
              {c.titleA}<span className="text-teal-deep">The Yoga Rescue?</span>
            </h2>
            <p className="mt-3 text-muted">{c.sources}</p>
          </div>
          <a
            href={links.maps}
            className="group inline-flex h-12 items-center gap-2 justify-self-start rounded-full border border-navy/20 px-6 font-medium text-navy transition-colors hover:border-navy hover:bg-white lg:justify-self-end"
          >
            {c.all}
            <ArrowUpRight className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </Reveal>
        <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {reviews.slice(0, 6).map((r, i) => (
            <li key={r.name}>
              <Reveal delay={(i % 3) * 0.05} className="h-full">
                <Card r={r} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
