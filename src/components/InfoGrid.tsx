import Image from "next/image";
import Link from "./ui/LocalLink";
import { links } from "@/lib/site";
import { dict } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import Reveal from "./Reveal";
import { ArrowUpRight, MapPin, Ticket } from "./Icons";

const copy = dict({
  en: {
    ticketsTitle: "Tickets & member cards",
    ticketsText: "Buy a class card or an event ticket online.",
    ticketsCta: "Tickets & reservations",
    findUs: "Find us in Jimbaran",
    address: "Jln. Puri Gading, Gg. Persada · near Ungasan & Uluwatu",
  },
  id: {
    ticketsTitle: "Tiket & member card",
    ticketsText: "Beli kartu kelas atau tiket acara secara online.",
    ticketsCta: "Tiket & reservasi",
    findUs: "Temukan kami di Jimbaran",
    address: "Jln. Puri Gading, Gg. Persada · dekat Ungasan & Uluwatu",
  },
});

export default function InfoGrid() {
  const c = copy[getLang()];
  return (
    <section className="mx-auto max-w-[1400px] px-4 pt-3 sm:px-6 lg:px-10">
      <div className="grid gap-3 md:grid-cols-[1.4fr_1fr]">
        {/* Tickets */}
        <Reveal>
          <Link
            href={links.tickets}
            className="group relative flex h-full overflow-hidden rounded-[22px] bg-teal-deep text-white sm:min-h-[300px]"
          >
            <div className="relative z-10 flex flex-1 flex-col justify-between gap-8 p-7 sm:p-9">
              <Ticket width={28} height={28} aria-hidden />
              <div>
                <h3 className="text-3xl font-medium tracking-[-0.02em] sm:text-4xl">{c.ticketsTitle}</h3>
                <p className="mt-2 max-w-xs text-white/90">{c.ticketsText}</p>
                <span className="mt-5 inline-flex items-center gap-2 font-medium">
                  {c.ticketsCta}
                  <ArrowUpRight className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
            </div>
            <div className="relative hidden w-[44%] items-center sm:flex">
              <Image
                src="/img/discount.jpg"
                alt=""
                width={600}
                height={338}
                sizes="(min-width: 1024px) 25vw, 40vw"
                className="h-auto w-full -rotate-6 rounded-xl shadow-[0_20px_40px_-20px_rgba(0,0,0,.5)] transition-transform duration-[1.2s] ease-calm group-hover:-rotate-3"
              />
            </div>
          </Link>
        </Reveal>

        {/* Location */}
        <Reveal delay={0.06}>
          <Link
            href={links.location}
            className="group relative flex h-full min-h-[300px] flex-col justify-end overflow-hidden rounded-[22px] bg-navy p-7 sm:p-9"
          >
            <Image
              src="/img/hero.jpg"
              alt=""
              fill
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover object-[70%_60%] opacity-60 transition-transform duration-[1.2s] ease-calm group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,47,119,.1)_20%,rgba(0,47,119,.95))]" />
            <div className="relative text-white">
              <MapPin width={24} height={24} aria-hidden />
              <h3 className="mt-3 text-2xl font-medium sm:text-3xl">{c.findUs}</h3>
              <p className="mt-1 text-white/85">{c.address}</p>
            </div>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
