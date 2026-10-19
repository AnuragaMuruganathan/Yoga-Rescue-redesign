import Image from "next/image";
import { links, styles } from "@/lib/site";
import { dict } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import Link from "./ui/LocalLink";
import { ArrowUpRight, MapPin } from "./Icons";

const copy = dict({
  en: {
    headline: ["Yoga in the", "quiet heart", "of Bali."],
    alt: "Students practising in the open-air Shala Shanti at The Yoga Rescue",
    lead: "Daily classes in a peaceful shala between Jimbaran & Ungasan, Uluwatu. For first-timers and seasoned yogis alike.",
    schedule: "Schedule & Pricing",
    findUs: "Find us",
    styles: "Class styles",
  },
  id: {
    headline: ["Yoga di", "jantung Bali", "yang tenang."],
    alt: "Peserta berlatih di Shala Shanti terbuka di The Yoga Rescue",
    lead: "Kelas setiap hari di shala yang tenang antara Jimbaran & Ungasan, Uluwatu. Untuk pemula maupun yogi berpengalaman.",
    schedule: "Jadwal & Harga",
    findUs: "Lokasi kami",
    styles: "Jenis kelas",
  },
});

/** Home hero. The intro animation is pure CSS (globals.css) so nothing flashes on hydration. */
export default function Hero() {
  const c = copy[getLang()];
  return (
    <section
      className="relative isolate flex min-h-[640px] h-[100svh] flex-col justify-end overflow-hidden bg-navy text-white"
    >
      <div className="absolute inset-0 -z-10">
        <Image
          src="/img/shala-shanti.jpg"
          alt={c.alt}
          fill
          priority
          sizes="100vw"
          className="hero-zoom object-cover object-[60%_center]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,24,60,.55)_0%,rgba(0,24,60,.2)_30%,rgba(0,24,60,.8)_100%)]" />
        {/* Extra shade behind the headline, which sits over the bright back wall */}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,24,60,.6)_0%,rgba(0,24,60,.25)_45%,transparent_70%)]" />
      </div>

      <div className="mx-auto w-full max-w-[1400px] px-4 pb-8 sm:px-6 lg:px-10 lg:pb-10">
        <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
          <h1 className="text-[clamp(3rem,9vw,8.5rem)] font-medium leading-[0.92] tracking-[-0.035em]">
            {c.headline.map((l, i) => (
              <span key={l} className="block overflow-hidden pb-[0.06em]">
                <span className="hero-rise block" style={{ "--i": i } as React.CSSProperties}>
                  {l}
                </span>{" "}
              </span>
            ))}
          </h1>

          <div className="max-w-sm lg:pb-3">
            <p style={{ "--i": 0 } as React.CSSProperties} className="hero-fade text-lg leading-snug text-white/90">
              {c.lead}
            </p>
            <div style={{ "--i": 1 } as React.CSSProperties} className="hero-fade mt-6 flex flex-wrap gap-3">
              <Link
                href={links.schedule}
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-teal-deep pl-6 pr-5 font-medium text-white transition-[background-color,transform] duration-300 hover:bg-teal-dark active:scale-[0.97]"
              >
                {c.schedule}
                <ArrowUpRight className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              <Link
                href={links.location}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/40 px-5 font-medium text-white backdrop-blur-sm transition-colors duration-300 hover:bg-white hover:text-navy"
              >
                <MapPin /> {c.findUs}
              </Link>
            </div>
          </div>
        </div>

        <ul
          style={{ "--i": 2 } as React.CSSProperties}
          aria-label={c.styles}
          className="hero-fade -mx-4 mt-8 flex gap-2 overflow-x-auto border-t border-white/25 px-4 pt-5 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0"
        >
          {styles.map((s) => (
            <li key={s.slug} className="shrink-0">
              <Link
                href={`${links.styles}#${s.slug}`}
                className="inline-flex h-11 items-center rounded-full border border-white/35 px-4 text-[15px] text-white transition-colors hover:border-teal hover:bg-teal-deep"
              >
                {s.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
